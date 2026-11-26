import React, { useState } from 'react';
import { useGym } from '../../context/GymContext';
import { PaymentRecord } from '../../types';
import {
  Receipt,
  Search,
  Download,
  Filter,
  DollarSign,
  Printer,
  CheckCircle2,
  Clock,
  Plus
} from 'lucide-react';
import { formatDate, exportToCSV, formatCurrency } from '../../utils/formatters';

interface PaymentsListProps {
  onOpenRecordPayment: () => void;
  onViewReceipt: (payment: PaymentRecord) => void;
}

export const PaymentsList: React.FC<PaymentsListProps> = ({ onOpenRecordPayment, onViewReceipt }) => {
  const { payments, settings } = useGym();

  const [searchTerm, setSearchTerm] = useState('');
  const [methodFilter, setMethodFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = payments.filter(p => {
    const matchesSearch =
      p.memberName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.memberId.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesMethod = methodFilter === 'All' || p.paymentMethod === methodFilter;
    const matchesStatus = statusFilter === 'All' || p.paymentStatus === statusFilter;

    return matchesSearch && matchesMethod && matchesStatus;
  });

  const totalCollected = payments.reduce((sum, p) => sum + p.amountPaid, 0);
  const totalDuesOutstanding = payments.reduce((sum, p) => sum + p.balanceDue, 0);

  const handleExportCSV = () => {
    const rows = filtered.map(p => ({
      'Invoice ID': p.id,
      'Member ID': p.memberId,
      'Member Name': p.memberName,
      'Date': p.date,
      'Plan': p.planName,
      'Subtotal': p.amount,
      'Discount': p.discountApplied,
      'Amount Paid': p.amountPaid,
      'Balance Due': p.balanceDue,
      'Payment Method': p.paymentMethod,
      'Status': p.paymentStatus,
      'Cashier': p.collectedBy
    }));
    exportToCSV(`gym_invoices_ledger_${new Date().toISOString().split('T')[0]}`, rows);
  };

  return (
    <div className="space-y-4">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-4 rounded-2xl shadow-sm">
        <div>
          <h2 className="font-extrabold text-lg text-neutral-900 dark:text-white flex items-center gap-2">
            Billing, Invoices & Payments Ledger
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 font-mono">
              {filtered.length} Invoices
            </span>
          </h2>
          <p className="text-xs text-neutral-500">
            Track member subscription dues, print legal receipts, and audit collections
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleExportCSV}
            className="flex items-center space-x-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={onOpenRecordPayment}
            className="flex items-center space-x-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/30 transition-all hover:scale-105 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Record Payment / POS</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm">
          <div className="text-xs font-bold text-neutral-400 uppercase">Gross Collections</div>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
            {formatCurrency(totalCollected, settings.currencySymbol)}
          </div>
          <div className="text-[10px] text-neutral-500 mt-0.5">Across all branches & channels</div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm">
          <div className="text-xs font-bold text-neutral-400 uppercase">Pending Invoiced Dues</div>
          <div className="text-2xl font-black text-rose-600 dark:text-rose-400 mt-1">
            {formatCurrency(totalDuesOutstanding, settings.currencySymbol)}
          </div>
          <div className="text-[10px] text-neutral-500 mt-0.5">Awaiting partial payment completion</div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm">
          <div className="text-xs font-bold text-neutral-400 uppercase">Total Invoices Issued</div>
          <div className="text-2xl font-black text-neutral-900 dark:text-white mt-1">
            {payments.length}
          </div>
          <div className="text-[10px] text-neutral-500 mt-0.5">With individual printable receipts</div>
        </div>
      </div>

      {/* Search and filters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-3 rounded-2xl shadow-sm text-xs">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-neutral-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search invoice #, member name, ID..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-1 focus:ring-rose-500"
          />
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-neutral-500 font-semibold whitespace-nowrap">Channel:</span>
          <select
            value={methodFilter}
            onChange={e => setMethodFilter(e.target.value)}
            aria-label="Filter by payment channel"
            className="w-full py-2 px-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none cursor-pointer"
          >
            <option value="All">All Channels</option>
            <option value="Cash">Cash</option>
            <option value="Credit/Debit Card">Credit/Debit Card</option>
            <option value="Bank Transfer">Bank Transfer</option>
            <option value="EasyPaisa/JazzCash">EasyPaisa / JazzCash</option>
          </select>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-neutral-500 font-semibold whitespace-nowrap">Status:</span>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            aria-label="Filter by payment status"
            className="w-full py-2 px-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none cursor-pointer"
          >
            <option value="All">All Statuses</option>
            <option value="Paid">Fully Paid</option>
            <option value="Partial">Partial Dues</option>
            <option value="Unpaid">Unpaid</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl overflow-hidden shadow-sm">
        {filtered.length === 0 ? (
          <div className="text-center py-12 text-neutral-400">
            <Receipt className="w-10 h-10 text-neutral-300 dark:text-neutral-700 mx-auto mb-2" />
            <p className="font-semibold text-neutral-700 dark:text-neutral-300">No payment invoices found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-neutral-50 dark:bg-neutral-850 border-b border-neutral-200 dark:border-neutral-800 text-neutral-400 uppercase font-bold text-[10px] tracking-wider">
                <tr>
                  <th className="py-3 px-4">Invoice #</th>
                  <th className="py-3 px-4">Member</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Channel</th>
                  <th className="py-3 px-4">Paid</th>
                  <th className="py-3 px-4">Balance</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
                {filtered.map(p => (
                  <tr key={p.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-800/40 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-neutral-900 dark:text-white">
                      {p.id}
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-bold text-neutral-900 dark:text-white">
                        {p.memberName}
                      </div>
                      <div className="text-[10px] text-neutral-500 font-mono">
                        {p.memberId} • {p.planName}
                      </div>
                    </td>

                    <td className="py-3 px-4 font-mono text-neutral-600 dark:text-neutral-400">
                      {formatDate(p.date)}
                    </td>

                    <td className="py-3 px-4 font-medium text-neutral-700 dark:text-neutral-300">
                      {p.paymentMethod}
                    </td>

                    <td className="py-3 px-4 font-mono font-bold text-emerald-600 dark:text-emerald-400">
                      {formatCurrency(p.amountPaid, settings.currencySymbol)}
                    </td>

                    <td className="py-3 px-4 font-mono">
                      {p.balanceDue > 0 ? (
                        <span className="font-bold text-rose-500">
                          {formatCurrency(p.balanceDue, settings.currencySymbol)}
                        </span>
                      ) : (
                        <span className="text-neutral-400 font-normal">$0</span>
                      )}
                    </td>

                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          p.paymentStatus === 'Paid'
                            ? 'bg-emerald-500/10 text-emerald-500'
                            : 'bg-amber-500/10 text-amber-500'
                        }`}
                      >
                        {p.paymentStatus}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => onViewReceipt(p)}
                        className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 transition-colors"
                      >
                        <Printer className="w-3.5 h-3.5 text-rose-500" />
                        <span>Print</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};
