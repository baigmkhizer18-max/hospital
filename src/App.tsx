import React, { useState } from 'react';
import { GymProvider, useGym } from './context/GymContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';

// Dashboard
import { StatsCards } from './components/dashboard/StatsCards';
import { RevenueChart } from './components/dashboard/RevenueChart';
import { ExpiringSoonList } from './components/dashboard/ExpiringSoonList';
import { RecentCheckins } from './components/dashboard/RecentCheckins';

// Members
import { MemberList } from './components/members/MemberList';
import { MemberModal } from './components/members/MemberModal';
import { MemberDetailModal } from './components/members/MemberDetailModal';
import { MemberIdCardModal } from './components/members/MemberIdCardModal';

// Attendance
import { AttendanceScanner } from './components/attendance/AttendanceScanner';
import { AttendanceLog } from './components/attendance/AttendanceLog';

// Plans
import { PlansManager } from './components/plans/PlansManager';
import { FreezeModal } from './components/plans/FreezeModal';
import { PlanUpgradeModal } from './components/plans/PlanUpgradeModal';

// Payments & Expenses
import { PaymentsList } from './components/payments/PaymentsList';
import { RecordPaymentModal } from './components/payments/RecordPaymentModal';
import { InvoiceReceiptModal } from './components/payments/InvoiceReceiptModal';
import { ExpenseTracker } from './components/payments/ExpenseTracker';

// Trainers & Workouts
import { TrainersList } from './components/trainers/TrainersList';
import { ClassSchedule } from './components/trainers/ClassSchedule';
import { WorkoutPlans } from './components/workouts/WorkoutPlans';
import { DietPlans } from './components/workouts/DietPlans';
import { MeasurementTracker } from './components/workouts/MeasurementTracker';

// Reports & Settings
import { ReportsPage } from './components/reports/ReportsPage';
import { SettingsPage } from './components/settings/SettingsPage';

// Portals & Public
import { MemberPortal } from './components/member-portal/MemberPortal';
import { PublicWebsite } from './components/public/PublicWebsite';

import { Member, PaymentRecord } from './types';
import { X, QrCode } from 'lucide-react';

