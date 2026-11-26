import React, { useState } from 'react';
import { useGym } from '../../context/GymContext';
import {
  Clock,
  MessageCircle,
  RefreshCw,
  AlertCircle,
  ExternalLink,
  CheckCircle2
} from 'lucide-react';
import { formatDate, getDaysUntilExpiry, generateWhatsAppReminder } from '../../utils/formatters';
import { Member } from '../../types';

interface ExpiringSoonListProps {
  onRenewMember: (member: Member) => void;
}

export const ExpiringSoonList: React.FC<ExpiringSoonListProps> = ({ onRenewMember }) => {
  const { members, settings } = useGym();
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Find members expiring in next 7 days, or expired within past 3 days
  const expiringMembers = members.filter(m => {
    if (m.status === 'Cancelled' || m.status === 'Frozen') return false;
    const days = getDaysUntilExpiry(m.expiryDate);
    return days <= 7;
  }).sort((a, b) => getDaysUntilExpiry(a.expiryDate) - getDaysUntilExpiry(b.expiryDate));

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-extrabold text-base text-neutral-900 dark:text-white flex items-center gap-2">
            <Clock className="w-4 h-4 text-rose-500" />
            Expiring Soon (Next 7 Days)
          </h3>
          <p className="text-xs text-neutral-500">
            Send instant WhatsApp renewals with pre-filled payment message
          </p>
        </div>
        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-500 border border-rose-500/20">
          {expiringMembers.length} Require Action
        </span>
      </div>

      {toastMessage && (
        <div className="mb-3 p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-600 dark:text-emerald-400 text-xs flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      {expiringMembers.length === 0 ? (
        <div className="text-center py-8 text-neutral-400">
          <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2 opacity-80" />
          <p className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">All memberships are in good standing!</p>
          <p className="text-xs text-neutral-500">No members expiring within the next 7 days.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-neutral-100 dark:border-neutral-800 text-neutral-400 uppercase font-bold text-[10px] tracking-wider">
                <th className="pb-2.5">Member</th>
                <th className="pb-2.5">Plan</th>
                <th className="pb-2.5">Expiry Date</th>
                <th className="pb-2.5">Time Left</th>
                <th className="pb-2.5">Dues</th>
                <th className="pb-2.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
              {expiringMembers.map(m => {
                const days = getDaysUntilExpiry(m.expiryDate);
                const isOverdue = days < 0;
                const isToday = days === 0;

                const waLink = generateWhatsAppReminder(
                  m.phone,
                  m.fullName,
                  settings.gymName,
                  m.planName,
                  m.expiryDate,
                  m.balanceDue,
                  settings.currencySymbol
                );

                return (
                  <tr key={m.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-800/40 transition-colors">
                    <td className="py-3">
                      <div className="flex items-center space-x-3">
                        <img
                          src={m.avatarUrl}
                          alt={m.fullName}
                          className="w-8 h-8 rounded-full object-cover border border-neutral-200 dark:border-neutral-700"
                        />
                        <div>
                          <div className="font-bold text-neutral-900 dark:text-white flex items-center gap-1.5">
                            {m.fullName}
                            <span className="text-[10px] text-neutral-400 font-mono">({m.id})</span>
                          </div>
                          <div className="text-[11px] text-neutral-500">{m.phone}</div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 font-medium text-neutral-700 dark:text-neutral-300">
                      {m.planName}
                    </td>

                    <td className="py-3 text-neutral-600 dark:text-neutral-400 font-mono">
                      {formatDate(m.expiryDate)}
                    </td>

                    <td className="py-3">
                      {isOverdue ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
                          Expired {Math.abs(days)}d ago
                        </span>
                      ) : isToday ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                          Expires Today!
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400">
                          {days} days left
                        </span>
                      )}
                    </td>

                    <td className="py-3">
                      {m.balanceDue > 0 ? (
                        <span className="font-bold text-rose-600 dark:text-rose-400">
                          {settings.currencySymbol}{m.balanceDue}
                        </span>
                      ) : (
                        <span className="text-emerald-500 font-medium">Cleared</span>
                      )}
                    </td>

                    <td className="py-3 text-right">
                      <div className="flex items-center justify-end space-x-1.5">
                        {/* WhatsApp Reminder Button */}
                        <a
                          href={waLink}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => showToast(`WhatsApp message opened for ${m.fullName}`)}
                          className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-all hover:scale-105"
                          title="Send pre-filled WhatsApp reminder"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">WhatsApp</span>
                        </a>

                        {/* Renew Action Button */}
                        <button
                          onClick={() => onRenewMember(m)}
                          className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white shadow-sm transition-all hover:scale-105"
                          title="Instant membership renewal"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>Renew</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
