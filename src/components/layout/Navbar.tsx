import React from 'react';
import { useGym } from '../../context/GymContext';
import {
  Dumbbell,
  Sun,
  Moon,
  Globe,
  Building2,
  ChevronDown
} from 'lucide-react';
import { UserRole } from '../../types';

interface NavbarProps {
  onOpenQuickScanner: () => void;
  isPublicSite: boolean;
  setIsPublicSite: (val: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isPublicSite, setIsPublicSite }) => {
  const {
    role,
    setRole,
    settings,
    branches,
    selectedBranchId,
    setSelectedBranchId,
    darkMode,
    toggleDarkMode,
    members,
    activeMemberId,
    setActiveMemberId
  } = useGym();

  const activeMember = members.find(m => m.id === activeMemberId);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-200/80 dark:border-neutral-800 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-15">
        
        {/* Brand / Logo */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsPublicSite(false)}
            className="flex items-center space-x-2.5 text-left focus:outline-none group"
          >
            <div className="w-9 h-9 rounded-xl bg-rose-600 flex items-center justify-center text-white shadow-md shadow-rose-600/20 group-hover:scale-105 transition-transform">
              <Dumbbell className="w-5 h-5 transform -rotate-45" />
            </div>
            <div>
              <div className="font-extrabold tracking-tight text-base text-neutral-900 dark:text-white leading-none">
                {settings.gymName}
              </div>
              <div className="text-[10px] text-neutral-400 font-medium">
                Gym Management
              </div>
            </div>
          </button>

          {/* Discreet Branch Selector */}
          {!isPublicSite && (
            <div className="hidden md:flex items-center ml-3 pl-3 border-l border-neutral-200 dark:border-neutral-800">
              <Building2 className="w-3.5 h-3.5 text-neutral-400 mr-1.5" />
              <select
                value={selectedBranchId}
                onChange={e => setSelectedBranchId(e.target.value)}
                aria-label="Select Branch"
                className="text-xs bg-transparent text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white font-medium outline-none cursor-pointer border-none p-0 pr-2"
              >
                <option value="all" className="bg-white dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200">
                  All Branches
                </option>
                {branches.map(b => (
                  <option key={b.id} value={b.id} className="bg-white dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200">
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Clean Right Actions (Sorted & Minimal) */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          
          {/* Public Website / App Switcher */}
          <button
            onClick={() => setIsPublicSite(!isPublicSite)}
            className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{isPublicSite ? 'Back to App' : 'Public Site'}</span>
          </button>

          {/* Unified Clean Role Dropdown */}
          {!isPublicSite && (
            <div className="flex items-center bg-neutral-100 dark:bg-neutral-800 px-2.5 py-1 rounded-lg border border-neutral-200 dark:border-neutral-700">
              <span className="text-[11px] font-semibold text-neutral-400 mr-1.5">Role:</span>
              <select
                value={role}
                onChange={e => setRole(e.target.value as UserRole)}
                aria-label="Select User Role"
                className="text-xs font-bold bg-transparent text-rose-600 dark:text-rose-400 outline-none cursor-pointer"
              >
                <option value="admin" className="bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white">Admin / Owner</option>
                <option value="staff" className="bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white">Reception Staff</option>
                <option value="trainer" className="bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white">Trainer</option>
                <option value="member" className="bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white">Member Portal</option>
              </select>
            </div>
          )}

          {/* If Role is Member, select which member to view as */}
          {role === 'member' && !isPublicSite && (
            <div className="hidden sm:flex items-center bg-neutral-100 dark:bg-neutral-800 px-2 py-1 rounded-lg text-xs">
              <select
                value={activeMemberId}
                onChange={e => setActiveMemberId(e.target.value)}
                aria-label="Select Member Profile"
                className="bg-transparent text-neutral-700 dark:text-neutral-300 font-semibold outline-none cursor-pointer"
              >
                {members.map(m => (
                  <option key={m.id} value={m.id} className="bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white">
                    {m.fullName}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Dark / Light Toggle */}
          <button
            onClick={toggleDarkMode}
            aria-label="Toggle Dark Mode"
            className="p-1.5 rounded-lg text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-neutral-600" />}
          </button>

          {/* Profile Avatar */}
          {!isPublicSite && (
            <img
              src={
                role === 'member' && activeMember
                  ? activeMember.avatarUrl
                  : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces'
              }
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover border border-neutral-300 dark:border-neutral-700"
            />
          )}

        </div>

      </div>
    </header>
  );
};
