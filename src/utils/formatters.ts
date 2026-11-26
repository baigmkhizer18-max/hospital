// Sound synthesizers using Web Audio API
export const playCheckinSound = (isSuccess: boolean) => {
  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();

    if (isSuccess) {
      // Pleasant high double beep
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = 'sine';
      osc2.type = 'triangle';
      osc1.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      osc1.frequency.setValueAtTime(880, ctx.currentTime + 0.1); // A5

      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

      osc1.connect(gain);
      gain.connect(ctx.destination);
      osc1.start();
      osc1.stop(ctx.currentTime + 0.35);
    } else {
      // Warning buzzer low pitch
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, ctx.currentTime);
      osc.frequency.setValueAtTime(160, ctx.currentTime + 0.15);

      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    }
  } catch (e) {
    console.debug('Audio not allowed or supported', e);
  }
};

// Calculate BMI
export const calculateBMI = (weightKg: number, heightCm: number): { bmi: number; category: string } => {
  if (!weightKg || !heightCm || heightCm <= 0) {
    return { bmi: 0, category: 'Unknown' };
  }
  const heightM = heightCm / 100;
  const bmiValue = parseFloat((weightKg / (heightM * heightM)).toFixed(1));

  let category = 'Normal';
  if (bmiValue < 18.5) category = 'Underweight';
  else if (bmiValue >= 18.5 && bmiValue < 25) category = 'Normal Weight';
  else if (bmiValue >= 25 && bmiValue < 30) category = 'Overweight';
  else category = 'Obese';

  return { bmi: bmiValue, category };
};

// Currency formatter
export const formatCurrency = (amount: number, symbol: string = '$'): string => {
  return `${symbol}${amount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
};

// Date formatters
export const formatDate = (dateStr: string): string => {
  if (!dateStr) return 'N/A';
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  } catch {
    return dateStr;
  }
};

// Check days remaining until expiry
export const getDaysUntilExpiry = (expiryDateStr: string): number => {
  if (!expiryDateStr) return 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const expiry = new Date(expiryDateStr);
  expiry.setHours(0, 0, 0, 0);
  const diffTime = expiry.getTime() - today.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

// Generate WhatsApp reminder link
export const generateWhatsAppReminder = (
  phone: string,
  memberName: string,
  gymName: string,
  planName: string,
  expiryDate: string,
  balanceDue: number,
  currencySymbol: string
): string => {
  const cleanPhone = phone.replace(/[^\d+]/g, '');
  const days = getDaysUntilExpiry(expiryDate);
  
  let msg = `Hello ${memberName}! 🏋️‍♂️\n\nThis is a friendly reminder from *${gymName}*.\nYour *${planName}* membership `;
  if (days < 0) {
    msg += `expired on *${formatDate(expiryDate)}* (${Math.abs(days)} days ago).`;
  } else if (days === 0) {
    msg += `expires *today* (${formatDate(expiryDate)}).`;
  } else {
    msg += `is scheduled to expire on *${formatDate(expiryDate)}* (in ${days} days).`;
  }

  if (balanceDue > 0) {
    msg += `\nOutstanding balance due: *${currencySymbol}${balanceDue}*.`;
  }

  msg += `\n\nPlease visit the reception to renew your pass and keep your fitness streak going! Thank you. 💪`;

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`;
};

// Export to CSV helper
export const exportToCSV = (filename: string, rows: Record<string, unknown>[]) => {
  if (!rows || !rows.length) return;
  const separator = ',';
  const keys = Object.keys(rows[0]);
  const csvContent =
    keys.join(separator) +
    '\n' +
    rows.map(row => {
      return keys.map(k => {
        const raw = row[k] === null || row[k] === undefined ? '' : row[k];
        let cellStr = typeof raw === 'object' ? JSON.stringify(raw).replace(/"/g, '""') : String(raw).replace(/"/g, '""');
        if (cellStr.search(/("|,|\n)/g) >= 0) {
          cellStr = `"${cellStr}"`;
        }
        return cellStr;
      }).join(separator);
    }).join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};
