export type UserRole = 'admin' | 'staff' | 'trainer' | 'member';

export type MembershipStatus = 'Active' | 'Expired' | 'Frozen' | 'Cancelled' | 'Pending';

export type PaymentMethod = 'Cash' | 'Credit/Debit Card' | 'Bank Transfer' | 'EasyPaisa/JazzCash' | 'Online Gateway';

export type PaymentStatus = 'Paid' | 'Partial' | 'Unpaid';

export interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  isMain: boolean;
}

export interface MembershipPlan {
  id: string;
  name: string;
  durationMonths: number;
  admissionFee: number;
  monthlyFee: number;
  features: string[];
  isPopular?: boolean;
  color: string;
  description: string;
}

export interface PromoCode {
  id: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  validUntil: string;
  isActive: boolean;
}

export interface Member {
  id: string; // e.g. "GYM-1001"
  fullName: string;
  avatarUrl: string;
  phone: string;
  email: string;
  cnic: string; // National ID
  gender: 'Male' | 'Female' | 'Other';
  dob: string;
  address: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  
  // Membership
  planId: string;
  planName: string;
  startDate: string;
  expiryDate: string;
  status: MembershipStatus;
  branchId: string;
  assignedTrainerId?: string;
  joinDate: string;
  freezeStartDate?: string;
  freezeEndDate?: string;
  freezeReason?: string;

  // Health & Body Metrics
  heightCm: number;
  weightKg: number;
  bmi: number;
  bmiCategory: string;
  medicalConditions?: string;
  fitnessGoals: string[]; // e.g., ["Weight Loss", "Muscle Gain"]
  
  // Outstanding Balance
  totalBilled: number;
  totalPaid: number;
  balanceDue: number;
}

export interface PaymentRecord {
  id: string; // e.g. "INV-9281"
  memberId: string;
  memberName: string;
  memberPhone: string;
  planName: string;
  date: string;
  amount: number;
  discountApplied: number;
  totalAmount: number;
  amountPaid: number;
  balanceDue: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  collectedBy: string;
  notes?: string;
  branchId: string;
}

export interface ExpenseRecord {
  id: string;
  title: string;
  category: 'Rent' | 'Electricity & Utilities' | 'Staff Salaries' | 'Equipment' | 'Maintenance' | 'Marketing' | 'Supplements' | 'Other';
  amount: number;
  date: string;
  paymentMethod: PaymentMethod;
  recordedBy: string;
  notes?: string;
  branchId: string;
}

export interface AttendanceRecord {
  id: string;
  memberId: string;
  memberName: string;
  memberPhoto: string;
  memberStatus: MembershipStatus;
  planName: string;
  timestamp: string; // ISO or formatted
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  method: 'QR Code' | 'Manual ID' | 'Biometric';
  branchId: string;
}

export interface Trainer {
  id: string;
  fullName: string;
  photoUrl: string;
  specialty: string; // e.g., "Bodybuilding & Hypertrophy", "CrossFit & HIIT"
  certifications: string[];
  phone: string;
  email: string;
  experienceYears: number;
  rating: number;
  branchId: string;
  bio: string;
}

export interface FitnessClass {
  id: string;
  name: string;
  description: string;
  trainerId: string;
  trainerName: string;
  dayOfWeek: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  time: string;
  durationMinutes: number;
  capacity: number;
  bookedCount: number;
  bookedMemberIds: string[];
  room: string;
  level: 'All Levels' | 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  targetMuscle: string;
  restSeconds: number;
}

export interface WorkoutDay {
  dayName: string; // e.g., "Monday - Chest & Triceps"
  exercises: Exercise[];
}

export interface WorkoutPlan {
  id: string;
  memberId?: string;
  title: string;
  goal: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  days: WorkoutDay[];
  createdDate: string;
}

export interface Meal {
  mealName: string; // e.g. "Breakfast"
  time: string;
  items: string[];
  calories: number;
  proteinGrams: number;
  carbsGrams: number;
  fatsGrams: number;
}

export interface DietPlan {
  id: string;
  memberId?: string;
  title: string;
  dailyCalories: number;
  proteinGrams: number;
  carbsGrams: number;
  fatsGrams: number;
  waterLiters: number;
  meals: Meal[];
  instructions: string[];
  createdDate: string;
}

export interface BodyMeasurement {
  id: string;
  memberId: string;
  date: string;
  weightKg: number;
  bodyFatPercentage: number;
  chestCm: number;
  waistCm: number;
  armsCm: number;
  thighsCm: number;
  notes?: string;
}

export interface GymSettings {
  gymName: string;
  tagline: string;
  logoUrl: string;
  currencySymbol: string;
  currencyCode: string;
  taxRatePercent: number;
  phone: string;
  email: string;
  address: string;
  receiptHeader: string;
  receiptFooter: string;
  termsAndConditions: string;
  primaryColor: string;
  darkMode: boolean;
}
