import React from 'react';
import { Member, GymSettings } from '../../types';
import { QRCodeSVG } from '../../utils/qrCodeGenerator';
import { formatDate } from '../../utils/formatters';
import { X, Printer, ShieldCheck, Dumbbell, Sparkles } from 'lucide-react';

interface MemberIdCardModalProps {
  member: Member;
  settings: GymSettings;
  onClose: () => void;
}

export const MemberIdCardModal: React.FC<MemberIdCardModalProps> = ({ member, settings, onClose }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl relative">
        
        {/* Header toolbar */}
        <div className="p-4 border-b border-neutral-100 dark:border-neutral-800 flex items-center justify-between no-print">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-rose-500" />
            <h3 className="font-extrabold text-sm text-neutral-900 dark:text-white">
              Official Digital Membership Pass
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-600 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable Card Area */}
        <div className="p-6 flex flex-col items-center">
          
          {/* Physical ID Card Preview */}
          <div className="w-full max-w-[340px] rounded-2xl overflow-hidden shadow-xl border border-neutral-700 bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 text-white p-5 relative print-card">
            
            {/* Top metallic bar */}
            <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 rounded-lg bg-rose-600 flex items-center justify-center text-white font-bold">
                  <Dumbbell className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-black text-xs tracking-wider text-rose-500 uppercase">
                    {settings.gymName}
                  </div>
                  <div className="text-[8px] text-neutral-400 tracking-widest uppercase">
                    ALL-ACCESS ATHLETIC PASS
                  </div>
                </div>
              </div>

              <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider ${
                member.status === 'Active'
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
              }`}>
                {member.status}
              </span>
            </div>

            {/* Member Details & Photo */}
            <div className="flex items-center space-x-4 my-4">
              <div className="relative">
                <img
                  src={member.avatarUrl}
                  alt={member.fullName}
                  className="w-16 h-16 rounded-xl object-cover border-2 border-rose-500 shadow-md"
                />
                <span className="absolute -bottom-1 -right-1 bg-neutral-900 p-0.5 rounded-full">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <h4 className="font-extrabold text-sm text-white truncate leading-tight">
                  {member.fullName}
                </h4>
                <div className="text-[10px] text-neutral-400 font-mono mt-0.5">
                  ID: <span className="text-white font-bold">{member.id}</span>
                </div>
                <div className="text-[10px] text-rose-400 font-semibold mt-0.5">
                  {member.planName}
                </div>
                <div className="text-[9px] text-neutral-400">
                  Expires: <span className="text-neutral-200">{formatDate(member.expiryDate)}</span>
                </div>
              </div>
            </div>

            {/* QR Code & Barcode Section */}
            <div className="bg-white rounded-xl p-3 flex items-center justify-between text-neutral-900 shadow-inner">
              <div className="space-y-1">
                <div className="text-[9px] font-bold uppercase tracking-wider text-neutral-500">
                  Scan at Turnstile
                </div>
                <div className="font-mono text-xs font-black tracking-widest text-neutral-800">
                  {member.id}
                </div>
                <div className="text-[8px] text-neutral-400">
                  National ID: {member.cnic || 'N/A'}
                </div>
              </div>

              <QRCodeSVG value={member.id} size={70} />
            </div>

            {/* Card Footer */}
            <div className="mt-3 flex items-center justify-between text-[8px] text-neutral-500">
              <span>{settings.phone}</span>
              <span>Authorized Signature</span>
            </div>
          </div>

          <p className="text-xs text-neutral-500 mt-4 text-center no-print">
            Member can present this on mobile screen or print it as a wallet card.
          </p>

          {/* Action buttons */}
          <div className="flex items-center space-x-3 mt-4 w-full max-w-[340px] no-print">
            <button
              onClick={handlePrint}
              className="flex-1 flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl text-xs font-bold bg-neutral-900 hover:bg-neutral-800 dark:bg-neutral-100 dark:hover:bg-white text-white dark:text-neutral-900 transition-colors shadow-md"
            >
              <Printer className="w-4 h-4" />
              <span>Print Member Pass</span>
            </button>
            <button
              onClick={onClose}
              className="py-2.5 px-4 rounded-xl text-xs font-semibold border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              Close
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