const MainAppContent: React.FC = () => {
  const {
    role,
    activeTab,
    setActiveTab,
    settings,
    members
  } = useGym();

  const [isPublicSite, setIsPublicSite] = useState(false);

  // Modal states
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  const [isAddMemberOpen, setIsAddMemberOpen] = useState(false);
  const [idCardMember, setIdCardMember] = useState<Member | null>(null);

  const [freezeMember, setFreezeMember] = useState<Member | null>(null);
  const [renewMember, setRenewMember] = useState<Member | null>(null);

  const [isRecordPaymentOpen, setIsRecordPaymentOpen] = useState(false);
  const [paymentMember, setPaymentMember] = useState<Member | null>(null);
  const [activeReceipt, setActiveReceipt] = useState<PaymentRecord | null>(null);

  const [isQuickScannerModalOpen, setIsQuickScannerModalOpen] = useState(false);

  // If public site view is toggled
  if (isPublicSite) {
    return <PublicWebsite onBackToApp={() => setIsPublicSite(false)} />;
  }

  return (
    <div className="min-h-screen bg-neutral-100 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 flex flex-col font-sans transition-colors">
      
      {/* Top Navbar */}
      <Navbar
        onOpenQuickScanner={() => setIsQuickScannerModalOpen(true)}
        isPublicSite={isPublicSite}
        setIsPublicSite={setIsPublicSite}
      />

      <div className="flex flex-1">
        
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Main Content View */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto overflow-y-auto">
          
          {/* If Role is Member, render dedicated Member Portal */}
          {role === 'member' ? (
            <MemberPortal />
          ) : (
            <>
              {/* DASHBOARD TAB */}
              {activeTab === 'dashboard' && (
                <div className="space-y-6">
                  <StatsCards
                    onQuickNewMember={() => setIsAddMemberOpen(true)}
                    onQuickRecordPayment={() => {
                      setPaymentMember(null);
                      setIsRecordPaymentOpen(true);
                    }}
                    onQuickScanner={() => setIsQuickScannerModalOpen(true)}
                    onQuickNewExpense={() => setActiveTab('expenses')}
                  />

                  <RevenueChart />

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <ExpiringSoonList
                      onRenewMember={m => setRenewMember(m)}
                    />
                    <RecentCheckins
                      onSelectMember={mId => {
                        const found = members.find(m => m.id === mId);
                        if (found) setSelectedMember(found);
                      }}
                    />
                  </div>
                </div>
              )}

              {/* MEMBERS TAB */}
              {(activeTab === 'members' || activeTab === 'trainer-members') && (
                <MemberList
                  onAddMember={() => setIsAddMemberOpen(true)}
                  onSelectMember={m => setSelectedMember(m)}
                  onShowIdCard={m => setIdCardMember(m)}
                  onRecordPayment={m => {
                    setPaymentMember(m);
                    setIsRecordPaymentOpen(true);
                  }}
                  onRenewMember={m => setRenewMember(m)}
                  onEditMember={m => setEditingMember(m)}
                />
              )}

              {/* ATTENDANCE TAB */}
              {activeTab === 'attendance' && (
                <div className="space-y-8">
                  <AttendanceScanner
                    onRenewMember={m => setRenewMember(m)}
                  />
                  <AttendanceLog />
                </div>
              )}

              {/* PLANS TAB */}
              {activeTab === 'plans' && <PlansManager />}

              {/* PAYMENTS TAB */}
              {activeTab === 'payments' && (
                <PaymentsList
                  onOpenRecordPayment={() => {
                    setPaymentMember(null);
                    setIsRecordPaymentOpen(true);
                  }}
                  onViewReceipt={p => setActiveReceipt(p)}
                />
              )}

              {/* EXPENSES TAB */}
              {activeTab === 'expenses' && <ExpenseTracker />}

              {/* TRAINERS & CLASSES TAB */}
              {activeTab === 'trainers' && (
                <div className="space-y-8">
                  <TrainersList />
                  <ClassSchedule />
                </div>
              )}

              {/* WORKOUTS & DIET TAB */}
              {(activeTab === 'workouts' || activeTab === 'diet' || activeTab === 'measurements') && (
                <div className="space-y-8">
                  <WorkoutPlans />
                  <DietPlans />
                  <MeasurementTracker />
                </div>
              )}

              {/* REPORTS TAB */}
              {activeTab === 'reports' && <ReportsPage />}

              {/* SETTINGS TAB */}
              {activeTab === 'settings' && <SettingsPage />}
            </>
          )}

        </main>

      </div>

      {/* ================= MODALS ================= */}

      {/* Add / Edit Member Modal */}
      {(isAddMemberOpen || editingMember) && (
        <MemberModal
          member={editingMember}
          onClose={() => {
            setIsAddMemberOpen(false);
            setEditingMember(null);
          }}
          onSuccess={saved => {
            setIsAddMemberOpen(false);
            setEditingMember(null);
            setSelectedMember(saved);
          }}
        />
      )}

      {/* 360 Member Profile Detail Modal */}
      {selectedMember && (
        <MemberDetailModal
          member={selectedMember}
          onClose={() => setSelectedMember(null)}
          onEdit={m => {
            setSelectedMember(null);
            setEditingMember(m);
          }}
          onShowIdCard={m => setIdCardMember(m)}
          onRecordPayment={m => {
            setPaymentMember(m);
            setIsRecordPaymentOpen(true);
          }}
          onFreeze={m => setFreezeMember(m)}
          onRenew={m => setRenewMember(m)}
        />
      )}

      {/* Digital ID Card Modal */}
      {idCardMember && (
        <MemberIdCardModal
          member={idCardMember}
          settings={settings}
          onClose={() => setIdCardMember(null)}
        />
      )}

      {/* Record Payment Modal */}
      {isRecordPaymentOpen && (
        <RecordPaymentModal
          initialMember={paymentMember}
          onClose={() => {
            setIsRecordPaymentOpen(false);
            setPaymentMember(null);
          }}
          onSuccess={newP => {
            setActiveReceipt(newP);
          }}
        />
      )}

      {/* Printable Invoice / Thermal Receipt Modal */}
      {activeReceipt && (
        <InvoiceReceiptModal
          payment={activeReceipt}
          settings={settings}
          onClose={() => setActiveReceipt(null)}
        />
      )}

      {/* Freeze Membership Modal */}
      {freezeMember && (
        <FreezeModal
          member={freezeMember}
          onClose={() => setFreezeMember(null)}
        />
      )}

      {/* Renew / Upgrade Membership Modal */}
      {renewMember && (
        <PlanUpgradeModal
          member={renewMember}
          onClose={() => setRenewMember(null)}
          onSuccess={() => {}}
        />
      )}

      {/* Quick Scanner Popup Modal */}
      {isQuickScannerModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl max-w-2xl w-full p-6 relative shadow-2xl">
            <button
              onClick={() => setIsQuickScannerModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <AttendanceScanner
              onRenewMember={m => {
                setIsQuickScannerModalOpen(false);
                setRenewMember(m);
              }}
            />
          </div>
        </div>
      )}

    </div>
  );
};

export default function App() {
  return (
    <GymProvider>
      <MainAppContent />
    </GymProvider>
  );
}
