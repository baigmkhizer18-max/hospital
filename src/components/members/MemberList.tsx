import React, { useState } from 'react';
import { useGym } from '../../context/GymContext';
import { Member } from '../../types';
import {
  Search,
  Filter,
  UserPlus,
  Download,
  Upload,
  QrCode,
  MessageCircle,
  MoreVertical,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Eye,
  RefreshCw,
  Edit,
  DollarSign
} from 'lucide-react';
import { formatDate, getDaysUntilExpiry, generateWhatsAppReminder, exportToCSV, formatCurrency } from '../../utils/formatters';

interface MemberListProps {
  onAddMember: () => void;
  onSelectMember: (member: Member) => void;
  onShowIdCard: (member: Member) => void;
  onRecordPayment: (member: Member) => void;
  onRenewMember: (member: Member) => void;
  onEditMember: (member: Member) => void;
}

export const MemberList: React.FC<MemberListProps> = ({
  onAddMember,
  onSelectMember,
  onShowIdCard,
  onRecordPayment,
  onRenewMember,
  onEditMember
}) => {
  const { members, plans, branches, settings, importMembers } = useGym();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [planFilter, setPlanFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'name' | 'expiry' | 'balance' | 'join'>('expiry');

  // Filter members
  const filtered = members.filter(m => {
    const matchesSearch =
      m.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.phone.includes(searchTerm) ||
      m.cnic.includes(searchTerm);

    const matchesStatus = statusFilter === 'All' || m.status === statusFilter;
    const matchesPlan = planFilter === 'All' || m.planId === planFilter;

    return matchesSearch && matchesStatus && matchesPlan;
  }).sort((a, b) => {
    if (sortBy === 'name') return a.fullName.localeCompare(b.fullName);
    if (sortBy === 'expiry') return new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime();
    if (sortBy === 'balance') return b.balanceDue - a.balanceDue;
    return new Date(b.joinDate).getTime() - new Date(a.joinDate).getTime();
  });

  // Export to CSV
  const handleExportCSV = () => {
    const rows = filtered.map(m => ({
      'Member ID': m.id,
      'Full Name': m.fullName,
      'Phone': m.phone,
      'Email': m.email,
      'CNIC/ID': m.cnic,
      'Gender': m.gender,
      'Plan': m.planName,
      'Status': m.status,
      'Join Date': m.joinDate,
      'Expiry Date': m.expiryDate,
      'Total Billed': m.totalBilled,
      'Total Paid': m.totalPaid,
      'Balance Due': m.balanceDue,
      'Emergency Contact': `${m.emergencyContactName} (${m.emergencyContactPhone})`
    }));
    exportToCSV(`gym_members_export_${new Date().toISOString().split('T')[0]}`, rows);
  };

  // Import from CSV
  const handleImportCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = event => {
      const text = event.target?.result as string;
      if (!text) return;

      const lines = text.split('\n').filter(l => l.trim().length > 0);
      if (lines.length < 2) return;

      const newMembersList: Member[] = [];
      for (let i = 1; i < lines.length; i++) {
        const parts = lines[i].split(',');
        if (parts.length >= 3) {
          const name = parts[1]?.replace(/"/g, '').trim() || `Member ${i}`;
          const phone = parts[2]?.replace(/"/g, '').trim() || '+1 555-000-0000';
          const planName = parts[6]?.replace(/"/g, '').trim() || 'Standard Monthly';
          const defaultPlan = plans[0];

          newMembersList.push({
            id: `GYM-${Math.floor(2000 + Math.random() * 8000)}`,
            fullName: name,
            avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=faces',
            phone,
            email: `${name.toLowerCase().replace(/\s+/g, '.')}@example.com`,
            cnic: '42101-0000000-0',
            gender: 'Male',
            dob: '1995-01-01',
            address: 'Imported address',
            emergencyContactName: 'Family',
            emergencyContactPhone: phone,
            planId: defaultPlan.id,
            planName,
            startDate: new Date().toISOString().split('T')[0],
            expiryDate: new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString().split('T')[0],
            status: 'Active',
            branchId: branches[0]?.id || 'branch-1',
            joinDate: new Date().toISOString().split('T')[0],
            heightCm: 175,
            weightKg: 75,
            bmi: 24.5,
            bmiCategory: 'Normal Weight',
            fitnessGoals: ['General Fitness'],
            totalBilled: defaultPlan.monthlyFee,
            totalPaid: defaultPlan.monthlyFee,
            balanceDue: 0
          });
        }
      }

      if (newMembersList.length > 0) {
        importMembers(newMembersList);
        alert(`Successfully imported ${newMembersList.length} members from CSV!`);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-4">
      
      {/* Top action toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-4 rounded-2xl shadow-sm">
        <div>
          <h2 className="font-extrabold text-lg text-neutral-900 dark:text-white flex items-center gap-2">
            Member Directory & Management
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 font-mono">
              {filtered.length} of {members.length}
            </span>
          </h2>
          <p className="text-xs text-neutral-500">
            Manage profiles, health notes, membership tiers, and instant WhatsApp reminders
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Export CSV */}
          <button
            onClick={handleExportCSV}
            className="flex items-center space-x-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 transition-colors"
            title="Download CSV spreadsheet"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>

          {/* Import CSV */}
          <label className="flex items-center space-x-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 transition-colors cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            <span>Import CSV</span>
            <input type="file" accept=".csv" onChange={handleImportCSV} className="hidden" />
          </label>

          {/* Add Member Button */}
          <button
            onClick={onAddMember}
            className="flex items-center space-x-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-rose-600 hover:bg-rose-500 text-white shadow-md shadow-rose-600/30 transition-all hover:scale-105 active:scale-95"
          >
            <UserPlus className="w-4 h-4" />
            <span>+ Add Member</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-3 rounded-2xl shadow-sm text-xs">
        
        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-neutral-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search name, phone, ID, CNIC..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-1 focus:ring-rose-500"
          />
        </div>

        {/* Status Filter */}
        <div className="flex items-center space-x-2">
          <span className="text-neutral-500 font-semibold whitespace-nowrap">Status:</span>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            aria-label="Filter by membership status"
            className="w-full py-2 px-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none cursor-pointer"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Expired">Expired</option>
            <option value="Frozen">Frozen</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>

        {/* Plan Filter */}
        <div className="flex items-center space-x-2">
          <span className="text-neutral-500 font-semibold whitespace-nowrap">Plan:</span>
          <select
            value={planFilter}
            onChange={e => setPlanFilter(e.target.value)}
            aria-label="Filter by plan"
            className="w-full py-2 px-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none cursor-pointer"
          >
            <option value="All">All Plans</option>
            {plans.map(p => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        {/* Sort By */}
        <div className="flex items-center space-x-2">
          <span className="text-neutral-500 font-semibold whitespace-nowrap">Sort:</span>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as 'name' | 'expiry' | 'balance' | 'join')}
            aria-label="Sort members"
            className="w-full py-2 px-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none cursor-pointer"
          >
            <option value="expiry">Expiry (Soonest first)</option>
            <option value="balance">Highest Dues Outstanding</option>
            <option value="name">Full Name (A-Z)</option>
            <option value="join">Join Date (Newest first)</option>
          </select>
        </div>

      </div>

      {/* Members Table */}
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl overflow-hidden shadow-sm">
        {filtered.length === 0 ? (
          <div className="text-center py-12 text-neutral-400">
            <UserPlus className="w-12 h-12 text-neutral-300 dark:text-neutral-600 mx-auto mb-2" />
            <p className="font-semibold text-neutral-700 dark:text-neutral-300">No members matched your search criteria.</p>
            <p className="text-xs text-neutral-500 mt-1">Try clearing filters or register a new member.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-neutral-50 dark:bg-neutral-850 border-b border-neutral-200 dark:border-neutral-800 text-neutral-400 uppercase font-bold text-[10px] tracking-wider">
                <tr>
                  <th className="py-3 px-4">Member Profile</th>
                  <th className="py-3 px-4">Membership Plan</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Expiry Countdown</th>
                  <th className="py-3 px-4">Balance Due</th>
                  <th className="py-3 px-4 text-right">Quick Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
                {filtered.map(member => {
                  const daysLeft = getDaysUntilExpiry(member.expiryDate);
                  const isExpiringSoon = daysLeft >= 0 && daysLeft <= 7;
                  const isExpired = daysLeft < 0;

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
                    <tr
                      key={member.id}
                      className="hover:bg-neutral-50 dark:hover:bg-neutral-800/40 transition-colors"
                    >
                      {/* Member Profile */}
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-3">
                          <img
                            src={member.avatarUrl}
                            alt={member.fullName}
                            className="w-10 h-10 rounded-xl object-cover border border-neutral-200 dark:border-neutral-700 shadow-sm flex-shrink-0"
                          />
                          <div>
                            <button
                              onClick={() => onSelectMember(member)}
                              className="font-bold text-neutral-900 dark:text-white hover:text-rose-500 transition-colors text-left"
                            >
                              {member.fullName}
                            </button>
                            <div className="text-[11px] text-neutral-500 flex items-center gap-1.5 mt-0.5">
                              <span className="font-mono text-neutral-400">{member.id}</span>
                              <span>•</span>
                              <span>{member.phone}</span>
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Plan */}
                      <td className="py-3 px-4">
                        <div className="font-semibold text-neutral-800 dark:text-neutral-200">
                          {member.planName}
                        </div>
                        <div className="text-[10px] text-neutral-400">
                          Joined: {formatDate(member.joinDate)}
                        </div>
                      </td>

                      {/* Status */}
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                            member.status === 'Active'
                              ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                              : member.status === 'Frozen'
                              ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                              : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20'
                          }`}
                        >
                          {member.status}
                        </span>
                      </td>

                      {/* Expiry */}
                      <td className="py-3 px-4">
                        <div className="font-mono font-medium text-neutral-700 dark:text-neutral-300">
                          {formatDate(member.expiryDate)}
                        </div>
                        <div className="mt-0.5">
                          {isExpired ? (
                            <span className="text-[10px] font-bold text-rose-500 flex items-center gap-1">
                              <AlertTriangle className="w-3 h-3" />
                              Expired {Math.abs(daysLeft)}d ago
                            </span>
                          ) : isExpiringSoon ? (
                            <span className="text-[10px] font-bold text-amber-500 flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {daysLeft === 0 ? 'Expires Today!' : `${daysLeft} days remaining`}
                            </span>
                          ) : (
                            <span className="text-[10px] text-neutral-400">
                              {daysLeft} days remaining
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Balance Due */}
                      <td className="py-3 px-4">
                        {member.balanceDue > 0 ? (
                          <div>
                            <div className="font-extrabold text-rose-600 dark:text-rose-400">
                              {formatCurrency(member.balanceDue, settings.currencySymbol)}
                            </div>
                            <div className="text-[9px] text-neutral-400">
                              Paid: {formatCurrency(member.totalPaid, settings.currencySymbol)}
                            </div>
                          </div>
                        ) : (
                          <span className="text-emerald-500 font-bold flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Cleared
                          </span>
                        )}
                      </td>

                      {/* Quick Action Icons */}
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end space-x-1.5">
                          {/* Digital Pass / QR Modal */}
                          <button
                            onClick={() => onShowIdCard(member)}
                            className="p-1.5 rounded-lg text-neutral-500 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                            title="View Digital QR Pass"
                          >
                            <QrCode className="w-4 h-4 text-rose-500" />
                          </button>

                          {/* WhatsApp Reminder */}
                          <a
                            href={waLink}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1.5 rounded-lg text-neutral-500 hover:text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors"
                            title="Send WhatsApp Reminder"
                          >
                            <MessageCircle className="w-4 h-4 text-emerald-500" />
                          </a>

                          {/* Record Payment */}
                          <button
                            onClick={() => onRecordPayment(member)}
                            className="p-1.5 rounded-lg text-neutral-500 hover:text-emerald-600 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                            title="Record Payment / Collect Dues"
                          >
                            <DollarSign className="w-4 h-4 text-emerald-500" />
                          </button>

                          {/* Instant Renew */}
                          <button
                            onClick={() => onRenewMember(member)}
                            className="p-1.5 rounded-lg text-neutral-500 hover:text-rose-600 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                            title="Renew Membership"
                          >
                            <RefreshCw className="w-4 h-4 text-amber-500" />
                          </button>

                          {/* View Detail Profile */}
                          <button
                            onClick={() => onSelectMember(member)}
                            className="p-1.5 rounded-lg text-neutral-500 hover:text-rose-600 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                            title="Full Member 360 View"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          {/* Edit Member */}
                          <button
                            onClick={() => onEditMember(member)}
                            className="p-1.5 rounded-lg text-neutral-500 hover:text-rose-600 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                            title="Edit Profile"
                          >
                            <Edit className="w-4 h-4" />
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

    </div>
  );
};
