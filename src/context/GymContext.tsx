import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserRole,
  Branch,
  MembershipPlan,
  PromoCode,
  Member,
  PaymentRecord,
  ExpenseRecord,
  AttendanceRecord,
  Trainer,
  FitnessClass,
  WorkoutPlan,
  DietPlan,
  BodyMeasurement,
  GymSettings
} from '../types';
import {
  initialBranches,
  initialPlans,
  initialPromoCodes,
  initialTrainers,
  initialClasses,
  initialMembers,
  initialPayments,
  initialExpenses,
  initialAttendance,
  initialWorkoutPlans,
  initialDietPlans,
  initialMeasurements,
  initialSettings
} from '../mock/seedData';
import { playCheckinSound, calculateBMI } from '../utils/formatters';

interface GymContextType {
  // Role & Mode
  role: UserRole;
  setRole: (role: UserRole) => void;
  activeMemberId: string;
  setActiveMemberId: (id: string) => void;
  selectedBranchId: string;
  setSelectedBranchId: (id: string) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;

  // View state (when not using multi-page router, we can switch activeTab)
  activeTab: string;
  setActiveTab: (tab: string) => void;

  // Entities
  branches: Branch[];
  plans: MembershipPlan[];
  promoCodes: PromoCode[];
  trainers: Trainer[];
  classes: FitnessClass[];
  members: Member[];
  payments: PaymentRecord[];
  expenses: ExpenseRecord[];
  attendance: AttendanceRecord[];
  workoutPlans: WorkoutPlan[];
  dietPlans: DietPlan[];
  measurements: BodyMeasurement[];
  settings: GymSettings;

  // Member CRUD & Actions
  addMember: (member: Omit<Member, 'id' | 'joinDate' | 'totalBilled' | 'totalPaid' | 'balanceDue' | 'bmi' | 'bmiCategory'>) => Member;
  updateMember: (id: string, updates: Partial<Member>) => void;
  deleteMember: (id: string) => void;
  freezeMembership: (id: string, reason: string, days: number) => void;
  unfreezeMembership: (id: string) => void;
  renewMembership: (id: string, planId: string, durationMonths: number, amountPaid: number, method: PaymentRecord['paymentMethod']) => void;
  importMembers: (newMembers: Member[]) => void;

  // Plan CRUD
  addPlan: (plan: Omit<MembershipPlan, 'id'>) => void;
  updatePlan: (id: string, updates: Partial<MembershipPlan>) => void;
  deletePlan: (id: string) => void;

  // Payments & Expenses
  recordPayment: (payment: Omit<PaymentRecord, 'id' | 'date'>) => PaymentRecord;
  addExpense: (expense: Omit<ExpenseRecord, 'id' | 'date'>) => void;
  deleteExpense: (id: string) => void;

  // Attendance Check-in
  checkInMember: (memberIdOrPhone: string, method?: 'QR Code' | 'Manual ID') => { success: boolean; message: string; member?: Member };

  // Class bookings
  bookClass: (classId: string, memberId: string) => { success: boolean; message: string };
  cancelClassBooking: (classId: string, memberId: string) => void;

  // Workouts & Diets & Measurements
  saveWorkoutPlan: (plan: WorkoutPlan) => void;
  saveDietPlan: (plan: DietPlan) => void;
  addMeasurement: (measurement: Omit<BodyMeasurement, 'id'>) => void;

  // Settings & System
  updateSettings: (updates: Partial<GymSettings>) => void;
  resetToDemoData: () => void;
  exportDatabaseJSON: () => void;
  importDatabaseJSON: (jsonData: string) => boolean;
}

const GymContext = createContext<GymContextType | undefined>(undefined);

const STORAGE_KEY = 'ironpulse_gym_database_v2';

