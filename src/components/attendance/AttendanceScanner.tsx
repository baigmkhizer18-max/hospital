import React, { useState } from 'react';
import { useGym } from '../../context/GymContext';
import {
  QrCode,
  Search,
  CheckCircle2,
  AlertTriangle,
  Snowflake,
  ShieldCheck,
  RefreshCw,
  Zap,
  Volume2
} from 'lucide-react';
import { Member } from '../../types';

interface AttendanceScannerProps {
  onRenewMember?: (member: Member) => void;
}

export const AttendanceScanner: React.FC<AttendanceScannerProps> = ({ onRenewMember }) => {
  const { checkInMember, members, settings } = useGym();

  const [inputVal, setInputVal] = useState('');
  const [lastResult, setLastResult] = useState<{
    success: boolean;
    message: string;
    member?: Member;
  } | null>(null);

  const [isScanning, setIsScanning] = useState(true);

  const handleCheckIn = (code: string) => {
    if (!code.trim()) return;
    const res = checkInMember(code, 'QR Code');
    setLastResult(res);
    setInputVal('');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    const res = checkInMember(inputVal, 'Manual ID');
    setLastResult(res);
    setInputVal('');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Title Header */}
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-6 rounded-3xl shadow-sm text-center">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-600 to-amber-500 text-white flex items-center justify-center mx-auto mb-3 shadow-lg shadow-rose-600/30">
          <QrCode className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-black text-neutral-900 dark:text-white">
          Reception & Turnstile Check-In Station
        </h2>
        <p className="text-xs text-neutral-500 mt-1 max-w-md mx-auto">
          Scan member QR passes or enter Member ID / Phone number for instant attendance logging with expiry protection.
        </p>

        {/* Audio feedback notice */}
        <div className="inline-flex items-center gap-1.5 text-[11px] text-neutral-400 mt-2 px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800">
          <Volume2 className="w-3.5 h-3.5 text-rose-500" />
          <span>Real-time Audio Feedback & Verification Chimes Enabled</span>
        </div>
      </div>

      {/* Live Scanner Simulator Box */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left: Animated Scanner Box */}
        <div className="bg-neutral-950 border border-neutral-800 rounded-3xl p-6 text-white flex flex-col items-center justify-center min-h-[340px] relative overflow-hidden shadow-2xl">
          
          {/* Animated Laser Scanning Line */}
          {isScanning && (
            <div className="absolute inset-x-8 top-12 h-0.5 bg-gradient-to-r from-transparent via-rose-500 to-transparent shadow-[0_0_15px_#e11d48] animate-pulse transition-all"></div>
          )}

          {/* Target Reticle Frame */}
          <div className="w-48 h-48 rounded-2xl border-2 border-dashed border-rose-500/60 p-4 flex flex-col items-center justify-center relative bg-neutral-900/50 backdrop-blur-sm">
            <QrCode className="w-20 h-20 text-neutral-600 animate-pulse" />
            <div className="text-[10px] font-mono text-neutral-400 mt-2 tracking-widest uppercase">
              Optical Lens Ready
            </div>

            {/* Corner brackets */}
            <div className="absolute top-1 left-1 w-4 h-4 border-t-2 border-l-2 border-rose-500 rounded-tl"></div>
            <div className="absolute top-1 right-1 w-4 h-4 border-t-2 border-r-2 border-rose-500 rounded-tr"></div>
            <div className="absolute bottom-1 left-1 w-4 h-4 border-b-2 border-l-2 border-rose-500 rounded-bl"></div>
            <div className="absolute bottom-1 right-1 w-4 h-4 border-b-2 border-r-2 border-rose-500 rounded-br"></div>
          </div>

          {/* Quick Demo Simulator Buttons */}
          <div className="w-full mt-6 space-y-2">
            <div className="text-[10px] uppercase font-bold text-neutral-400 text-center tracking-wider">
              1-Click Demo Scanner Test Triggers
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleCheckIn('GYM-1001')}
                className="py-2 px-1 text-[10px] font-bold rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30 transition-all text-center"
              >
                ✓ Active Pass
                <div className="text-[9px] text-neutral-400 font-mono">GYM-1001</div>
              </button>

              <button
                type="button"
                onClick={() => handleCheckIn('GYM-1005')}
                className="py-2 px-1 text-[10px] font-bold rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30 hover:bg-rose-500/30 transition-all text-center"
              >
                ✕ Expired Pass
                <div className="text-[9px] text-neutral-400 font-mono">GYM-1005</div>
              </button>

              <button
                type="button"
                onClick={() => handleCheckIn('GYM-1006')}
                className="py-2 px-1 text-[10px] font-bold rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 hover:bg-amber-500/30 transition-all text-center"
              >
                ❄ Frozen Pass
                <div className="text-[9px] text-neutral-400 font-mono">GYM-1006</div>
              </button>
            </div>
          </div>
        </div>

        {/* Right: Manual Input & Instant Verification Result */}
        <div className="space-y-4 flex flex-col justify-between">
          
          {/* Manual Entry Bar */}
          <form
            onSubmit={handleFormSubmit}
            className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-5 rounded-3xl shadow-sm"
          >
            <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-2">
              Manual Check-In by ID, Phone, or Name
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3 top-3 text-neutral-400" />
                <input
                  type="text"
                  value={inputVal}
                  onChange={e => setInputVal(e.target.value)}
                  placeholder="e.g. GYM-1001 or +1 555..."
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-rose-500 font-mono"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md shadow-rose-600/30 transition-all"
              >
                Check In
              </button>
            </div>
          </form>

          {/* Verification Result Display */}
          <div className="flex-1 min-h-[220px]">
            {lastResult ? (
              <div
                className={`h-full p-6 rounded-3xl border flex flex-col justify-between animate-fade-in ${
                  lastResult.success
                    ? 'bg-emerald-500/10 border-emerald-500/30 dark:bg-emerald-950/20'
                    : 'bg-rose-500/10 border-rose-500/30 dark:bg-rose-950/20'
                }`}
              >
                <div>
                  <div className="flex items-center space-x-3 mb-3">
                    {lastResult.success ? (
                      <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                    ) : (
                      <div className="w-10 h-10 rounded-2xl bg-rose-500 text-white flex items-center justify-center shadow-lg shadow-rose-500/30">
                        <AlertTriangle className="w-6 h-6" />
                      </div>
                    )}
                    <div>
                      <h4
                        className={`font-black text-base uppercase tracking-wide ${
                          lastResult.success ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {lastResult.success ? 'ACCESS GRANTED' : 'ACCESS DENIED'}
                      </h4>
                      <p className="text-xs text-neutral-700 dark:text-neutral-300 font-medium">
                        {lastResult.message}
                      </p>
                    </div>
                  </div>

                  {/* Member Profile Snapshot if found */}
                  {lastResult.member && (
                    <div className="bg-white/80 dark:bg-neutral-900/80 p-3.5 rounded-2xl border border-neutral-200 dark:border-neutral-800 flex items-center space-x-3 mt-3">
                      <img
                        src={lastResult.member.avatarUrl}
                        alt={lastResult.member.fullName}
                        className="w-12 h-12 rounded-xl object-cover border-2 border-neutral-300 dark:border-neutral-700"
                      />
                      <div className="min-w-0 flex-1 text-xs">
                        <div className="font-bold text-neutral-900 dark:text-white truncate">
                          {lastResult.member.fullName}
                        </div>
                        <div className="text-neutral-500 text-[11px]">
                          {lastResult.member.planName} • ID: {lastResult.member.id}
                        </div>
                        <div className="text-[10px] text-neutral-400">
                          Expiry: {lastResult.member.expiryDate}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Overdue Renewal Shortcut */}
                {!lastResult.success && lastResult.member && onRenewMember && (
                  <button
                    onClick={() => onRenewMember(lastResult.member!)}
                    className="mt-4 w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white flex items-center justify-center space-x-1.5 shadow-md shadow-rose-600/30 transition-all hover:scale-[1.02]"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Renew Membership Right Now →</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="h-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 flex flex-col items-center justify-center text-center shadow-sm">
                <ShieldCheck className="w-12 h-12 text-neutral-300 dark:text-neutral-700 mb-2" />
                <h4 className="text-sm font-bold text-neutral-700 dark:text-neutral-300">
                  Ready for Scanner Input
                </h4>
                <p className="text-xs text-neutral-400 max-w-xs mt-1">
                  Scan a digital membership card QR or click one of the demo buttons above to verify access.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
