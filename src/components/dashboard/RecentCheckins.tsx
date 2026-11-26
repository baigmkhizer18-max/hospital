import React from 'react';
import { useGym } from '../../context/GymContext';
import { QrCode, CheckCircle2, User, Clock } from 'lucide-react';

interface RecentCheckinsProps {
  onSelectMember: (memberId: string) => void;
}

export const RecentCheckins: React.FC<RecentCheckinsProps> = ({ onSelectMember }) => {
  const { attendance, setActiveTab } = useGym();

  const todayStr = new Date().toISOString().split('T')[0];
  const todayList = attendance.filter(a => a.date === todayStr).slice(0, 8);

  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-extrabold text-base text-neutral-900 dark:text-white flex items-center gap-2">
            <QrCode className="w-4 h-4 text-emerald-500" />
            Live Gym Floor Check-Ins
          </h3>
          <p className="text-xs text-neutral-500">
            Real-time feed of members entering the facilities today
          </p>
        </div>
        <button
          onClick={() => setActiveTab('attendance')}
          className="text-xs font-semibold text-rose-500 hover:text-rose-600 transition-colors"
        >
          View Full Log →
        </button>
      </div>

      {todayList.length === 0 ? (
        <div className="text-center py-6 text-neutral-400">
          <Clock className="w-8 h-8 text-neutral-400 mx-auto mb-2 opacity-50" />
          <p className="text-xs">No check-ins recorded yet for today.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {todayList.map(item => (
            <div
              key={item.id}
              onClick={() => onSelectMember(item.memberId)}
              className="p-3 rounded-xl border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-800/40 hover:border-emerald-500/50 hover:bg-white dark:hover:bg-neutral-800 transition-all cursor-pointer group"
            >
              <div className="flex items-center space-x-3">
                <img
                  src={item.memberPhoto}
                  alt={item.memberName}
                  className="w-10 h-10 rounded-full object-cover border-2 border-emerald-500/50 flex-shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-xs text-neutral-900 dark:text-white truncate group-hover:text-emerald-500 transition-colors">
                    {item.memberName}
                  </div>
                  <div className="text-[10px] text-neutral-500 flex items-center justify-between mt-0.5">
                    <span className="font-mono font-medium">{item.time}</span>
                    <span className="px-1.5 py-0.2 rounded bg-neutral-200 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-300 text-[9px]">
                      {item.method}
                    </span>
                  </div>
                  <div className="text-[9px] text-emerald-600 dark:text-emerald-400 font-semibold mt-1 flex items-center gap-1">
                    <CheckCircle2 className="w-2.5 h-2.5" />
                    <span className="truncate">{item.planName}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
