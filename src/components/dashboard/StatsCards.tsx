import React from 'react';
import { useGym } from '../../context/GymContext';
import {
  Users,
  AlertTriangle,
  QrCode,
  TrendingUp,
  UserPlus
} from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

interface StatsCardsProps {
  onQuickNewMember: () => void;
  onQuickRecordPayment: () => void;
  onQuickScanner: () => void;
  onQuickNewExpense: () => void;
}

export const StatsCards: React.FC<StatsCardsProps> = ({
  onQuickNewMember,
  onQuickScanner
}) => {
  const { members, attendance, payments, settings, setActiveTab } = useGym();

  const activeMembers = members.filter(m => m.status === 'Active').length;
  const expiredMembers = members.filter(m => m.status === 'Expired').length;
  const frozenMembers = members.filter(m => m.status === 'Frozen').length;

  const todayStr = new Date().toISOString().split('T')[0];
  const todayAttendance = attendance.filter(a => a.date === todayStr).length;

  // Today's revenue & month revenue
  const todayRevenue = payments
    .filter(p => p.date === todayStr)
    .reduce((sum, p) => sum + p.amountPaid, 0);

  const currentMonth = todayStr.substring(0, 7);
  const monthRevenue = payments
    .filter(p => p.date.startsWith(currentMonth))
    .reduce((sum, p) => sum + p.amountPaid, 0);

  const totalDues = members.reduce((sum, m) => sum + m.balanceDue, 0);

  return (
    <div className="space-y-4">
      
      {/* Clean Dashboard Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-1">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Dashboard Overview
          </h1>
          <p className="text-xs text-neutral-500">
            Real-time gym performance, active passes, and revenue analytics
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={onQuickScanner}
            className="flex items-center space-x-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors shadow-xs"
          >
            <QrCode className="w-3.5 h-3.5 text-rose-500" />
            <span>Fast Check-In</span>
          </button>

          <button
            onClick={onQuickNewMember}
            className="flex items-center space-x-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-rose-600 hover:bg-rose-500 text-white shadow-sm shadow-rose-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>+ Add Member</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Active Members */}
        <div
          onClick={() => setActiveTab('members')}
          className="bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800 rounded-2xl p-5 shadow-xs hover:border-rose-500/40 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
              Active Members
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline justify-between">
            <div className="text-3xl font-extrabold text-neutral-900 dark:text-white">
              {activeMembers}
            </div>
            <div className="text-xs text-neutral-400">
              {members.length} total
            </div>
          </div>
          <div className="mt-2 text-xs flex items-center gap-2 text-neutral-500">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>{frozenMembers} Frozen</span>
            <span className="inline-block w-2 h-2 rounded-full bg-rose-500 ml-1"></span>
            <span>{expiredMembers} Expired</span>
          </div>
        </div>

        {/* Today's Check-ins */}
        <div
          onClick={() => setActiveTab('attendance')}
          className="bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800 rounded-2xl p-5 shadow-xs hover:border-amber-500/40 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
              Today's Check-ins
            </span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center group-hover:scale-105 transition-transform">
              <QrCode className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline justify-between">
            <div className="text-3xl font-extrabold text-neutral-900 dark:text-white">
              {todayAttendance}
            </div>
            <span className="text-xs text-emerald-500 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-full">
              Live Feed
            </span>
          </div>
          <div className="mt-2 text-xs text-neutral-500">
            Turnstile & front desk logs
          </div>
        </div>

        {/* Monthly Revenue */}
        <div
          onClick={() => setActiveTab('payments')}
          className="bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800 rounded-2xl p-5 shadow-xs hover:border-blue-500/40 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
              Month Revenue
            </span>
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center group-hover:scale-105 transition-transform">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline justify-between">
            <div className="text-3xl font-extrabold text-neutral-900 dark:text-white">
              {formatCurrency(monthRevenue, settings.currencySymbol)}
            </div>
            <div className="text-xs text-neutral-400">
              Today: {formatCurrency(todayRevenue, settings.currencySymbol)}
            </div>
          </div>
          <div className="mt-2 text-xs text-neutral-500">
            {payments.length} invoices cleared
          </div>
        </div>

        {/* Pending Balance / Dues */}
        <div
          onClick={() => setActiveTab('payments')}
          className="bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800 rounded-2xl p-5 shadow-xs hover:border-rose-500/40 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
              Pending Dues
            </span>
            <div className="w-9 h-9 rounded-xl bg-rose-500/10 text-rose-500 flex items-center justify-center group-hover:scale-105 transition-transform">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline justify-between">
            <div className="text-3xl font-extrabold text-rose-600 dark:text-rose-400">
              {formatCurrency(totalDues, settings.currencySymbol)}
            </div>
            <span className="text-[11px] text-rose-500 font-semibold bg-rose-500/10 px-2 py-0.5 rounded-full">
              Follow-up
            </span>
          </div>
          <div className="mt-2 text-xs text-neutral-500">
            Click to send WhatsApp reminders
          </div>
        </div>

      </div>

    </div>
  );
};
