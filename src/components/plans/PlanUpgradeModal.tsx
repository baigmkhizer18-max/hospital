import React, { useState } from 'react';
import { Member, PaymentMethod } from '../../types';
import { useGym } from '../../context/GymContext';
import { RefreshCw, X, Check, ShieldCheck, DollarSign } from 'lucide-react';
import confetti from 'canvas-confetti';
import { formatCurrency } from '../../utils/formatters';

interface PlanUpgradeModalProps {
  member: Member;
  onClose: () => void;
  onSuccess: () => void;
}

export const PlanUpgradeModal: React.FC<PlanUpgradeModalProps> = ({ member, onClose, onSuccess }) => {
  const { plans, settings, renewMembership } = useGym();

  const [selectedPlanId, setSelectedPlanId] = useState<string>(member.planId || plans[0]?.id);
  const [durationMonths, setDurationMonths] = useState<number>(1);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Cash');
  const [amountPaid, setAmountPaid] = useState<number>(0);

  const selectedPlan = plans.find(p => p.id === selectedPlanId) || plans[0];

  // Set default amount paid when plan changes
  React.useEffect(() => {
    if (selectedPlan) {
      setDurationMonths(selectedPlan.durationMonths);
      setAmountPaid(selectedPlan.monthlyFee);
    }
  }, [selectedPlanId, selectedPlan]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    renewMembership(member.id, selectedPlan.id, durationMonths, amountPaid, paymentMethod);
    try {
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    } catch {
      // safe fallback
    }
    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl p-6">
        
        <div className="flex items-center justify-between pb-4 border-b border-neutral-100 dark:border-neutral-800">
          <div className="flex items-center space-x-2.5">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-500 flex items-center justify-center">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-neutral-900 dark:text-white">
                Renew / Upgrade Membership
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
          
          {/* Plan selection */}
          <div>
            <label className="block font-bold text-neutral-700 dark:text-neutral-300 mb-2">
              Select Membership Tier
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {plans.map(p => (
                <div
                  key={p.id}
                  onClick={() => setSelectedPlanId(p.id)}
                  className={`p-3 rounded-2xl border transition-all cursor-pointer ${
                    selectedPlanId === p.id
                      ? 'border-rose-500 bg-rose-500/10 dark:bg-rose-500/20'
                      : 'border-neutral-200 dark:border-neutral-800 hover:border-neutral-400'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-neutral-900 dark:text-white text-[11px] truncate">
                      {p.name}
                    </span>
                    {selectedPlanId === p.id && <Check className="w-3.5 h-3.5 text-rose-500" />}
                  </div>
                  <div className="font-extrabold text-rose-500 mt-1">
                    {formatCurrency(p.monthlyFee, settings.currencySymbol)}{' '}
                    <span className="text-[10px] font-normal text-neutral-500">/ {p.durationMonths}mo</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment breakdown */}
          <div className="p-4 bg-neutral-50 dark:bg-neutral-850 rounded-2xl border border-neutral-200 dark:border-neutral-800 space-y-2">
            <div className="flex justify-between text-neutral-500">
              <span>Standard Plan Fee:</span>
              <span className="font-bold text-neutral-800 dark:text-neutral-200 font-mono">
                {formatCurrency(selectedPlan.monthlyFee, settings.currencySymbol)}
              </span>
            </div>
            <div className="flex justify-between text-neutral-500">
              <span>Duration to Add:</span>
              <span className="font-bold text-neutral-800 dark:text-neutral-200">
                +{selectedPlan.durationMonths} Month(s)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                Amount Paid Today
              </label>
              <input
                type="number"
                value={amountPaid}
                onChange={e => setAmountPaid(Number(e.target.value))}
                min={0}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-1 focus:ring-rose-500 font-mono font-bold"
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
              </select>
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
              className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold shadow-md shadow-rose-600/30 transition-all"
            >
              Confirm Renewal
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
