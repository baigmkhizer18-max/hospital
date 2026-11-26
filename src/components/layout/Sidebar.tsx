import React from 'react';
import { useGym } from '../../context/GymContext';
import {
  LayoutDashboard,
  Users,
  CreditCard,
  QrCode,
  CalendarCheck,
  Dumbbell,
  Apple,
  TrendingUp,
  Receipt,
  DollarSign,
  Settings,
  Flame,
  Award,
  RotateCcw
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { role, resetToDemoData, members } = useGym();

  const duesCount = members.filter(m => m.balanceDue > 0).length;

  // Tabs based on role
  const getNavItems = () => {
    if (role === 'admin') {
      return [
        { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
        { id: 'members', label: 'Members', icon: <Users className="w-4 h-4" />, badge: members.length },
        { id: 'attendance', label: 'Attendance & QR', icon: <QrCode className="w-4 h-4" /> },
        { id: 'plans', label: 'Plans & Pricing', icon: <CreditCard className="w-4 h-4" /> },
        { id: 'payments', label: 'Billing & POS', icon: <Receipt className="w-4 h-4" />, badge: duesCount ? `${duesCount} Due` : undefined, badgeColor: 'bg-rose-500' },
        { id: 'expenses', label: 'Expenses & P/L', icon: <DollarSign className="w-4 h-4" /> },
        { id: 'trainers', label: 'Coaches & Classes', icon: <Flame className="w-4 h-4" /> },
        { id: 'workouts', label: 'Workouts & Diet', icon: <Dumbbell className="w-4 h-4" /> },
        { id: 'reports', label: 'Reports', icon: <TrendingUp className="w-4 h-4" /> },
        { id: 'settings', label: 'Gym Settings', icon: <Settings className="w-4 h-4" /> }
      ];
    } else if (role === 'staff') {
      return [
        { id: 'dashboard', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
        { id: 'attendance', label: 'Fast Check-In', icon: <QrCode className="w-4 h-4" /> },
        { id: 'members', label: 'Members', icon: <Users className="w-4 h-4" /> },
        { id: 'payments', label: 'Collect Payment', icon: <Receipt className="w-4 h-4" /> },
        { id: 'plans', label: 'Plans', icon: <CreditCard className="w-4 h-4" /> },
        { id: 'trainers', label: 'Classes Timetable', icon: <CalendarCheck className="w-4 h-4" /> }
      ];
    } else if (role === 'trainer') {
      return [
        { id: 'trainer-members', label: 'Assigned Members', icon: <Users className="w-4 h-4" /> },
        { id: 'trainers', label: 'Classes & Bookings', icon: <CalendarCheck className="w-4 h-4" /> },
        { id: 'workouts', label: 'Workout Protocols', icon: <Dumbbell className="w-4 h-4" /> },
        { id: 'diet', label: 'Nutrition & Diets', icon: <Apple className="w-4 h-4" /> },
        { id: 'measurements', label: 'Progress Logs', icon: <Award className="w-4 h-4" /> }
      ];
    } else {
      // Member portal navigation
      return [
        { id: 'member-portal', label: 'Digital Pass', icon: <QrCode className="w-4 h-4" /> },
        { id: 'member-plan', label: 'Plan & Billing', icon: <CreditCard className="w-4 h-4" /> },
        { id: 'member-workout', label: 'My Workout', icon: <Dumbbell className="w-4 h-4" /> },
        { id: 'member-diet', label: 'My Nutrition', icon: <Apple className="w-4 h-4" /> },
        { id: 'member-classes', label: 'Book Classes', icon: <CalendarCheck className="w-4 h-4" /> },
        { id: 'member-measurements', label: 'Transformation', icon: <Award className="w-4 h-4" /> }
      ];
    }
  };

  const navItems = getNavItems();

  return (
    <aside className="w-60 flex-shrink-0 hidden md:flex flex-col justify-between border-r border-neutral-200/80 dark:border-neutral-800 bg-white/50 dark:bg-neutral-900/40 p-3 min-h-[calc(100vh-3.75rem)] transition-colors">
      <div className="space-y-1">
        
        {/* Navigation list */}
        <nav className="space-y-1 pt-1">
          {navItems.map(item => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-rose-600 text-white shadow-sm shadow-rose-600/20'
                    : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  {item.icon}
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                      isActive ? 'bg-white/20 text-white' : item.badgeColor ? `${item.badgeColor} text-white` : 'bg-neutral-200 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Footer Action */}
      <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800">
        <button
          onClick={() => {
            if (window.confirm('Reset all members, payments, and attendance back to demo data?')) {
              resetToDemoData();
            }
          }}
          className="w-full flex items-center justify-center space-x-1.5 py-1.5 text-xs text-neutral-400 hover:text-rose-500 rounded-lg transition-colors"
          title="Reset demo data"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Sample Data</span>
        </button>
      </div>
    </aside>
  );
};