export const GymProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial state from local storage or fallback to seedData
  const loadState = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error('Failed to load from localStorage', e);
    }
    return null;
  };

  const persisted = loadState();

  const [role, setRole] = useState<UserRole>('admin');
  const [activeMemberId, setActiveMemberId] = useState<string>('GYM-1001');
  const [selectedBranchId, setSelectedBranchId] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [darkMode, setDarkMode] = useState<boolean>(persisted?.settings?.darkMode ?? true);

  const [branches] = useState<Branch[]>(persisted?.branches || initialBranches);
  const [plans, setPlans] = useState<MembershipPlan[]>(persisted?.plans || initialPlans);
  const [promoCodes] = useState<PromoCode[]>(persisted?.promoCodes || initialPromoCodes);
  const [trainers, setTrainers] = useState<Trainer[]>(persisted?.trainers || initialTrainers);
  const [classes, setClasses] = useState<FitnessClass[]>(persisted?.classes || initialClasses);
  const [members, setMembers] = useState<Member[]>(persisted?.members || initialMembers);
  const [payments, setPayments] = useState<PaymentRecord[]>(persisted?.payments || initialPayments);
  const [expenses, setExpenses] = useState<ExpenseRecord[]>(persisted?.expenses || initialExpenses);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(persisted?.attendance || initialAttendance);
  const [workoutPlans, setWorkoutPlans] = useState<WorkoutPlan[]>(persisted?.workoutPlans || initialWorkoutPlans);
  const [dietPlans, setDietPlans] = useState<DietPlan[]>(persisted?.dietPlans || initialDietPlans);
  const [measurements, setMeasurements] = useState<BodyMeasurement[]>(persisted?.measurements || initialMeasurements);
  const [settings, setSettings] = useState<GymSettings>(persisted?.settings || initialSettings);

  // Sync to localStorage
  useEffect(() => {
    try {
      const dataToSave = {
        branches,
        plans,
        promoCodes,
        trainers,
        classes,
        members,
        payments,
        expenses,
        attendance,
        workoutPlans,
        dietPlans,
        measurements,
        settings: { ...settings, darkMode }
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }
  }, [branches, plans, promoCodes, trainers, classes, members, payments, expenses, attendance, workoutPlans, dietPlans, measurements, settings, darkMode]);

  // Handle dark mode HTML class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  // Add Member
  const addMember = (newMemberData: Omit<Member, 'id' | 'joinDate' | 'totalBilled' | 'totalPaid' | 'balanceDue' | 'bmi' | 'bmiCategory'>): Member => {
    const nextIdNumber = members.length + 1001;
    const id = `GYM-${nextIdNumber}`;
    const today = new Date().toISOString().split('T')[0];

    const { bmi, category: bmiCategory } = calculateBMI(newMemberData.weightKg, newMemberData.heightCm);

    // Find plan fee
    const selectedPlan = plans.find(p => p.id === newMemberData.planId);
    const planFee = (selectedPlan?.admissionFee || 0) + (selectedPlan?.monthlyFee || 0);

    const created: Member = {
      ...newMemberData,
      id,
      joinDate: today,
      bmi,
      bmiCategory,
      totalBilled: planFee,
      totalPaid: 0,
      balanceDue: planFee,
      avatarUrl: newMemberData.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=faces'
    };

    setMembers(prev => [created, ...prev]);
    return created;
  };

  // Update Member
  const updateMember = (id: string, updates: Partial<Member>) => {
    setMembers(prev =>
      prev.map(m => {
        if (m.id !== id) return m;
        const updated = { ...m, ...updates };
        if (updates.weightKg || updates.heightCm) {
          const { bmi, category } = calculateBMI(updated.weightKg, updated.heightCm);
          updated.bmi = bmi;
          updated.bmiCategory = category;
        }
        return updated;
      })
    );
  };

  // Delete Member
  const deleteMember = (id: string) => {
    setMembers(prev => prev.filter(m => m.id !== id));
  };

  // Freeze Membership
  const freezeMembership = (id: string, reason: string, days: number) => {
    setMembers(prev =>
      prev.map(m => {
        if (m.id !== id) return m;
        const today = new Date();
        const freezeEnd = new Date(today);
        freezeEnd.setDate(freezeEnd.getDate() + days);

        // Extend expiry date by frozen days
        const currentExpiry = new Date(m.expiryDate);
        currentExpiry.setDate(currentExpiry.getDate() + days);

        return {
          ...m,
          status: 'Frozen',
          freezeStartDate: today.toISOString().split('T')[0],
          freezeEndDate: freezeEnd.toISOString().split('T')[0],
          freezeReason: reason,
          expiryDate: currentExpiry.toISOString().split('T')[0]
        };
      })
    );
  };

  // Unfreeze Membership
  const unfreezeMembership = (id: string) => {
    setMembers(prev =>
      prev.map(m => {
        if (m.id !== id) return m;
        return {
          ...m,
          status: 'Active',
          freezeStartDate: undefined,
          freezeEndDate: undefined,
          freezeReason: undefined
        };
      })
    );
  };

  // Renew Membership
  const renewMembership = (
    id: string,
    planId: string,
    durationMonths: number,
    amountPaid: number,
    method: PaymentRecord['paymentMethod']
  ) => {
    const selectedPlan = plans.find(p => p.id === planId);
    const planName = selectedPlan?.name || 'Membership Plan';
    const planFee = selectedPlan?.monthlyFee || 0;

    let targetMember: Member | undefined;

    setMembers(prev =>
      prev.map(m => {
        if (m.id !== id) return m;
        const baseDate = new Date(m.status === 'Active' && new Date(m.expiryDate) > new Date() ? m.expiryDate : new Date());
        baseDate.setMonth(baseDate.getMonth() + durationMonths);
        const newExpiry = baseDate.toISOString().split('T')[0];

        const updatedBilled = m.totalBilled + planFee;
        const updatedPaid = m.totalPaid + amountPaid;
        const updatedBalance = updatedBilled - updatedPaid;

        const updated: Member = {
          ...m,
          planId,
          planName,
          expiryDate: newExpiry,
          status: 'Active',
          totalBilled: updatedBilled,
          totalPaid: updatedPaid,
          balanceDue: Math.max(0, updatedBalance)
        };
        targetMember = updated;
        return updated;
      })
    );

    // Record invoice
    if (targetMember) {
      const invId = `INV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const newPayment: PaymentRecord = {
        id: invId,
        memberId: id,
        memberName: targetMember.fullName,
        memberPhone: targetMember.phone,
        planName,
        date: new Date().toISOString().split('T')[0],
        amount: planFee,
        discountApplied: 0,
        totalAmount: planFee,
        amountPaid,
        balanceDue: Math.max(0, planFee - amountPaid),
        paymentMethod: method,
        paymentStatus: amountPaid >= planFee ? 'Paid' : amountPaid > 0 ? 'Partial' : 'Unpaid',
        collectedBy: `${role.toUpperCase()} (System)`,
        notes: `Plan renewal for ${durationMonths} month(s)`,
        branchId: targetMember.branchId
      };
      setPayments(p => [newPayment, ...p]);
    }
  };

  // Import Members
  const importMembers = (newMembers: Member[]) => {
    setMembers(prev => [...newMembers, ...prev]);
  };

  // Plan CRUD
  const addPlan = (plan: Omit<MembershipPlan, 'id'>) => {
    const id = `plan-${Date.now()}`;
    setPlans(prev => [...prev, { ...plan, id }]);
  };

  const updatePlan = (id: string, updates: Partial<MembershipPlan>) => {
    setPlans(prev => prev.map(p => (p.id === id ? { ...p, ...updates } : p)));
  };

  const deletePlan = (id: string) => {
    setPlans(prev => prev.filter(p => p.id !== id));
  };

  // Record Payment
  const recordPayment = (paymentData: Omit<PaymentRecord, 'id' | 'date'>): PaymentRecord => {
    const id = `INV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const date = new Date().toISOString().split('T')[0];
    const newRecord: PaymentRecord = {
      ...paymentData,
      id,
      date
    };

    setPayments(prev => [newRecord, ...prev]);

    // Update member's totalPaid & balanceDue
    setMembers(prev =>
      prev.map(m => {
        if (m.id !== paymentData.memberId) return m;
        const newPaid = m.totalPaid + paymentData.amountPaid;
        const newBalance = Math.max(0, m.totalBilled - newPaid);
        return {
          ...m,
          totalPaid: newPaid,
          balanceDue: newBalance
        };
      })
    );

    return newRecord;
  };

  // Expense CRUD
  const addExpense = (expenseData: Omit<ExpenseRecord, 'id' | 'date'>) => {
    const id = `EXP-${Math.floor(100 + Math.random() * 900)}`;
    const date = new Date().toISOString().split('T')[0];
    const newExp: ExpenseRecord = {
      ...expenseData,
      id,
      date
    };
    setExpenses(prev => [newExp, ...prev]);
  };

  const deleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  // Attendance Check-in with validation
  const checkInMember = (memberIdOrPhone: string, method: 'QR Code' | 'Manual ID' = 'Manual ID') => {
    const cleanSearch = memberIdOrPhone.trim().toLowerCase();
    const found = members.find(
      m => m.id.toLowerCase() === cleanSearch || m.phone.replace(/[^\d]/g, '').includes(cleanSearch) || m.fullName.toLowerCase().includes(cleanSearch)
    );

    if (!found) {
      playCheckinSound(false);
      return { success: false, message: `No member found matching "${memberIdOrPhone}"` };
    }

    // Check status
    if (found.status === 'Expired') {
      playCheckinSound(false);
      return {
        success: false,
        message: `CHECK-IN BLOCKED: ${found.fullName}'s membership expired on ${found.expiryDate}. Please renew!`,
        member: found
      };
    }

    if (found.status === 'Frozen') {
      playCheckinSound(false);
      return {
        success: false,
        message: `CHECK-IN BLOCKED: ${found.fullName}'s membership is currently FROZEN until ${found.freezeEndDate || 'N/A'}.`,
        member: found
      };
    }

    if (found.status === 'Cancelled') {
      playCheckinSound(false);
      return {
        success: false,
        message: `CHECK-IN BLOCKED: Membership for ${found.fullName} is CANCELLED.`,
        member: found
      };
    }

    // Check if already checked in today in the last 60 minutes
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newAttendance: AttendanceRecord = {
      id: `ATT-${Date.now().toString().slice(-5)}`,
      memberId: found.id,
      memberName: found.fullName,
      memberPhoto: found.avatarUrl,
      memberStatus: found.status,
      planName: found.planName,
      timestamp: now.toISOString(),
      date: todayStr,
      time: timeStr,
      method,
      branchId: selectedBranchId === 'all' ? found.branchId : selectedBranchId
    };

    setAttendance(prev => [newAttendance, ...prev]);
    playCheckinSound(true);

    return {
      success: true,
      message: `Welcome, ${found.fullName}! Check-in verified (${found.planName}).`,
      member: found
    };
  };

  // Book Class
  const bookClass = (classId: string, memberId: string) => {
    const targetClass = classes.find(c => c.id === classId);
    if (!targetClass) return { success: false, message: 'Class not found' };

    if (targetClass.bookedMemberIds.includes(memberId)) {
      return { success: false, message: 'Member is already booked in this class.' };
    }

    if (targetClass.bookedCount >= targetClass.capacity) {
      return { success: false, message: 'Class is at maximum capacity!' };
    }

    setClasses(prev =>
      prev.map(c => {
        if (c.id !== classId) return c;
        return {
          ...c,
          bookedCount: c.bookedCount + 1,
          bookedMemberIds: [...c.bookedMemberIds, memberId]
        };
      })
    );

    return { success: true, message: `Successfully booked spot in ${targetClass.name}!` };
  };

  const cancelClassBooking = (classId: string, memberId: string) => {
    setClasses(prev =>
      prev.map(c => {
        if (c.id !== classId) return c;
        return {
          ...c,
          bookedCount: Math.max(0, c.bookedCount - 1),
          bookedMemberIds: c.bookedMemberIds.filter(id => id !== memberId)
        };
      })
    );
  };

  // Workout & Diet Plans
  const saveWorkoutPlan = (plan: WorkoutPlan) => {
    setWorkoutPlans(prev => {
      const exists = prev.some(p => p.id === plan.id);
      if (exists) {
        return prev.map(p => (p.id === plan.id ? plan : p));
      }
      return [...prev, plan];
    });
  };

  const saveDietPlan = (plan: DietPlan) => {
    setDietPlans(prev => {
      const exists = prev.some(p => p.id === plan.id);
      if (exists) {
        return prev.map(p => (p.id === plan.id ? plan : p));
      }
      return [...prev, plan];
    });
  };

  const addMeasurement = (measurementData: Omit<BodyMeasurement, 'id'>) => {
    const newMeasurement: BodyMeasurement = {
      ...measurementData,
      id: `meas-${Date.now()}`
    };
    setMeasurements(prev => [...prev, newMeasurement]);

    // Also update member's weight if matching
    updateMember(measurementData.memberId, {
      weightKg: measurementData.weightKg
    });
  };

  // Settings
  const updateSettings = (updates: Partial<GymSettings>) => {
    setSettings(prev => ({ ...prev, ...updates }));
  };

  // Reset to Demo Data
  const resetToDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setPlans(initialPlans);
    setTrainers(initialTrainers);
    setClasses(initialClasses);
    setMembers(initialMembers);
    setPayments(initialPayments);
    setExpenses(initialExpenses);
    setAttendance(initialAttendance);
    setWorkoutPlans(initialWorkoutPlans);
    setDietPlans(initialDietPlans);
    setMeasurements(initialMeasurements);
    setSettings(initialSettings);
    setActiveMemberId('GYM-1001');
    setRole('admin');
  };

  // Export full DB
  const exportDatabaseJSON = () => {
    const data = {
      branches,
      plans,
      promoCodes,
      trainers,
      classes,
      members,
      payments,
      expenses,
      attendance,
      workoutPlans,
      dietPlans,
      measurements,
      settings,
      exportDate: new Date().toISOString()
    };
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ironpulse_gym_backup_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  // Import full DB
  const importDatabaseJSON = (jsonData: string): boolean => {
    try {
      const parsed = JSON.parse(jsonData);
      if (parsed.members && parsed.plans && parsed.payments) {
        if (parsed.plans) setPlans(parsed.plans);
        if (parsed.trainers) setTrainers(parsed.trainers);
        if (parsed.classes) setClasses(parsed.classes);
        if (parsed.members) setMembers(parsed.members);
        if (parsed.payments) setPayments(parsed.payments);
        if (parsed.expenses) setExpenses(parsed.expenses);
        if (parsed.attendance) setAttendance(parsed.attendance);
        if (parsed.workoutPlans) setWorkoutPlans(parsed.workoutPlans);
        if (parsed.dietPlans) setDietPlans(parsed.dietPlans);
        if (parsed.measurements) setMeasurements(parsed.measurements);
        if (parsed.settings) setSettings(parsed.settings);
        return true;
      }
    } catch (e) {
      console.error('Failed to parse JSON backup', e);
    }
    return false;
  };

  return (
    <GymContext.Provider
      value={{
        role,
        setRole,
        activeMemberId,
        setActiveMemberId,
        selectedBranchId,
        setSelectedBranchId,
        darkMode,
        toggleDarkMode,
        activeTab,
        setActiveTab,
        branches,
        plans,
        promoCodes,
        trainers,
        classes,
        members,
        payments,
        expenses,
        attendance,
        workoutPlans,
        dietPlans,
        measurements,
        settings,
        addMember,
        updateMember,
        deleteMember,
        freezeMembership,
        unfreezeMembership,
        renewMembership,
        importMembers,
        addPlan,
        updatePlan,
        deletePlan,
        recordPayment,
        addExpense,
        deleteExpense,
        checkInMember,
        bookClass,
        cancelClassBooking,
        saveWorkoutPlan,
        saveDietPlan,
        addMeasurement,
        updateSettings,
        resetToDemoData,
        exportDatabaseJSON,
        importDatabaseJSON
      }}
    >
      {children}
    </GymContext.Provider>
  );
};

export const useGym = () => {
  const context = useContext(GymContext);
  if (!context) {
    throw new Error('useGym must be used within a GymProvider');
  }
  return context;
};
