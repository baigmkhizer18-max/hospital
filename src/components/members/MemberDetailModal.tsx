import React, { useState } from 'react';
import { useGym } from '../../context/GymContext';
import { Member } from '../../types';
import {
  X,
  QrCode,
  CreditCard,
  HeartPulse,
  Dumbbell,
  Apple,
  CalendarCheck,
  MessageCircle,
  Receipt,
  Snowflake,
  ShieldAlert,
  Edit,
  Trash2,
  CheckCircle2
} from 'lucide-react';
import { formatDate, getDaysUntilExpiry, generateWhatsAppReminder, formatCurrency } from '../../utils/formatters';

interface MemberDetailModalProps {
  member: Member;
  onClose: () => void;
  onEdit: (member: Member) => void;
  onShowIdCard: (member: Member) => void;
  onRecordPayment: (member: Member) => void;
  onFreeze: (member: Member) => void;
  onRenew: (member: Member) => void;
}

export const MemberDetailModal: React.FC<MemberDetailModalProps> = ({
  member,
  onClose,
  onEdit,
  onShowIdCard,
  onRecordPayment,
  onFreeze,
  onRenew
}) => {
  const {
    trainers,
    payments,
    attendance,
    workoutPlans,
    dietPlans,
    settings,
    deleteMember,
    unfreezeMembership
  } = useGym();

  const [activeTab, setActiveTab] = useState<'overview' | 'workout' | 'payments' | 'attendance'>('overview');

  const trainer = trainers.find(t => t.id === member.assignedTrainerId);
  const memberPayments = payments.filter(p => p.memberId === member.id);
  const memberAttendance = attendance.filter(a => a.memberId === member.id);
  const assignedWorkout = workoutPlans.find(w => w.memberId === member.id || w.id === 'workout-1');
  const assignedDiet = dietPlans.find(d => d.memberId === member.id || d.id === 'diet-1');

  const daysLeft = getDaysUntilExpiry(member.expiryDate);

  const waLink = generateWhatsAppReminder(
    member.phone,
    member.fullName,
    settings.gymName,
    member.planName,
    member.expiryDate,
    member.balanceDue,
    settings.currencySymbol
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
        
        {/* Top Header Hero */}
        <div className="p-6 bg-gradient-to-r from-neutral-900 via-neutral-950 to-neutral-900 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-5">
            <div className="relative">
              <img
                src={member.avatarUrl}
                alt={member.fullName}
                className="w-20 h-20 rounded-2xl object-cover border-2 border-rose-500 shadow-xl"
              />
              <span className={`absolute -bottom-1 -right-1 px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${
                member.status === 'Active'
                  ? 'bg-emerald-500 text-white'
                  : member.status === 'Frozen'
                  ? 'bg-amber-500 text-neutral-900'
                  : 'bg-rose-500 text-white'
              }`}>
                {member.status}
              </span>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2">
                <h3 className="font-extrabold text-xl text-white truncate">
                  {member.fullName}
                </h3>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-neutral-800 text-neutral-300">
                  {member.id}
                </span>
              </div>
              <div className="text-xs text-rose-400 font-semibold mt-0.5">
                {member.planName} • Member since {formatDate(member.joinDate)}
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-300 mt-2">
                <span>📱 {member.phone}</span>
                {member.email && <span>✉️ {member.email}</span>}
                {trainer && <span>🏋️ Coach: {trainer.fullName}</span>}
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex sm:flex-col gap-2">
              <button
                onClick={() => onShowIdCard(member)}
                className="flex items-center justify-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-neutral-800 hover:bg-neutral-700 text-white transition-all"
              >
                <QrCode className="w-3.5 h-3.5 text-rose-500" />
                <span>Digital Pass</span>
              </button>

              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-all"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Quick KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-4 bg-neutral-100/60 dark:bg-neutral-850 border-b border-neutral-200 dark:border-neutral-800 text-center">
          <div className="p-2">
            <div className="text-[10px] uppercase font-bold text-neutral-400">BMI Metric</div>
            <div className="text-base font-extrabold text-neutral-900 dark:text-white mt-0.5">
              {member.bmi}
            </div>
            <div className="text-[10px] text-emerald-500 font-medium">{member.bmiCategory}</div>
          </div>

          <div className="p-2">
            <div className="text-[10px] uppercase font-bold text-neutral-400">Weight & Height</div>
            <div className="text-base font-extrabold text-neutral-900 dark:text-white mt-0.5">
              {member.weightKg} kg
            </div>
            <div className="text-[10px] text-neutral-500">{member.heightCm} cm</div>
          </div>

          <div className="p-2">
            <div className="text-[10px] uppercase font-bold text-neutral-400">Membership Expiry</div>
            <div className="text-base font-extrabold text-neutral-900 dark:text-white mt-0.5">
              {formatDate(member.expiryDate)}
            </div>
            <div className={`text-[10px] font-semibold ${daysLeft < 0 ? 'text-rose-500' : 'text-neutral-500'}`}>
              {daysLeft < 0 ? `Expired (${Math.abs(daysLeft)}d ago)` : `${daysLeft} days left`}
            </div>
          </div>

          <div className="p-2">
            <div className="text-[10px] uppercase font-bold text-neutral-400">Outstanding Due</div>
            <div className={`text-base font-extrabold mt-0.5 ${member.balanceDue > 0 ? 'text-rose-500' : 'text-emerald-500'}`}>
              {formatCurrency(member.balanceDue, settings.currencySymbol)}
            </div>
            <div className="text-[10px] text-neutral-500">
              Paid: {formatCurrency(member.totalPaid, settings.currencySymbol)}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-neutral-200 dark:border-neutral-800 px-6 bg-white dark:bg-neutral-900 text-xs font-bold">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 px-4 border-b-2 transition-all ${
              activeTab === 'overview'
                ? 'border-rose-600 text-rose-600 dark:text-rose-400'
                : 'border-transparent text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            Overview & Health
          </button>
          <button
            onClick={() => setActiveTab('workout')}
            className={`py-3 px-4 border-b-2 transition-all ${
              activeTab === 'workout'
                ? 'border-rose-600 text-rose-600 dark:text-rose-400'
                : 'border-transparent text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            Workouts & Diet
          </button>
          <button
            onClick={() => setActiveTab('payments')}
            className={`py-3 px-4 border-b-2 transition-all ${
              activeTab === 'payments'
                ? 'border-rose-600 text-rose-600 dark:text-rose-400'
                : 'border-transparent text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            Payment History ({memberPayments.length})
          </button>
          <button
            onClick={() => setActiveTab('attendance')}
            className={`py-3 px-4 border-b-2 transition-all ${
              activeTab === 'attendance'
                ? 'border-rose-600 text-rose-600 dark:text-rose-400'
                : 'border-transparent text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            Attendance Logs ({memberAttendance.length})
          </button>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-4 animate-fade-in text-xs">
              
              {/* Emergency & Address */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700/60">
                  <div className="text-[10px] uppercase font-bold text-neutral-400 mb-1">
                    Contact & Address
                  </div>
                  <div className="font-semibold text-neutral-900 dark:text-white">
                    {member.address || 'No address provided'}
                  </div>
                  <div className="text-neutral-500 mt-1">
                    CNIC: <span className="font-mono text-neutral-700 dark:text-neutral-300">{member.cnic || 'N/A'}</span>
                  </div>
                  <div className="text-neutral-500">
                    Gender: {member.gender} • DOB: {member.dob}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700/60">
                  <div className="text-[10px] uppercase font-bold text-neutral-400 mb-1">
                    Emergency Contact
                  </div>
                  <div className="font-bold text-neutral-900 dark:text-white">
                    {member.emergencyContactName || 'None listed'}
                  </div>
                  <div className="text-rose-500 font-semibold mt-1">
                    {member.emergencyContactPhone || 'N/A'}
                  </div>
                  <div className="text-[10px] text-neutral-400 mt-2">
                    Notified immediately during medical emergencies or gym injuries.
                  </div>
                </div>
              </div>

              {/* Health Notes & Fitness Goals */}
              <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700/60 space-y-2">
                <div className="text-[10px] uppercase font-bold text-neutral-400">
                  Fitness Goals & Motivations
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {member.fitnessGoals?.map(g => (
                    <span
                      key={g}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20"
                    >
                      🎯 {g}
                    </span>
                  ))}
                </div>

                <div className="pt-2 border-t border-neutral-200 dark:border-neutral-700">
                  <div className="text-[10px] uppercase font-bold text-neutral-400">
                    Medical Notes & Precautions
                  </div>
                  <div className="text-neutral-700 dark:text-neutral-300 mt-1">
                    {member.medicalConditions || 'No existing health conditions reported.'}
                  </div>
                </div>
              </div>

              {/* Freeze status if any */}
              {member.status === 'Frozen' && (
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-300 flex items-center justify-between">
                  <div>
                    <div className="font-bold flex items-center gap-1.5">
                      <Snowflake className="w-4 h-4" />
                      Membership Currently Frozen
                    </div>
                    <div className="text-[11px] mt-0.5">
                      Period: {member.freezeStartDate} to {member.freezeEndDate} • Reason: {member.freezeReason}
                    </div>
                  </div>
                  <button
                    onClick={() => unfreezeMembership(member.id)}
                    className="px-3 py-1.5 bg-amber-600 text-white rounded-lg font-bold text-xs hover:bg-amber-500"
                  >
                    Unfreeze Now
                  </button>
                </div>
              )}

            </div>
          )}

          {/* TAB 2: WORKOUT & DIET */}
          {activeTab === 'workout' && (
            <div className="space-y-4 animate-fade-in text-xs">
              {assignedWorkout ? (
                <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700/60">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-extrabold text-sm text-neutral-900 dark:text-white flex items-center gap-2">
                      <Dumbbell className="w-4 h-4 text-rose-500" />
                      {assignedWorkout.title}
                    </h4>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-neutral-200 dark:bg-neutral-700">
                      {assignedWorkout.difficulty}
                    </span>
                  </div>
                  <p className="text-neutral-500 mb-3">Goal: {assignedWorkout.goal}</p>

                  <div className="space-y-2">
                    {assignedWorkout.days.slice(0, 2).map((day, dIdx) => (
                      <div key={dIdx} className="p-3 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800">
                        <div className="font-bold text-rose-500 mb-1">{day.dayName}</div>
                        <ul className="space-y-1">
                          {day.exercises.slice(0, 3).map((ex, eIdx) => (
                            <li key={eIdx} className="flex justify-between text-neutral-600 dark:text-neutral-300">
                              <span>• {ex.name}</span>
                              <span className="font-mono">{ex.sets} sets × {ex.reps} reps</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-6 text-neutral-400">
                  No custom workout routine assigned yet.
                </div>
              )}

              {assignedDiet && (
                <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700/60">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-extrabold text-sm text-neutral-900 dark:text-white flex items-center gap-2">
                      <Apple className="w-4 h-4 text-emerald-500" />
                      {assignedDiet.title}
                    </h4>
                    <span className="text-emerald-500 font-extrabold">{assignedDiet.dailyCalories} kcal/day</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 my-2 text-center">
                    <div className="p-2 bg-white dark:bg-neutral-900 rounded-lg">
                      <div className="text-[10px] text-neutral-400">Protein</div>
                      <div className="font-bold text-rose-500">{assignedDiet.proteinGrams}g</div>
                    </div>
                    <div className="p-2 bg-white dark:bg-neutral-900 rounded-lg">
                      <div className="text-[10px] text-neutral-400">Carbs</div>
                      <div className="font-bold text-amber-500">{assignedDiet.carbsGrams}g</div>
                    </div>
                    <div className="p-2 bg-white dark:bg-neutral-900 rounded-lg">
                      <div className="text-[10px] text-neutral-400">Fats</div>
                      <div className="font-bold text-blue-500">{assignedDiet.fatsGrams}g</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: PAYMENTS */}
          {activeTab === 'payments' && (
            <div className="space-y-3 animate-fade-in text-xs">
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-neutral-700 dark:text-neutral-300">
                  All Member Invoices & Receipts
                </span>
                <button
                  onClick={() => onRecordPayment(member)}
                  className="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white rounded-lg font-bold text-xs"
                >
                  + Record Payment
                </button>
              </div>

              {memberPayments.length === 0 ? (
                <p className="text-center py-6 text-neutral-400">No payment records found.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-neutral-200 dark:border-neutral-800 text-neutral-400 uppercase text-[10px]">
                        <th className="pb-2">Invoice #</th>
                        <th className="pb-2">Date</th>
                        <th className="pb-2">Amount Paid</th>
                        <th className="pb-2">Balance</th>
                        <th className="pb-2">Method</th>
                        <th className="pb-2">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
                      {memberPayments.map(p => (
                        <tr key={p.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-800/40">
                          <td className="py-2.5 font-mono font-bold text-neutral-900 dark:text-white">{p.id}</td>
                          <td className="py-2.5 text-neutral-500">{formatDate(p.date)}</td>
                          <td className="py-2.5 font-bold text-emerald-500">{settings.currencySymbol}{p.amountPaid}</td>
                          <td className="py-2.5 text-rose-500">{settings.currencySymbol}{p.balanceDue}</td>
                          <td className="py-2.5 text-neutral-600 dark:text-neutral-400">{p.paymentMethod}</td>
                          <td className="py-2.5">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-500">
                              {p.paymentStatus}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: ATTENDANCE */}
          {activeTab === 'attendance' && (
            <div className="space-y-3 animate-fade-in text-xs">
              <div className="font-bold text-neutral-700 dark:text-neutral-300 mb-2">
                Turnstile & Reception Check-in History
              </div>
              {memberAttendance.length === 0 ? (
                <p className="text-center py-6 text-neutral-400">No attendance check-ins recorded yet.</p>
              ) : (
                <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
                  {memberAttendance.map(att => (
                    <div key={att.id} className="py-2.5 flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        <div>
                          <div className="font-semibold text-neutral-900 dark:text-white">
                            {formatDate(att.date)} at {att.time}
                          </div>
                          <div className="text-[10px] text-neutral-500">Method: {att.method}</div>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 bg-neutral-100 dark:bg-neutral-800 rounded font-mono text-[10px]">
                        Verified
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>

        {/* Modal Bottom Actions */}
        <div className="p-4 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-850 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onEdit(member)}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors"
            >
              <Edit className="w-3.5 h-3.5" />
              <span>Edit Profile</span>
            </button>

            {member.status !== 'Frozen' && (
              <button
                onClick={() => onFreeze(member)}
                className="flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-neutral-300 dark:border-neutral-700 text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-950/30 transition-colors"
              >
                <Snowflake className="w-3.5 h-3.5" />
                <span>Freeze</span>
              </button>
            )}

            <button
              onClick={() => {
                if (window.confirm(`Are you sure you want to delete ${member.fullName}?`)) {
                  deleteMember(member.id);
                  onClose();
                }
              }}
              className="p-2 text-neutral-400 hover:text-rose-500 rounded-lg transition-colors"
              title="Delete member"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => onRenew(member)}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold shadow-md shadow-rose-600/30 transition-all"
            >
              Renew Membership
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 border border-neutral-300 dark:border-neutral-700 rounded-xl text-xs font-semibold text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-800"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
