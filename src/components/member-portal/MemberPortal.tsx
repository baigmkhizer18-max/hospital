import React, { useState } from 'react';
import { useGym } from '../../context/GymContext';
import { QRCodeSVG } from '../../utils/qrCodeGenerator';
import { formatDate, getDaysUntilExpiry, formatCurrency } from '../../utils/formatters';
import {
  QrCode,
  CreditCard,
  Dumbbell,
  Apple,
  CalendarCheck,
  Award,
  Sparkles,
  Printer,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Droplets,
  Target
} from 'lucide-react';
import { PlanUpgradeModal } from '../plans/PlanUpgradeModal';

export const MemberPortal: React.FC = () => {
  const {
    activeMemberId,
    members,
    workoutPlans,
    dietPlans,
    attendance,
    classes,
    payments,
    settings
  } = useGym();

  const [activeTab, setActiveTab] = useState<'pass' | 'workout' | 'diet' | 'classes' | 'history'>('pass');
  const [isRenewModalOpen, setIsRenewModalOpen] = useState(false);

  const member = members.find(m => m.id === activeMemberId) || members[0];
  if (!member) {
    return <div className="p-8 text-center text-neutral-400">No member selected.</div>;
  }

  const daysLeft = getDaysUntilExpiry(member.expiryDate);
  const isExpiringSoon = daysLeft >= 0 && daysLeft <= 7;
  const isExpired = daysLeft < 0;

  const assignedWorkout = workoutPlans.find(w => w.memberId === member.id || w.id === 'workout-1');
  const assignedDiet = dietPlans.find(d => d.memberId === member.id || d.id === 'diet-1');
  const memberAttendance = attendance.filter(a => a.memberId === member.id);
  const memberPayments = payments.filter(p => p.memberId === member.id);

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-neutral-900 via-neutral-950 to-neutral-900 text-white p-6 rounded-3xl shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <img
            src={member.avatarUrl}
            alt={member.fullName}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-rose-500 shadow-md"
          />
          <div>
            <div className="text-xs uppercase font-mono tracking-wider text-rose-400">
              MEMBER ACCESS PORTAL
            </div>
            <h2 className="text-xl font-black text-white">
              Welcome back, {member.fullName}! 👋
            </h2>
            <div className="text-xs text-neutral-400 mt-0.5">
              Pass ID: <span className="font-mono text-white font-bold">{member.id}</span> • {member.planName}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {member.balanceDue > 0 && (
            <div className="px-3 py-1.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-400 text-xs font-bold">
              Due: {formatCurrency(member.balanceDue, settings.currencySymbol)}
            </div>
          )}
          <button
            onClick={() => setIsRenewModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md shadow-rose-600/30 transition-all hover:scale-105"
          >
            Renew Pass
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-neutral-200 dark:border-neutral-800 text-xs font-bold overflow-x-auto pb-1 gap-1">
        <button
          onClick={() => setActiveTab('pass')}
          className={`flex items-center space-x-1.5 px-4 py-2.5 rounded-xl transition-all whitespace-nowrap ${
            activeTab === 'pass'
              ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20'
              : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
          }`}
        >
          <QrCode className="w-4 h-4" />
          <span>My QR Card</span>
        </button>

        <button
          onClick={() => setActiveTab('workout')}
          className={`flex items-center space-x-1.5 px-4 py-2.5 rounded-xl transition-all whitespace-nowrap ${
            activeTab === 'workout'
              ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20'
              : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
          }`}
        >
          <Dumbbell className="w-4 h-4" />
          <span>Workout Plan</span>
        </button>

        <button
          onClick={() => setActiveTab('diet')}
          className={`flex items-center space-x-1.5 px-4 py-2.5 rounded-xl transition-all whitespace-nowrap ${
            activeTab === 'diet'
              ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20'
              : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
          }`}
        >
          <Apple className="w-4 h-4" />
          <span>Diet & Nutrition</span>
        </button>

        <button
          onClick={() => setActiveTab('classes')}
          className={`flex items-center space-x-1.5 px-4 py-2.5 rounded-xl transition-all whitespace-nowrap ${
            activeTab === 'classes'
              ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20'
              : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
          }`}
        >
          <CalendarCheck className="w-4 h-4" />
          <span>Class Bookings</span>
        </button>

        <button
          onClick={() => setActiveTab('history')}
          className={`flex items-center space-x-1.5 px-4 py-2.5 rounded-xl transition-all whitespace-nowrap ${
            activeTab === 'history'
              ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20'
              : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>Check-in Logs</span>
        </button>
      </div>

      {/* TAB CONTENT: MY QR PASS */}
      {activeTab === 'pass' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
          
          {/* Card Presentation */}
          <div className="flex flex-col items-center">
            <div className="w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl border border-neutral-700 bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 text-white p-6 relative">
              <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-xl bg-rose-600 flex items-center justify-center text-white">
                    <Dumbbell className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-black text-xs tracking-wider text-rose-500 uppercase">
                      {settings.gymName}
                    </div>
                    <div className="text-[9px] text-neutral-400">VIP ATHLETIC PASS</div>
                  </div>
                </div>

                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                  member.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                }`}>
                  {member.status}
                </span>
              </div>

              <div className="flex items-center space-x-4 my-5">
                <img
                  src={member.avatarUrl}
                  alt={member.fullName}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-rose-500 shadow-md"
                />
                <div>
                  <h3 className="font-black text-base text-white">{member.fullName}</h3>
                  <div className="text-xs text-rose-400 font-semibold">{member.planName}</div>
                  <div className="text-[10px] text-neutral-400 font-mono mt-0.5">ID: {member.id}</div>
                  <div className="text-[10px] text-neutral-400">Expires: {formatDate(member.expiryDate)}</div>
                </div>
              </div>

              {/* QR Code Container */}
              <div className="bg-white rounded-2xl p-4 flex flex-col items-center justify-center text-neutral-900 shadow-inner">
                <QRCodeSVG value={member.id} size={150} />
                <p className="text-[10px] font-mono font-bold text-neutral-600 mt-2">
                  Scan at Entrance Turnstile / Reception
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between text-[9px] text-neutral-500">
                <span>{settings.phone}</span>
                <span>Active Member Pass</span>
              </div>
            </div>

            <button
              onClick={() => window.print()}
              className="mt-4 flex items-center space-x-2 py-2 px-4 rounded-xl text-xs font-bold border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              <Printer className="w-4 h-4 text-rose-500" />
              <span>Print Pass / Save as PDF</span>
            </button>
          </div>

          {/* Membership Details & Status */}
          <div className="space-y-4">
            <div className="p-5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-sm space-y-3 text-xs">
              <h4 className="font-extrabold text-sm text-neutral-900 dark:text-white flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-rose-500" />
                Membership Plan Status
              </h4>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="p-3 rounded-2xl bg-neutral-50 dark:bg-neutral-800">
                  <div className="text-[10px] uppercase font-bold text-neutral-400">Tier</div>
                  <div className="font-extrabold text-neutral-900 dark:text-white text-sm mt-0.5">{member.planName}</div>
                </div>

                <div className="p-3 rounded-2xl bg-neutral-50 dark:bg-neutral-800">
                  <div className="text-[10px] uppercase font-bold text-neutral-400">Validity Remaining</div>
                  <div className={`font-extrabold text-sm mt-0.5 ${isExpired ? 'text-rose-500' : 'text-emerald-500'}`}>
                    {isExpired ? 'Expired' : `${daysLeft} Days Left`}
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-neutral-50 dark:bg-neutral-800">
                  <div className="text-[10px] uppercase font-bold text-neutral-400">Body Composition</div>
                  <div className="font-extrabold text-neutral-900 dark:text-white text-sm mt-0.5">
                    BMI {member.bmi} ({member.bmiCategory})
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-neutral-50 dark:bg-neutral-800">
                  <div className="text-[10px] uppercase font-bold text-neutral-400">Account Dues</div>
                  <div className={`font-extrabold text-sm mt-0.5 ${member.balanceDue > 0 ? 'text-rose-500' : 'text-emerald-500'}`}>
                    {member.balanceDue > 0 ? formatCurrency(member.balanceDue, settings.currencySymbol) : 'Cleared'}
                  </div>
                </div>
              </div>

              {isExpiringSoon && (
                <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-2xl text-amber-700 dark:text-amber-400 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                  <span>Your membership pass is expiring in {daysLeft} days. Click below to renew!</span>
                </div>
              )}

              <button
                onClick={() => setIsRenewModalOpen(true)}
                className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md shadow-rose-600/30 transition-all hover:scale-[1.02]"
              >
                Renew Membership Now
              </button>
            </div>
          </div>

        </div>
      )}

      {/* TAB CONTENT: WORKOUT PLAN */}
      {activeTab === 'workout' && (
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm space-y-4 animate-fade-in">
          {assignedWorkout ? (
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-800 mb-4">
                <div>
                  <h3 className="font-black text-lg text-neutral-900 dark:text-white">
                    {assignedWorkout.title}
                  </h3>
                  <p className="text-xs text-neutral-500">Goal: {assignedWorkout.goal}</p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-500/10 text-rose-500">
                  {assignedWorkout.difficulty}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {assignedWorkout.days.map((d, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 space-y-2">
                    <div className="font-bold text-xs text-rose-500">{d.dayName}</div>
                    <ul className="space-y-1.5 text-xs">
                      {d.exercises.map((ex, exIdx) => (
                        <li key={exIdx} className="flex justify-between items-center text-neutral-700 dark:text-neutral-300">
                          <span>• {ex.name}</span>
                          <span className="font-mono text-[11px] font-bold bg-white dark:bg-neutral-800 px-2 py-0.5 rounded">
                            {ex.sets} × {ex.reps}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-center py-8 text-neutral-400">No workout assigned yet.</p>
          )}
        </div>
      )}

      {/* TAB CONTENT: DIET & NUTRITION */}
      {activeTab === 'diet' && (
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm space-y-4 animate-fade-in">
          {assignedDiet ? (
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-800 mb-4">
                <div>
                  <h3 className="font-black text-lg text-neutral-900 dark:text-white">
                    {assignedDiet.title}
                  </h3>
                  <p className="text-xs text-neutral-500">Daily Calorie Target: {assignedDiet.dailyCalories} kcal</p>
                </div>
                <span className="text-xs font-bold text-emerald-500">
                  Water: {assignedDiet.waterLiters}L/day
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {assignedDiet.meals.map((meal, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 space-y-1 text-xs">
                    <div className="flex justify-between font-bold text-neutral-900 dark:text-white">
                      <span>{meal.mealName}</span>
                      <span className="font-mono text-neutral-400">{meal.time}</span>
                    </div>
                    <ul className="space-y-1 my-2">
                      {meal.items.map((it, iIdx) => (
                        <li key={iIdx} className="text-neutral-600 dark:text-neutral-400">• {it}</li>
                      ))}
                    </ul>
                    <div className="text-[10px] text-neutral-400 font-mono">
                      {meal.calories} kcal • P: {meal.proteinGrams}g, C: {meal.carbsGrams}g, F: {meal.fatsGrams}g
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-center py-8 text-neutral-400">No diet plan assigned yet.</p>
          )}
        </div>
      )}

      {/* TAB CONTENT: CLASSES */}
      {activeTab === 'classes' && (
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm space-y-4 animate-fade-in">
          <h3 className="font-extrabold text-base text-neutral-900 dark:text-white">
            Available Group Fitness Classes
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {classes.map(c => {
              const isBooked = c.bookedMemberIds.includes(member.id);
              return (
                <div key={c.id} className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-neutral-900 dark:text-white text-sm">{c.name}</div>
                    <div className="text-neutral-500">{c.dayOfWeek} at {c.time} • {c.trainerName}</div>
                  </div>
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                    isBooked ? 'bg-emerald-500/20 text-emerald-500' : 'bg-neutral-200 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300'
                  }`}>
                    {isBooked ? '✓ Booked' : 'Available'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB CONTENT: HISTORY */}
      {activeTab === 'history' && (
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm space-y-3 animate-fade-in text-xs">
          <h3 className="font-extrabold text-base text-neutral-900 dark:text-white mb-2">
            My Turnstile Check-In History
          </h3>
          {memberAttendance.length === 0 ? (
            <p className="text-neutral-400 py-6 text-center">No check-ins recorded yet.</p>
          ) : (
            <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
              {memberAttendance.map(att => (
                <div key={att.id} className="py-2.5 flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-neutral-900 dark:text-white">
                      {formatDate(att.date)} at {att.time}
                    </div>
                    <div className="text-[10px] text-neutral-400">Method: {att.method}</div>
                  </div>
                  <span className="text-emerald-500 font-bold">✓ Logged</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Renew Modal */}
      {isRenewModalOpen && (
        <PlanUpgradeModal
          member={member}
          onClose={() => setIsRenewModalOpen(false)}
          onSuccess={() => setIsRenewModalOpen(false)}
        />
      )}

    </div>
  );
};
