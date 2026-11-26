import React, { useState } from 'react';
import { useGym } from '../../context/GymContext';
import {
  Calendar,
  Search,
  Download,
  CheckCircle2,
  Clock,
  QrCode,
  User
} from 'lucide-react';
import { formatDate, exportToCSV } from '../../utils/formatters';

export const AttendanceLog: React.FC = () => {
  const { attendance, settings } = useGym();

  const [filterDate, setFilterDate] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filtered = attendance.filter(a => {
    const matchesDate = !filterDate || a.date === filterDate;
    const matchesSearch =
      a.memberName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.memberId.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDate && matchesSearch;
  });

  const handleExportCSV = () => {
    const rows = filtered.map(a => ({
      'Record ID': a.id,
      'Member ID': a.memberId,
      'Member Name': a.memberName,
      'Date': a.date,
      'Time': a.time,
      'Plan': a.planName,
      'Method': a.method,
      'Branch': a.branchId
    }));
    exportToCSV(`gym_attendance_log_${new Date().toISOString().split('T')[0]}`, rows);
  };

  return (
    <div className="space-y-4">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-4 rounded-2xl shadow-sm">
        <div>
          <h2 className="font-extrabold text-lg text-neutral-900 dark:text-white flex items-center gap-2">
            Attendance Logs & History
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 font-mono">
              {filtered.length} Recorded
            </span>
          </h2>
          <p className="text-xs text-neutral-500">
            Audit trail of turnstile QR scans and front-desk check-ins
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="flex items-center space-x-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Attendance CSV</span>
        </button>
      </div>

      {/* Filter bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-3 rounded-2xl shadow-sm text-xs">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-neutral-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search member name or ID..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-1 focus:ring-rose-500"
          />
        </div>

        <div className="flex items-center space-x-2">
          <Calendar className="w-4 h-4 text-neutral-400" />
          <input
            type="date"
            value={filterDate}
            onChange={e => setFilterDate(e.target.value)}
            className="w-full py-2 px-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none"
          />
          {filterDate && (
            <button
              onClick={() => setFilterDate('')}
              className="text-xs text-neutral-400 hover:text-neutral-600 whitespace-nowrap px-2"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl overflow-hidden shadow-sm">
        {filtered.length === 0 ? (
          <div className="text-center py-12 text-neutral-400">
            <Clock className="w-10 h-10 text-neutral-300 dark:text-neutral-700 mx-auto mb-2" />
            <p className="font-semibold text-neutral-700 dark:text-neutral-300">No attendance entries found for this filter.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-neutral-50 dark:bg-neutral-850 border-b border-neutral-200 dark:border-neutral-800 text-neutral-400 uppercase font-bold text-[10px] tracking-wider">
                <tr>
                  <th className="py-3 px-4">Member</th>
                  <th className="py-3 px-4">Plan Tier</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Check-In Time</th>
                  <th className="py-3 px-4">Method</th>
                  <th className="py-3 px-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
                {filtered.map(item => (
                  <tr key={item.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-800/40 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-3">
                        <img
                          src={item.memberPhoto}
                          alt={item.memberName}
                          className="w-8 h-8 rounded-full object-cover border border-neutral-200 dark:border-neutral-700"
                        />
                        <div>
                          <div className="font-bold text-neutral-900 dark:text-white">
                            {item.memberName}
                          </div>
                          <div className="font-mono text-[10px] text-neutral-400">{item.memberId}</div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4 font-medium text-neutral-700 dark:text-neutral-300">
                      {item.planName}
                    </td>

                    <td className="py-3 px-4 font-mono text-neutral-600 dark:text-neutral-400">
                      {formatDate(item.date)}
                    </td>

                    <td className="py-3 px-4 font-mono font-bold text-neutral-900 dark:text-white">
                      {item.time}
                    </td>

                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[10px] font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">
                        {item.method === 'QR Code' ? <QrCode className="w-3 h-3 text-rose-500" /> : <User className="w-3 h-3" />}
                        {item.method}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-right">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-500">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Verified
                      </span>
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
