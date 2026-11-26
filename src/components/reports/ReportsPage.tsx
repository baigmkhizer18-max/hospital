import React, { useState } from 'react';
import { useGym } from '../../context/GymContext';
import {
  TrendingUp,
  Download,
  Printer,
  Calendar,
  AlertCircle,
  Users,
  CheckCircle2,
  DollarSign,
  MessageCircle
} from 'lucide-react';
import { formatCurrency, formatDate, exportToCSV, generateWhatsAppReminder } from '../../utils/formatters';

export const ReportsPage: React.FC = () => {
  const { payments, expenses, members, settings } = useGym();
  const [reportType, setReportType] = useState<'financial' | 'dues' | 'retention'>('financial');

  const totalRevenue = payments.reduce((sum, p) => sum + p.amountPaid, 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const netIncome = totalRevenue - totalExpenses;

  const duesMembers = members.filter(m => m.balanceDue > 0);
  const totalDues = duesMembers.reduce((sum, m) => sum + m.balanceDue, 0);

  const activeCount = members.filter(m => m.status === 'Active').length;
  const expiredCount = members.filter(m => m.status === 'Expired').length;
  const retentionRate = members.length > 0 ? Math.round((activeCount / members.length) * 100) : 100;

  const handlePrint = () => {
    window.print();
  };

  const handleExportReportCSV = () => {
    if (reportType === 'dues') {
      const rows = duesMembers.map(m => ({
        'Member ID': m.id,
        'Member Name': m.fullName,
        'Phone': m.phone,
        'Plan': m.planName,
        'Total Billed': m.totalBilled,
        'Total Paid': m.totalPaid,
        'Balance Due': m.balanceDue,
        'Expiry Date': m.expiryDate
      }));
      exportToCSV(`gym_unpaid_dues_report_${new Date().toISOString().split('T')[0]}`, rows);
    } else {
      const rows = payments.map(p => ({
        'Invoice ID': p.id,
        'Date': p.date,
        'Member': p.memberName,
        'Plan': p.planName,
        'Gross Amount': p.amount,
        'Paid': p.amountPaid,
        'Balance Due': p.balanceDue,
        'Method': p.paymentMethod
      }));
      exportToCSV(`gym_financial_ledger_report_${new Date().toISOString().split('T')[0]}`, rows);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-4 rounded-2xl shadow-sm no-print">
        <div>
          <h2 className="font-extrabold text-lg text-neutral-900 dark:text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-rose-500" />
            Executive Reports & Business Intelligence
          </h2>
          <p className="text-xs text-neutral-500">
            Financial auditing, cash collections, membership retention, and unpaid dues recovery
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleExportReportCSV}
            className="flex items-center space-x-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center space-x-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 hover:opacity-90 transition-opacity"
          >
            <Printer className="w-4 h-4" />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {/* Report Selector Pills */}
      <div className="flex items-center space-x-2 no-print text-xs">
        <button
          onClick={() => setReportType('financial')}
          className={`px-4 py-2 rounded-xl font-bold transition-all ${
            reportType === 'financial'
              ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
              : 'bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-800'
          }`}
        >
          1. Financial P&L & Cashflow
        </button>

        <button
          onClick={() => setReportType('dues')}
          className={`px-4 py-2 rounded-xl font-bold transition-all ${
            reportType === 'dues'
              ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
              : 'bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-800'
          }`}
        >
          2. Unpaid Dues Recovery ({duesMembers.length})
        </button>

        <button
          onClick={() => setReportType('retention')}
          className={`px-4 py-2 rounded-xl font-bold transition-all ${
            reportType === 'retention'
              ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
              : 'bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-800'
          }`}
        >
          3. Retention & Churn Rate ({retentionRate}%)
        </button>
      </div>

      {/* REPORT 1: FINANCIAL */}
      {reportType === 'financial' && (
        <div className="space-y-4 animate-fade-in">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-sm">
              <span className="text-xs font-bold text-neutral-400 uppercase">Gross Subscription Inflow</span>
              <div className="text-2xl font-black text-neutral-900 dark:text-white mt-1">
                {formatCurrency(totalRevenue, settings.currencySymbol)}
              </div>
              <div className="text-[10px] text-neutral-500 mt-1">{payments.length} verified invoices</div>
            </div>

            <div className="p-5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-sm">
              <span className="text-xs font-bold text-neutral-400 uppercase">Operating Expenses</span>
              <div className="text-2xl font-black text-amber-500 mt-1">
                {formatCurrency(totalExpenses, settings.currencySymbol)}
              </div>
              <div className="text-[10px] text-neutral-500 mt-1">{expenses.length} expense vouchers</div>
            </div>

            <div className={`p-5 rounded-3xl border shadow-sm ${
              netIncome >= 0 ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-rose-500/10 border-rose-500/30'
            }`}>
              <span className="text-xs font-bold text-neutral-500 uppercase">Net Operating Profit</span>
              <div className={`text-2xl font-black mt-1 ${netIncome >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                {formatCurrency(netIncome, settings.currencySymbol)}
              </div>
              <div className="text-[10px] text-neutral-500 mt-1">After facility lease, power & payroll</div>
            </div>
          </div>

          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-5 shadow-sm">
            <h3 className="font-extrabold text-sm text-neutral-900 dark:text-white mb-3">
              Audited Collections Breakdown
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-neutral-200 dark:border-neutral-800 text-neutral-400 uppercase text-[10px]">
                    <th className="pb-2">Invoice #</th>
                    <th className="pb-2">Date</th>
                    <th className="pb-2">Member</th>
                    <th className="pb-2">Plan</th>
                    <th className="pb-2">Paid</th>
                    <th className="pb-2">Method</th>
                    <th className="pb-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
                  {payments.slice(0, 10).map(p => (
                    <tr key={p.id}>
                      <td className="py-2.5 font-mono font-bold text-neutral-900 dark:text-white">{p.id}</td>
                      <td className="py-2.5 text-neutral-500 font-mono">{formatDate(p.date)}</td>
                      <td className="py-2.5 font-bold text-neutral-900 dark:text-white">{p.memberName}</td>
                      <td className="py-2.5 text-neutral-600 dark:text-neutral-400">{p.planName}</td>
                      <td className="py-2.5 font-bold font-mono text-emerald-500">{settings.currencySymbol}{p.amountPaid}</td>
                      <td className="py-2.5 text-neutral-600 dark:text-neutral-300">{p.paymentMethod}</td>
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
          </div>
        </div>
      )}

      {/* REPORT 2: UNPAID DUES */}
      {reportType === 'dues' && (
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-5 shadow-sm space-y-4 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-base text-neutral-900 dark:text-white">
                Unpaid Subscription Dues & Receivables
              </h3>
              <p className="text-xs text-neutral-500">
                Outstanding balance totaling {formatCurrency(totalDues, settings.currencySymbol)} across {duesMembers.length} members
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs text-rose-500 font-bold bg-rose-500/10 px-3 py-1 rounded-full">
                Total Due: {formatCurrency(totalDues, settings.currencySymbol)}
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-800 text-neutral-400 uppercase text-[10px]">
                  <th className="pb-2">Member</th>
                  <th className="pb-2">Phone</th>
                  <th className="pb-2">Plan</th>
                  <th className="pb-2">Total Billed</th>
                  <th className="pb-2">Total Paid</th>
                  <th className="pb-2">Balance Due</th>
                  <th className="pb-2 text-right">Recovery Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
                {duesMembers.map(m => {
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
                    <tr key={m.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-800/40">
                      <td className="py-3">
                        <div className="font-bold text-neutral-900 dark:text-white">{m.fullName}</div>
                        <div className="text-[10px] text-neutral-400 font-mono">{m.id}</div>
                      </td>
                      <td className="py-3 font-mono">{m.phone}</td>
                      <td className="py-3 text-neutral-600 dark:text-neutral-400">{m.planName}</td>
                      <td className="py-3 font-mono">{settings.currencySymbol}{m.totalBilled}</td>
                      <td className="py-3 font-mono text-emerald-500">{settings.currencySymbol}{m.totalPaid}</td>
                      <td className="py-3 font-mono font-extrabold text-rose-600 dark:text-rose-400">
                        {settings.currencySymbol}{m.balanceDue}
                      </td>
                      <td className="py-3 text-right">
                        <a
                          href={waLink}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WhatsApp Reminder</span>
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* REPORT 3: RETENTION & CHURN */}
      {reportType === 'retention' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in">
          <div className="p-6 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-center">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto mb-2">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black text-emerald-500">{retentionRate}%</div>
            <div className="font-bold text-xs text-neutral-800 dark:text-neutral-200 mt-1">Active Retention Rate</div>
            <p className="text-[11px] text-neutral-400 mt-1">Healthy gym benchmark is above 75%</p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-center">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-500 flex items-center justify-center mx-auto mb-2">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black text-rose-500">{100 - retentionRate}%</div>
            <div className="font-bold text-xs text-neutral-800 dark:text-neutral-200 mt-1">Churn & Expired Rate</div>
            <p className="text-[11px] text-neutral-400 mt-1">{expiredCount} members have not renewed yet</p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-center">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center mx-auto mb-2">
              <Users className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black text-neutral-900 dark:text-white">{members.length}</div>
            <div className="font-bold text-xs text-neutral-800 dark:text-neutral-200 mt-1">Total Lifetime Joins</div>
            <p className="text-[11px] text-neutral-400 mt-1">{activeCount} currently active</p>
          </div>
        </div>
      )}

    </div>
  );
};
