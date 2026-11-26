import React, { useState } from 'react';
import { Member } from '../../types';
import { useGym } from '../../context/GymContext';
import { Snowflake, X, Calendar, AlertCircle } from 'lucide-react';

interface FreezeModalProps {
  member: Member;
  onClose: () => void;
}

export const FreezeModal: React.FC<FreezeModalProps> = ({ member, onClose }) => {
  const { freezeMembership } = useGym();
  const [days, setDays] = useState(30);
  const [reason, setReason] = useState('Medical rest / Travelling abroad');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    freezeMembership(member.id, reason, days);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl p-6">
        
        <div className="flex items-center justify-between pb-4 border-b border-neutral-100 dark:border-neutral-800">
          <div className="flex items-center space-x-2.5">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
              <Snowflake className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-neutral-900 dark:text-white">
                Freeze Membership Pass
              </h3>
              <p className="text-xs text-neutral-500">{member.fullName} ({member.id})</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-neutral-400 hover:text-neutral-600 dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4 text-xs">
          <div>
            <label className="block font-bold text-neutral-700 dark:text-neutral-300 mb-1">
              Freeze Duration (Days)
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[15, 30, 60, 90].map(d => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDays(d)}
                  className={`py-2 rounded-xl font-bold border transition-all ${
                    days === d
                      ? 'border-amber-500 bg-amber-500/10 text-amber-600 dark:text-amber-400'
                      : 'border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400'
                  }`}
                >
                  {d} Days
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
              Reason for Freeze
            </label>
            <input
              type="text"
              required
              value={reason}
              onChange={e => setReason(e.target.value)}
              placeholder="e.g. Surgery recovery, traveling abroad, exam break"
              className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-1 focus:ring-amber-500"
            />
          </div>

          <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-amber-700 dark:text-amber-300 flex items-start space-x-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-bold">Automatic Expiry Extension</div>
              <div className="text-[11px] mt-0.5">
                The member's expiry date will automatically be pushed forward by {days} days, so they do not lose paid gym days.
              </div>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 font-semibold text-neutral-600 dark:text-neutral-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold shadow-md shadow-amber-600/30 transition-all"
            >
              Confirm Freeze ({days} Days)
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
