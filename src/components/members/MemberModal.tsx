import React, { useState, useEffect } from 'react';
import { useGym } from '../../context/GymContext';
import { Member } from '../../types';
import { X, User, HeartPulse, Shield, Sparkles, Check } from 'lucide-react';
import { calculateBMI } from '../../utils/formatters';

interface MemberModalProps {
  member?: Member | null;
  onClose: () => void;
  onSuccess: (saved: Member) => void;
}

const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=faces',
  'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&h=150&fit=crop&crop=faces',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=faces'
];

const GOAL_OPTIONS = [
  'Muscle Gain',
  'Weight Loss',
  'Strength & Powerlifting',
  'Body Recomposition',
  'Endurance & Cardio',
  'Flexibility & Mobility',
  'Rehabilitation & Health'
];

export const MemberModal: React.FC<MemberModalProps> = ({ member, onClose, onSuccess }) => {
  const { plans, trainers, branches, addMember, updateMember } = useGym();

  const [activeTab, setActiveTab] = useState<'basic' | 'membership' | 'health'>('basic');

  // Form states
  const [fullName, setFullName] = useState(member?.fullName || '');
  const [avatarUrl, setAvatarUrl] = useState(member?.avatarUrl || PRESET_AVATARS[0]);
  const [phone, setPhone] = useState(member?.phone || '');
  const [email, setEmail] = useState(member?.email || '');
  const [cnic, setCnic] = useState(member?.cnic || '');
  const [gender, setGender] = useState<Member['gender']>(member?.gender || 'Male');
  const [dob, setDob] = useState(member?.dob || '1995-01-01');
  const [address, setAddress] = useState(member?.address || '');
  const [emergencyName, setEmergencyName] = useState(member?.emergencyContactName || '');
  const [emergencyPhone, setEmergencyPhone] = useState(member?.emergencyContactPhone || '');

  // Membership states
  const [planId, setPlanId] = useState(member?.planId || plans[0]?.id || '');
  const [status, setStatus] = useState<Member['status']>(member?.status || 'Active');
  const [startDate, setStartDate] = useState(member?.startDate || new Date().toISOString().split('T')[0]);
  const [expiryDate, setExpiryDate] = useState(member?.expiryDate || '');
  const [branchId, setBranchId] = useState(member?.branchId || branches[0]?.id || '');
  const [assignedTrainerId, setAssignedTrainerId] = useState(member?.assignedTrainerId || '');

  // Health states
  const [heightCm, setHeightCm] = useState<number>(member?.heightCm || 175);
  const [weightKg, setWeightKg] = useState<number>(member?.weightKg || 75);
  const [medicalConditions, setMedicalConditions] = useState(member?.medicalConditions || '');
  const [selectedGoals, setSelectedGoals] = useState<string[]>(member?.fitnessGoals || ['Muscle Gain']);

  // Auto calculate expiry date when plan or start date changes (if not editing with custom expiry)
  useEffect(() => {
    if (!member) {
      const selectedPlan = plans.find(p => p.id === planId);
      const months = selectedPlan?.durationMonths || 1;
      const start = new Date(startDate);
      start.setMonth(start.getMonth() + months);
      setExpiryDate(start.toISOString().split('T')[0]);
    }
  }, [planId, startDate, plans, member]);

  // Real-time BMI calculation
  const { bmi, category: bmiCategory } = calculateBMI(weightKg, heightCm);

  const toggleGoal = (goal: string) => {
    if (selectedGoals.includes(goal)) {
      setSelectedGoals(selectedGoals.filter(g => g !== goal));
    } else {
      setSelectedGoals([...selectedGoals, goal]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) {
      alert('Full Name and Phone Number are required!');
      return;
    }

    const selectedPlan = plans.find(p => p.id === planId);
    const planName = selectedPlan?.name || 'Standard Plan';

    if (member) {
      // Update existing
      updateMember(member.id, {
        fullName,
        avatarUrl,
        phone,
        email,
        cnic,
        gender,
        dob,
        address,
        emergencyContactName: emergencyName,
        emergencyContactPhone: emergencyPhone,
        planId,
        planName,
        startDate,
        expiryDate,
        status,
        branchId,
        assignedTrainerId: assignedTrainerId || undefined,
        heightCm,
        weightKg,
        medicalConditions,
        fitnessGoals: selectedGoals
      });
      onSuccess({
        ...member,
        fullName,
        avatarUrl,
        phone,
        email,
        cnic,
        gender,
        dob,
        address,
        emergencyContactName: emergencyName,
        emergencyContactPhone: emergencyPhone,
        planId,
        planName,
        startDate,
        expiryDate,
        status,
        branchId,
        assignedTrainerId: assignedTrainerId || undefined,
        heightCm,
        weightKg,
        bmi,
        bmiCategory,
        medicalConditions,
        fitnessGoals: selectedGoals
      });
    } else {
      // Add new member
      const created = addMember({
        fullName,
        avatarUrl,
        phone,
        email,
        cnic,
        gender,
        dob,
        address,
        emergencyContactName: emergencyName,
        emergencyContactPhone: emergencyPhone,
        planId,
        planName,
        startDate,
        expiryDate,
        status,
        branchId,
        assignedTrainerId: assignedTrainerId || undefined,
        heightCm,
        weightKg,
        medicalConditions,
        fitnessGoals: selectedGoals
      });
      onSuccess(created);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="p-5 border-b border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-500 flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-neutral-900 dark:text-white">
                {member ? `Edit Member - ${member.fullName}` : 'Register New Gym Member'}
              </h3>
              <p className="text-xs text-neutral-500">
                {member ? `Member ID: ${member.id}` : 'Fill in profile, membership tier, and body metrics'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-600 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab navigation */}
        <div className="flex border-b border-neutral-100 dark:border-neutral-800 px-5 pt-2 bg-neutral-50/50 dark:bg-neutral-850/50">
          <button
            type="button"
            onClick={() => setActiveTab('basic')}
            className={`flex items-center space-x-2 py-2.5 px-4 text-xs font-bold border-b-2 transition-all ${
              activeTab === 'basic'
                ? 'border-rose-600 text-rose-600 dark:text-rose-400'
                : 'border-transparent text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>1. Personal Info</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('membership')}
            className={`flex items-center space-x-2 py-2.5 px-4 text-xs font-bold border-b-2 transition-all ${
              activeTab === 'membership'
                ? 'border-rose-600 text-rose-600 dark:text-rose-400'
                : 'border-transparent text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>2. Membership & Plan</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('health')}
            className={`flex items-center space-x-2 py-2.5 px-4 text-xs font-bold border-b-2 transition-all ${
              activeTab === 'health'
                ? 'border-rose-600 text-rose-600 dark:text-rose-400'
                : 'border-transparent text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            <HeartPulse className="w-3.5 h-3.5" />
            <span>3. Health & BMI ({bmi})</span>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-4">
          
          {/* TAB 1: BASIC PERSONAL INFO */}
          {activeTab === 'basic' && (
            <div className="space-y-4 animate-fade-in">
              
              {/* Photo selector */}
              <div>
                <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-2">
                  Member Photo
                </label>
                <div className="flex items-center space-x-3 mb-2">
                  <img
                    src={avatarUrl}
                    alt="Preview"
                    className="w-14 h-14 rounded-2xl object-cover border-2 border-rose-500 shadow-md flex-shrink-0"
                  />
                  <div className="flex-1">
                    <input
                      type="url"
                      value={avatarUrl}
                      onChange={e => setAvatarUrl(e.target.value)}
                      placeholder="Paste image URL or pick preset below"
                      className="w-full text-xs px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-1 focus:ring-rose-500"
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] text-neutral-400">Presets:</span>
                  {PRESET_AVATARS.map((url, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setAvatarUrl(url)}
                      className={`w-7 h-7 rounded-lg overflow-hidden border transition-all ${
                        avatarUrl === url ? 'ring-2 ring-rose-500 scale-105' : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={url} alt={`Preset ${i}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    placeholder="e.g. Alexander Wright"
                    className="w-full text-xs px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-1 focus:ring-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Phone Number (WhatsApp) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="e.g. +1 555-234-9811"
                    className="w-full text-xs px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-1 focus:ring-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="member@example.com"
                    className="w-full text-xs px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-1 focus:ring-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    National ID / CNIC
                  </label>
                  <input
                    type="text"
                    value={cnic}
                    onChange={e => setCnic(e.target.value)}
                    placeholder="e.g. 42101-9872145-1"
                    className="w-full text-xs px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-1 focus:ring-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Gender
                  </label>
                  <select
                    value={gender}
                    onChange={e => setGender(e.target.value as Member['gender'])}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-1 focus:ring-rose-500"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    value={dob}
                    onChange={e => setDob(e.target.value)}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-1 focus:ring-rose-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                  Residential Address
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                  placeholder="Street, Building, Sector, City"
                  className="w-full text-xs px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-1 focus:ring-rose-500"
                />
              </div>

              {/* Emergency Contact */}
              <div className="p-3 bg-neutral-50 dark:bg-neutral-800/60 rounded-2xl border border-neutral-200 dark:border-neutral-700 space-y-2">
                <div className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                  Emergency Contact Details
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <input
                      type="text"
                      value={emergencyName}
                      onChange={e => setEmergencyName(e.target.value)}
                      placeholder="Contact Name & Relation (e.g. Father)"
                      className="w-full text-xs px-3 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      value={emergencyPhone}
                      onChange={e => setEmergencyPhone(e.target.value)}
                      placeholder="Emergency Contact Phone"
                      className="w-full text-xs px-3 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none"
                    />
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: MEMBERSHIP & PLAN */}
          {activeTab === 'membership' && (
            <div className="space-y-4 animate-fade-in">
              
              <div>
                <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1.5">
                  Select Membership Tier *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {plans.map(p => (
                    <div
                      key={p.id}
                      onClick={() => setPlanId(p.id)}
                      className={`p-3 rounded-2xl border transition-all cursor-pointer ${
                        planId === p.id
                          ? 'border-rose-500 bg-rose-500/10 dark:bg-rose-500/20 shadow-sm'
                          : 'border-neutral-200 dark:border-neutral-800 hover:border-neutral-400'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-neutral-900 dark:text-white">
                          {p.name}
                        </span>
                        {planId === p.id && <Check className="w-4 h-4 text-rose-500" />}
                      </div>
                      <div className="text-xs font-black text-rose-500 mt-1">
                        ${p.monthlyFee} <span className="text-[10px] font-normal text-neutral-500">/ {p.durationMonths} mo</span>
                      </div>
                      <div className="text-[10px] text-neutral-500 mt-1 truncate">
                        Admission fee: ${p.admissionFee}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={e => setStartDate(e.target.value)}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-1 focus:ring-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Expiry Date (Calculated)
                  </label>
                  <input
                    type="date"
                    value={expiryDate}
                    onChange={e => setExpiryDate(e.target.value)}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-1 focus:ring-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Membership Status
                  </label>
                  <select
                    value={status}
                    onChange={e => setStatus(e.target.value as Member['status'])}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-1 focus:ring-rose-500"
                  >
                    <option value="Active">Active</option>
                    <option value="Expired">Expired</option>
                    <option value="Frozen">Frozen</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Assigned Gym Branch
                  </label>
                  <select
                    value={branchId}
                    onChange={e => setBranchId(e.target.value)}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-1 focus:ring-rose-500"
                  >
                    {branches.map(b => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Assigned Personal Trainer
                  </label>
                  <select
                    value={assignedTrainerId}
                    onChange={e => setAssignedTrainerId(e.target.value)}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-1 focus:ring-rose-500"
                  >
                    <option value="">No Personal Trainer (Floor Member)</option>
                    {trainers.map(t => (
                      <option key={t.id} value={t.id}>
                        {t.fullName} - {t.specialty}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: HEALTH & BMI */}
          {activeTab === 'health' && (
            <div className="space-y-4 animate-fade-in">
              
              {/* BMI Live Display Banner */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-neutral-900 to-neutral-800 text-white flex items-center justify-between shadow-md">
                <div>
                  <div className="text-[10px] uppercase font-bold tracking-wider text-neutral-400">
                    Calculated Body Mass Index (BMI)
                  </div>
                  <div className="text-3xl font-extrabold text-white mt-0.5">
                    {bmi || 0}
                  </div>
                  <div className="text-xs font-semibold text-rose-400 mt-0.5">
                    Category: {bmiCategory}
                  </div>
                </div>
                <div className="text-right text-xs text-neutral-400 max-w-[200px]">
                  Optimal Range: 18.5 – 24.9. Used for personalized training routines.
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Height (in Centimeters)
                  </label>
                  <input
                    type="number"
                    value={heightCm}
                    onChange={e => setHeightCm(Number(e.target.value))}
                    min={100}
                    max={250}
                    placeholder="e.g. 175"
                    className="w-full text-xs px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-1 focus:ring-rose-500 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Current Weight (in Kilograms)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={weightKg}
                    onChange={e => setWeightKg(Number(e.target.value))}
                    min={30}
                    max={250}
                    placeholder="e.g. 78.5"
                    className="w-full text-xs px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-1 focus:ring-rose-500 font-mono"
                  />
                </div>
              </div>

              {/* Fitness Goals */}
              <div>
                <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-2">
                  Fitness & Physique Goals (Click to toggle)
                </label>
                <div className="flex flex-wrap gap-2">
                  {GOAL_OPTIONS.map(g => {
                    const isSelected = selectedGoals.includes(g);
                    return (
                      <button
                        key={g}
                        type="button"
                        onClick={() => toggleGoal(g)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                          isSelected
                            ? 'bg-rose-600 text-white shadow-sm'
                            : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700'
                        }`}
                      >
                        {isSelected ? '✓ ' : '+ '}
                        {g}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Medical notes */}
              <div>
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                  Health & Medical Notes / Past Injuries
                </label>
                <textarea
                  rows={2}
                  value={medicalConditions}
                  onChange={e => setMedicalConditions(e.target.value)}
                  placeholder="e.g. Lower back stiffness, asthma, knee surgery in 2023, high blood pressure"
                  className="w-full text-xs px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-1 focus:ring-rose-500"
                />
              </div>

            </div>
          )}

          {/* Form Footer */}
          <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
            <div className="text-[11px] text-neutral-400">
              {activeTab === 'basic' ? 'Step 1 of 3' : activeTab === 'membership' ? 'Step 2 of 3' : 'Step 3 of 3'}
            </div>

            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold rounded-xl border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              >
                Cancel
              </button>

              {activeTab !== 'health' ? (
                <button
                  type="button"
                  onClick={() => setActiveTab(activeTab === 'basic' ? 'membership' : 'health')}
                  className="px-4 py-2 text-xs font-bold rounded-xl bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 hover:opacity-90 transition-opacity"
                >
                  Continue →
                </button>
              ) : (
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold rounded-xl bg-rose-600 hover:bg-rose-500 text-white shadow-md shadow-rose-600/30 transition-all hover:scale-105 active:scale-95"
                >
                  {member ? 'Save Changes' : 'Complete Registration'}
                </button>
              )}
            </div>
          </div>

        </form>

      </div>
    </div>
  );
};
