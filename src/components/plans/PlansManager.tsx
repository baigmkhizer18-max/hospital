import React, { useState } from 'react';
import { useGym } from '../../context/GymContext';
import { MembershipPlan, PromoCode } from '../../types';
import {
  CreditCard,
  Plus,
  Check,
  Tag,
  Sparkles,
  Edit,
  Trash2,
  X,
  Percent,
  CheckCircle2
} from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

export const PlansManager: React.FC = () => {
  const { plans, promoCodes, addPlan, updatePlan, deletePlan, settings } = useGym();

  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState<MembershipPlan | null>(null);

  // Form states for plan
  const [planName, setPlanName] = useState('');
  const [durationMonths, setDurationMonths] = useState(1);
  const [admissionFee, setAdmissionFee] = useState(20);
  const [monthlyFee, setMonthlyFee] = useState(49);
  const [description, setDescription] = useState('');
  const [featuresStr, setFeaturesStr] = useState('Full Gym Floor Access\nLocker Room & Showers\nFree WiFi Pass');
  const [isPopular, setIsPopular] = useState(false);

  const openAddModal = () => {
    setEditingPlan(null);
    setPlanName('');
    setDurationMonths(1);
    setAdmissionFee(20);
    setMonthlyFee(49);
    setDescription('');
    setFeaturesStr('Full Gym Floor Access\nLocker Room & Showers\nFree WiFi Pass');
    setIsPopular(false);
    setIsPlanModalOpen(true);
  };

  const openEditModal = (p: MembershipPlan) => {
    setEditingPlan(p);
    setPlanName(p.name);
    setDurationMonths(p.durationMonths);
    setAdmissionFee(p.admissionFee);
    setMonthlyFee(p.monthlyFee);
    setDescription(p.description);
    setFeaturesStr(p.features.join('\n'));
    setIsPopular(!!p.isPopular);
    setIsPlanModalOpen(true);
  };

  const handleSavePlan = (e: React.FormEvent) => {
    e.preventDefault();
    const features = featuresStr.split('\n').map(f => f.trim()).filter(Boolean);

    if (editingPlan) {
      updatePlan(editingPlan.id, {
        name: planName,
        durationMonths,
        admissionFee,
        monthlyFee,
        description,
        features,
        isPopular
      });
    } else {
      addPlan({
        name: planName,
        durationMonths,
        admissionFee,
        monthlyFee,
        description,
        features,
        isPopular,
        color: 'from-rose-600 to-amber-600'
      });
    }
    setIsPlanModalOpen(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-4 rounded-2xl shadow-sm">
        <div>
          <h2 className="font-extrabold text-lg text-neutral-900 dark:text-white flex items-center gap-2">
            Membership Plans & Pricing
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 font-mono">
              {plans.length} Tiers
            </span>
          </h2>
          <p className="text-xs text-neutral-500">
            Configure monthly, quarterly, yearly packages, admission charges, and discounts
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center space-x-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-rose-600 hover:bg-rose-500 text-white shadow-md shadow-rose-600/30 transition-all hover:scale-105"
        >
          <Plus className="w-4 h-4" />
          <span>+ Create New Plan</span>
        </button>
      </div>

      {/* Plan Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {plans.map(p => (
          <div
            key={p.id}
            className={`rounded-3xl border p-5 flex flex-col justify-between transition-all bg-white dark:bg-neutral-900 ${
              p.isPopular
                ? 'border-rose-500 shadow-lg shadow-rose-500/10 ring-1 ring-rose-500'
                : 'border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700'
            }`}
          >
            <div>
              {/* Popular ribbon */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold">
                  {p.durationMonths} Month{p.durationMonths > 1 ? 's' : ''} Pass
                </span>
                {p.isPopular && (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-gradient-to-r from-rose-600 to-amber-500 text-white shadow-sm flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Best Value
                  </span>
                )}
              </div>

              <h3 className="font-extrabold text-base text-neutral-900 dark:text-white">
                {p.name}
              </h3>
              <p className="text-xs text-neutral-500 mt-1 min-h-[32px]">
                {p.description}
              </p>

              {/* Price display */}
              <div className="my-4 pb-4 border-b border-neutral-100 dark:border-neutral-800">
                <div className="flex items-baseline space-x-1">
                  <span className="text-3xl font-black text-neutral-900 dark:text-white">
                    {formatCurrency(p.monthlyFee, settings.currencySymbol)}
                  </span>
                  <span className="text-xs text-neutral-500 font-medium">
                    / {p.durationMonths === 1 ? 'month' : `${p.durationMonths} mo`}
                  </span>
                </div>
                <div className="text-[11px] text-neutral-400 mt-1">
                  Admission registration: {formatCurrency(p.admissionFee, settings.currencySymbol)}
                </div>
              </div>

              {/* Feature List */}
              <div className="space-y-2 mb-4">
                <div className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">
                  Included Amenities
                </div>
                {p.features.map((feat, fIdx) => (
                  <div key={fIdx} className="flex items-start space-x-2 text-xs text-neutral-700 dark:text-neutral-300">
                    <Check className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Plan actions */}
            <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
              <button
                onClick={() => openEditModal(p)}
                className="flex items-center space-x-1 text-xs text-neutral-500 hover:text-neutral-900 dark:hover:text-white font-medium"
              >
                <Edit className="w-3.5 h-3.5" />
                <span>Edit</span>
              </button>

              <button
                onClick={() => {
                  if (window.confirm(`Delete plan "${p.name}"?`)) {
                    deletePlan(p.id);
                  }
                }}
                className="text-neutral-400 hover:text-rose-500 p-1"
                title="Delete Plan"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Promo Codes & Discounts Section */}
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-5 rounded-3xl shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Tag className="w-4 h-4 text-amber-500" />
            <h3 className="font-extrabold text-sm text-neutral-900 dark:text-white">
              Active Promo Codes & Seasonal Discounts
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {promoCodes.map(pc => (
            <div
              key={pc.id}
              className="p-3.5 rounded-2xl bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 flex items-center justify-between"
            >
              <div>
                <div className="font-mono font-extrabold text-sm text-neutral-900 dark:text-white">
                  {pc.code}
                </div>
                <div className="text-xs text-emerald-500 font-bold mt-0.5">
                  {pc.discountType === 'percentage' ? `${pc.discountValue}% OFF` : `${settings.currencySymbol}${pc.discountValue} FLAT DISCOUNT`}
                </div>
                <div className="text-[10px] text-neutral-400 mt-0.5">
                  Valid until {pc.validUntil}
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-500">
                Active
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Add / Edit Plan Modal */}
      {isPlanModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl p-6">
            
            <div className="flex items-center justify-between pb-4 border-b border-neutral-100 dark:border-neutral-800">
              <h3 className="font-extrabold text-base text-neutral-900 dark:text-white">
                {editingPlan ? 'Edit Membership Plan' : 'Create New Membership Plan'}
              </h3>
              <button
                onClick={() => setIsPlanModalOpen(false)}
                className="p-1 rounded-lg text-neutral-400 hover:text-neutral-600 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePlan} className="space-y-3 mt-4 text-xs">
              <div>
                <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                  Plan Title *
                </label>
                <input
                  type="text"
                  required
                  value={planName}
                  onChange={e => setPlanName(e.target.value)}
                  placeholder="e.g. VIP Elite 6 Months"
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-1 focus:ring-rose-500"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Months
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={durationMonths}
                    onChange={e => setDurationMonths(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Fee ($)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={monthlyFee}
                    onChange={e => setMonthlyFee(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Admission ($)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={admissionFee}
                    onChange={e => setAdmissionFee(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                  Short Description
                </label>
                <input
                  type="text"
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Target audience or key pitch"
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                  Features (One per line)
                </label>
                <textarea
                  rows={4}
                  value={featuresStr}
                  onChange={e => setFeaturesStr(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none font-sans"
                />
              </div>

              <div className="flex items-center space-x-2 pt-1">
                <input
                  type="checkbox"
                  id="isPopular"
                  checked={isPopular}
                  onChange={e => setIsPopular(e.target.checked)}
                  className="rounded text-rose-600 focus:ring-rose-500"
                />
                <label htmlFor="isPopular" className="text-neutral-700 dark:text-neutral-300 font-semibold cursor-pointer">
                  Mark as "Most Popular / Best Value" Badge
                </label>
              </div>

              <div className="pt-3 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsPlanModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 font-semibold text-neutral-600 dark:text-neutral-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold shadow-md shadow-rose-600/30"
                >
                  Save Plan
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};
