import React, { useState } from 'react';
import { useGym } from '../../context/GymContext';
import { Member, PaymentMethod, PaymentRecord } from '../../types';
import { Receipt, X, DollarSign, Check, Tag } from 'lucide-react';
import confetti from 'canvas-confetti';
import { formatCurrency } from '../../utils/formatters';

interface RecordPaymentModalProps {
  initialMember?: Member | null;
  onClose: () => void;
  onSuccess: (payment: PaymentRecord) => void;
}

export const RecordPaymentModal: React.FC<RecordPaymentModalProps> = ({ initialMember, onClose, onSuccess }) => {
  const { members, plans, promoCodes, recordPayment, settings, role } = useGym();

  const [selectedMemberId, setSelectedMemberId] = useState<string>(initialMember?.id || members[0]?.id || '');
  const [amount, setAmount] = useState<number>(initialMember?.balanceDue || 50);
  const [promoCodeInput, setPromoCodeInput] = useState<string>('');
  const [discountAmount, setDiscountAmount] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Cash');
  const [notes, setNotes] = useState<string>('Membership fee collection');

  const selectedMember = members.find(m => m.id === selectedMemberId) || initialMember || members[0];

  const handleApplyPromo = () => {
    if (!promoCodeInput.trim()) return;
    const clean = promoCodeInput.trim().toUpperCase();
    const found = promoCodes.find(p => p.code === clean && p.isActive);
    if (found) {
      if (found.discountType === 'percentage') {
        const disc = (amount * found.discountValue) / 100;
        setDiscountAmount(disc);
      } else {
        setDiscountAmount(Math.min(amount, found.discountValue));
      }
    } else {
      alert('Invalid or expired promo code.');
    }
  };

  const netPayable = Math.max(0, amount - discountAmount);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMember) return;

    const remainingDue = Math.max(0, (selectedMember.balanceDue || amount) - netPayable);

    const payment = recordPayment({
      memberId: selectedMember.id,
      memberName: selectedMember.fullName,
      memberPhone: selectedMember.phone,
      planName: selectedMember.planName,
      amount,
      discountApplied: discountAmount,
      totalAmount: netPayable,
      amountPaid: netPayable,
      balanceDue: remainingDue,
      paymentMethod,
      paymentStatus: remainingDue === 0 ? 'Paid' : 'Partial',
      collectedBy: `${role.toUpperCase()} (Staff)`,
      notes,
      branchId: selectedMember.branchId
    });

    try {
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.6 } });
    } catch {
      // safe fallback
    }

    onSuccess(payment);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl p-6">
        
        <div className="flex items-center justify-between pb-4 border-b border-neutral-100 dark:border-neutral-800">
          <div className="flex items-center space-x-2.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
              <Receipt className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-neutral-900 dark:text-white">
                Record Member Payment / POS
              </h3>
              <p className="text-xs text-neutral-500">Collect cash, card, or digital fees</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-neutral-400 hover:text-neutral-600 dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 mt-4 text-xs">
          
          {/* Member picker */}
          <div>
            <label className="block font-bold text-neutral-700 dark:text-neutral-300 mb-1">
              Select Member *
            </label>
            <select
              value={selectedMemberId}
              onChange={e => {
                setSelectedMemberId(e.target.value);
                const mem = members.find(m => m.id === e.target.value);
                if (mem && mem.balanceDue > 0) {
                  setAmount(mem.balanceDue);
                }
              }}
              className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-1 focus:ring-rose-500"
            >
              {members.map(m => (
                <option key={m.id} value={m.id}>
                  {m.fullName} ({m.id}) {m.balanceDue > 0 ? `• Due: $${m.balanceDue}` : ''}
                </option>
              ))}
            </select>
          </div>

          {/* Amount */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                Amount ({settings.currencySymbol}) *
              </label>
              <input
                type="number"
                required
                min={1}
                value={amount}
                onChange={e => setAmount(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white font-mono font-bold outline-none focus:ring-1 focus:ring-rose-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                Payment Channel
              </label>
              <select
                value={paymentMethod}
                onChange={e => setPaymentMethod(e.target.value as PaymentMethod)}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none"
              >
                <option value="Cash">Cash</option>
                <option value="Credit/Debit Card">Credit/Debit Card</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="EasyPaisa/JazzCash">EasyPaisa / JazzCash</option>
                <option value="Online Gateway">Online Gateway</option>
              </select>
            </div>
          </div>

          {/* Promo Code Input */}
          <div>
            <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
              Apply Promo Code / Coupon (Optional)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={promoCodeInput}
                onChange={e => setPromoCodeInput(e.target.value.toUpperCase())}
                placeholder="e.g. WELCOME20"
                className="flex-1 px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white uppercase font-mono outline-none"
              />
              <button
                type="button"
                onClick={handleApplyPromo}
                className="px-3 py-2 rounded-xl bg-neutral-200 dark:bg-neutral-700 text-neutral-800 dark:text-neutral-200 font-bold hover:bg-neutral-300 transition-colors"
              >
                Apply
              </button>
            </div>
            {discountAmount > 0 && (
              <div className="text-[10px] text-emerald-500 font-bold mt-1">
                Discount applied: -{formatCurrency(discountAmount, settings.currencySymbol)}
              </div>
            )}
          </div>

          {/* Notes */}
          <div>
            <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
              Transaction Notes
            </label>
            <input
              type="text"
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="e.g. Cash collected at front desk, receipt issued"
              className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none"
            />
          </div>

          {/* Summary Box */}
          <div className="p-3 bg-neutral-50 dark:bg-neutral-850 rounded-2xl border border-neutral-200 dark:border-neutral-800 flex justify-between items-center font-bold text-sm">
            <span>Net Collected Today:</span>
            <span className="font-mono text-emerald-600 dark:text-emerald-400">
              {formatCurrency(netPayable, settings.currencySymbol)}
            </span>
          </div>

          <div className="pt-3 flex items-center justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 font-semibold text-neutral-600 dark:text-neutral-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow-md shadow-emerald-600/30 transition-all hover:scale-105"
            >
              Confirm & Generate Receipt
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
