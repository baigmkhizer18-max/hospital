import {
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

export const initialBranches: Branch[] = [
  {
    id: 'branch-1',
    name: 'IronPulse Downtown Flagship',
    address: '450 Grand Avenue, Suite 100, Financial District',
    phone: '+1 (555) 234-5678',
    isMain: true
  },
  {
    id: 'branch-2',
    name: 'IronPulse Westside Athletic Club',
    address: '88 Ocean Boulevard, West Beach',
    phone: '+1 (555) 876-5432',
    isMain: false
  },
  {
    id: 'branch-3',
    name: 'IronPulse North Hills Studio',
    address: '12 Uptown Galleria, North Hills',
    phone: '+1 (555) 998-1122',
    isMain: false
  }
];

export const initialPlans: MembershipPlan[] = [
  {
    id: 'plan-monthly',
    name: 'Standard Monthly',
    durationMonths: 1,
    admissionFee: 25,
    monthlyFee: 49,
    description: 'Perfect for beginners starting their fitness journey with full gym floor access.',
    features: [
      'Full Gym Floor & Free Weights Access',
      'Cardio & Machine Zone',
      'Locker Room & Steam Bath',
      'Free Mobile App Pass'
    ],
    color: 'from-blue-600 to-indigo-600',
    isPopular: false
  },
  {
    id: 'plan-quarterly',
    name: 'Quarterly Pro',
    durationMonths: 3,
    admissionFee: 20,
    monthlyFee: 129,
    description: 'Most popular option for serious lifters aiming for steady transformation.',
    features: [
      'All Standard Features Included',
      'Access to All 3 IronPulse Branches',
      'Unlimited Group Fitness Classes (HIIT, Yoga)',
      '1 Free 1-on-1 Personal Trainer Assessment',
      '10% Discount on Juice Bar & Supplements'
    ],
    color: 'from-amber-500 to-orange-600',
    isPopular: true
  },
  {
    id: 'plan-yearly',
    name: 'Annual VIP Elite',
    durationMonths: 12,
    admissionFee: 0,
    monthlyFee: 449,
    description: 'The ultimate all-inclusive fitness package with maximum savings and VIP perks.',
    features: [
      'Unlimited 24/7 Access to all Branches',
      '4 Free Personal Training Sessions',
      'Free Monthly Body Composition Scan (InBody)',
      'Dedicated VIP Locker & Towel Service',
      'Custom Workout & Nutrition Diet Plan',
      '15% Off Nutrition & Apparel Shop'
    ],
    color: 'from-emerald-500 to-teal-600',
    isPopular: false
  },
  {
    id: 'plan-student',
    name: 'Student & Youth Pass',
    durationMonths: 1,
    admissionFee: 15,
    monthlyFee: 35,
    description: 'Discounted access for students with valid university or college identification.',
    features: [
      'Off-Peak & Standard Hours Access (6am - 5pm)',
      'Gym Floor, Cardio & Functional Turf',
      'Free WiFi & Locker Access'
    ],
    color: 'from-purple-600 to-pink-600',
    isPopular: false
  }
];

export const initialPromoCodes: PromoCode[] = [
  {
    id: 'promo-1',
    code: 'WELCOME20',
    discountType: 'percentage',
    discountValue: 20,
    validUntil: '2026-12-31',
    isActive: true
  },
  {
    id: 'promo-2',
    code: 'FITNEWYEAR',
    discountType: 'fixed',
    discountValue: 25,
    validUntil: '2026-12-31',
    isActive: true
  },
  {
    id: 'promo-3',
    code: 'VIP50',
    discountType: 'percentage',
    discountValue: 50,
    validUntil: '2026-12-31',
    isActive: true
  }
];

export const initialTrainers: Trainer[] = [
  {
    id: 'trainer-1',
    fullName: 'Marcus "Titan" Vance',
    photoUrl: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=300&h=300&fit=crop&crop=faces',
    specialty: 'Hypertrophy & Strength Conditioning',
    certifications: ['CSCS Certified Strength Coach', 'NASM Master Trainer', 'CPR/AED Pro'],
    phone: '+1 (555) 781-9012',
    email: 'marcus@ironpulse.com',
    experienceYears: 9,
    rating: 4.9,
    branchId: 'branch-1',
    bio: 'Former collegiate powerlifting coach specializing in heavy compound lifts, hypertrophy progression, and postural correction.'
  },
  {
    id: 'trainer-2',
    fullName: 'Elena Rostova',
    photoUrl: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=300&h=300&fit=crop&crop=faces',
    specialty: 'Functional Fitness, HIIT & Calisthenics',
    certifications: ['CrossFit Level 2 Coach', 'ACE Certified Personal Trainer', 'Precision Nutrition L1'],
    phone: '+1 (555) 654-3210',
    email: 'elena@ironpulse.com',
    experienceYears: 7,
    rating: 4.95,
    branchId: 'branch-1',
    bio: 'High-energy coach focusing on metabolic conditioning, agility, bodyweight mastery, and functional athletic performance.'
  },
  {
    id: 'trainer-3',
    fullName: 'David Kalu',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop&crop=faces',
    specialty: 'Mobility, Yoga & Athletic Recovery',
    certifications: ['RYT 500 Yoga Alliance', 'FMS Functional Movement Specialist'],
    phone: '+1 (555) 432-1098',
    email: 'david@ironpulse.com',
    experienceYears: 6,
    rating: 4.88,
    branchId: 'branch-2',
    bio: 'Dedicated to injury prevention, spinal decompression, active flexibility, and mind-body restoration for lifters.'
  },
  {
    id: 'trainer-4',
    fullName: 'Sarah Jenkins',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=faces',
    specialty: 'Fat Loss & Female Strength Transformation',
    certifications: ['ISSA Master Fitness Trainer', 'Pre/Post Natal Fitness Certified'],
    phone: '+1 (555) 321-9876',
    email: 'sarah@ironpulse.com',
    experienceYears: 8,
    rating: 4.92,
    branchId: 'branch-3',
    bio: 'Passionate about empowering women through progressive barbell training, sustainable nutrition, and confidence building.'
  }
];

export const initialClasses: FitnessClass[] = [
  {
    id: 'class-1',
    name: 'Morning HIIT Inferno',
    description: 'High intensity interval training with kettlebells, battle ropes, and assault bikes to jumpstart your metabolism.',
    trainerId: 'trainer-2',
    trainerName: 'Elena Rostova',
    dayOfWeek: 'Monday',
    time: '07:00 AM',
    durationMinutes: 45,
    capacity: 20,
    bookedCount: 16,
    bookedMemberIds: ['GYM-1001', 'GYM-1002', 'GYM-1005'],
    room: 'Studio A - Functional Zone',
    level: 'All Levels'
  },
  {
    id: 'class-2',
    name: 'Powerlifting Heavy Barbell Club',
    description: 'Technical mastery of squat, bench press, and deadlift with tailored form feedback and periodized volume.',
    trainerId: 'trainer-1',
    trainerName: 'Marcus "Titan" Vance',
    dayOfWeek: 'Tuesday',
    time: '06:00 PM',
    durationMinutes: 60,
    capacity: 12,
    bookedCount: 11,
    bookedMemberIds: ['GYM-1003', 'GYM-1007'],
    room: 'Main Weight Room - Platforms',
    level: 'Intermediate'
  },
  {
    id: 'class-3',
    name: 'Vinyasa Flow & Deep Mobility',
    description: 'Soothing yet challenging yoga flow designed to release tight hip flexors, hamstrings, and lower back tension.',
    trainerId: 'trainer-3',
    trainerName: 'David Kalu',
    dayOfWeek: 'Wednesday',
    time: '08:00 AM',
    durationMinutes: 50,
    capacity: 25,
    bookedCount: 19,
    bookedMemberIds: ['GYM-1004', 'GYM-1008'],
    room: 'Zen Studio B',
    level: 'All Levels'
  },
  {
    id: 'class-4',
    name: 'Cardio Kickboxing & Core',
    description: 'Punch, kick, and sweat to high bpm beats. Excellent calorie burn paired with deep abdominal core conditioning.',
    trainerId: 'trainer-4',
    trainerName: 'Sarah Jenkins',
    dayOfWeek: 'Thursday',
    time: '06:30 PM',
    durationMinutes: 45,
    capacity: 18,
    bookedCount: 14,
    bookedMemberIds: ['GYM-1001', 'GYM-1006'],
    room: 'Studio A',
    level: 'All Levels'
  },
  {
    id: 'class-5',
    name: 'Weekend Hero WOD Challenge',
    description: 'Team and individual workout of the day. Test your endurance, mental grit, and celebrate with fellow members.',
    trainerId: 'trainer-2',
    trainerName: 'Elena Rostova',
    dayOfWeek: 'Saturday',
    time: '10:00 AM',
    durationMinutes: 60,
    capacity: 30,
    bookedCount: 26,
    bookedMemberIds: ['GYM-1002', 'GYM-1003', 'GYM-1009'],
    room: 'CrossFit Rig Zone',
    level: 'Advanced'
  }
];

export const initialMembers: Member[] = [
  {
    id: 'GYM-1001',
    fullName: 'Alexander Wright',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces',
    phone: '+1 (555) 234-9811',
    email: 'alex.wright@email.com',
    cnic: '42101-9872145-1',
    gender: 'Male',
    dob: '1994-05-14',
    address: '742 Evergreen Terrace, Sector 4',
    emergencyContactName: 'Clara Wright (Wife)',
    emergencyContactPhone: '+1 (555) 234-9812',
    planId: 'plan-quarterly',
    planName: 'Quarterly Pro',
    startDate: '2026-09-01',
    expiryDate: '2026-12-01',
    status: 'Active',
    branchId: 'branch-1',
    assignedTrainerId: 'trainer-1',
    joinDate: '2026-01-15',
    heightCm: 182,
    weightKg: 84.5,
    bmi: 25.5,
    bmiCategory: 'Overweight',
    fitnessGoals: ['Muscle Gain', 'Strength'],
    medicalConditions: 'Mild right shoulder impingement (under rehab)',
    totalBilled: 387,
    totalPaid: 387,
    balanceDue: 0
  },
  {
    id: 'GYM-1002',
    fullName: 'Sophia Martinez',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces',
    phone: '+1 (555) 871-3344',
    email: 'sophia.m@gmail.com',
    cnic: '42101-5541289-2',
    gender: 'Female',
    dob: '1998-11-20',
    address: '12 Marina Promenade, Apt 5B',
    emergencyContactName: 'Carlos Martinez (Father)',
    emergencyContactPhone: '+1 (555) 871-3349',
    planId: 'plan-yearly',
    planName: 'Annual VIP Elite',
    startDate: '2026-03-10',
    expiryDate: '2027-03-10',
    status: 'Active',
    branchId: 'branch-1',
    assignedTrainerId: 'trainer-4',
    joinDate: '2026-03-10',
    heightCm: 165,
    weightKg: 58.0,
    bmi: 21.3,
    bmiCategory: 'Normal Weight',
    fitnessGoals: ['Endurance', 'Flexibility', 'Body Toning'],
    medicalConditions: 'None',
    totalBilled: 449,
    totalPaid: 449,
    balanceDue: 0
  },
  {
    id: 'GYM-1003',
    fullName: 'Zain Malik',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces',
    phone: '+1 (555) 441-2099',
    email: 'zain.malik99@outlook.com',
    cnic: '35202-7718923-3',
    gender: 'Male',
    dob: '1996-03-12',
    address: '88 Clifton Block 5',
    emergencyContactName: 'Hamza Malik (Brother)',
    emergencyContactPhone: '+1 (555) 441-2098',
    planId: 'plan-monthly',
    planName: 'Standard Monthly',
    startDate: '2026-10-14',
    expiryDate: '2026-11-14', // Expiring in 5 days!
    status: 'Active',
    branchId: 'branch-1',
    assignedTrainerId: 'trainer-1',
    joinDate: '2026-08-14',
    heightCm: 178,
    weightKg: 79.0,
    bmi: 24.9,
    bmiCategory: 'Normal Weight',
    fitnessGoals: ['Strength', 'Chest Hypertrophy'],
    medicalConditions: 'None',
    totalBilled: 147,
    totalPaid: 100,
    balanceDue: 47 // Outstanding due!
  },
  {
    id: 'GYM-1004',
    fullName: 'Amina Tariq',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=faces',
    phone: '+1 (555) 902-3321',
    email: 'amina.t@health.org',
    cnic: '42201-4455667-4',
    gender: 'Female',
    dob: '1992-08-05',
    address: '402 Sunset Vista, Block 2',
    emergencyContactName: 'Tariq Mehmood (Husband)',
    emergencyContactPhone: '+1 (555) 902-3320',
    planId: 'plan-monthly',
    planName: 'Standard Monthly',
    startDate: '2026-10-10',
    expiryDate: '2026-11-10', // Expiring tomorrow!
    status: 'Active',
    branchId: 'branch-2',
    assignedTrainerId: 'trainer-3',
    joinDate: '2026-04-10',
    heightCm: 160,
    weightKg: 64.2,
    bmi: 25.1,
    bmiCategory: 'Overweight',
    fitnessGoals: ['Weight Loss', 'Mobility'],
    medicalConditions: 'Mild asthma (inhaler kept in gym bag)',
    totalBilled: 196,
    totalPaid: 196,
    balanceDue: 0
  },
  {
    id: 'GYM-1005',
    fullName: 'Bilal Khan',
    avatarUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&h=150&fit=crop&crop=faces',
    phone: '+1 (555) 765-8899',
    email: 'bilal.khan.pk@gmail.com',
    cnic: '37405-1234567-5',
    gender: 'Male',
    dob: '1995-02-18',
    address: '15 F-7 Markaz, Blue Area',
    emergencyContactName: 'Nasir Khan (Father)',
    emergencyContactPhone: '+1 (555) 765-8890',
    planId: 'plan-quarterly',
    planName: 'Quarterly Pro',
    startDate: '2026-06-01',
    expiryDate: '2026-09-01', // Expired!
    status: 'Expired',
    branchId: 'branch-1',
    assignedTrainerId: 'trainer-2',
    joinDate: '2026-03-01',
    heightCm: 175,
    weightKg: 82.0,
    bmi: 26.8,
    bmiCategory: 'Overweight',
    fitnessGoals: ['Fat Loss', 'Agility'],
    medicalConditions: 'None',
    totalBilled: 278,
    totalPaid: 250,
    balanceDue: 28
  },
  {
    id: 'GYM-1006',
    fullName: 'Jessica Taylor',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=faces',
    phone: '+1 (555) 321-4567',
    email: 'jess.taylor@studio.com',
    cnic: '42101-8899001-6',
    gender: 'Female',
    dob: '1997-07-25',
    address: '500 Central Park West',
    emergencyContactName: 'Mark Taylor (Brother)',
    emergencyContactPhone: '+1 (555) 321-4568',
    planId: 'plan-quarterly',
    planName: 'Quarterly Pro',
    startDate: '2026-08-15',
    expiryDate: '2026-11-25', // Frozen
    status: 'Frozen',
    freezeStartDate: '2026-10-20',
    freezeEndDate: '2026-11-20',
    freezeReason: 'Travelling abroad for business trip (1 month freeze requested)',
    branchId: 'branch-2',
    assignedTrainerId: 'trainer-4',
    joinDate: '2026-05-15',
    heightCm: 168,
    weightKg: 61.5,
    bmi: 21.8,
    bmiCategory: 'Normal Weight',
    fitnessGoals: ['Core Strength', 'Glute Hypertrophy'],
    medicalConditions: 'None',
    totalBilled: 258,
    totalPaid: 258,
    balanceDue: 0
  },
  {
    id: 'GYM-1007',
    fullName: 'Omar Siddiqui',
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=faces',
    phone: '+1 (555) 912-7788',
    email: 'omar.siddiqui@techcorp.io',
    cnic: '42301-1122334-7',
    gender: 'Male',
    dob: '1991-10-30',
    address: '77 DHA Phase 6, Khayaban-e-Ittehad',
    emergencyContactName: 'Fatima Siddiqui (Mother)',
    emergencyContactPhone: '+1 (555) 912-7789',
    planId: 'plan-yearly',
    planName: 'Annual VIP Elite',
    startDate: '2026-01-05',
    expiryDate: '2027-01-05',
    status: 'Active',
    branchId: 'branch-1',
    assignedTrainerId: 'trainer-1',
    joinDate: '2025-01-05',
    heightCm: 185,
    weightKg: 91.0,
    bmi: 26.6,
    bmiCategory: 'Overweight',
    fitnessGoals: ['Heavy Deadlift 220kg', 'Cardiovascular Health'],
    medicalConditions: 'None',
    totalBilled: 898,
    totalPaid: 898,
    balanceDue: 0
  },
  {
    id: 'GYM-1008',
    fullName: 'Rana Hammad',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=faces',
    phone: '+1 (555) 601-2244',
    email: 'rana.hammad@law.com',
    cnic: '35201-9988776-8',
    gender: 'Male',
    dob: '1988-04-12',
    address: 'Suite 300, Judicial Colony',
    emergencyContactName: 'Shahid Rana (Brother)',
    emergencyContactPhone: '+1 (555) 601-2245',
    planId: 'plan-student',
    planName: 'Student & Youth Pass',
    startDate: '2026-10-12',
    expiryDate: '2026-11-12', // Expiring in 3 days!
    status: 'Active',
    branchId: 'branch-3',
    assignedTrainerId: 'trainer-2',
    joinDate: '2026-09-12',
    heightCm: 172,
    weightKg: 70.5,
    bmi: 23.8,
    bmiCategory: 'Normal Weight',
    fitnessGoals: ['Six Pack Abs', 'Stamina'],
    medicalConditions: 'None',
    totalBilled: 85,
    totalPaid: 50,
    balanceDue: 35
  },
  {
    id: 'GYM-1009',
    fullName: 'Emma Watson-Chen',
    avatarUrl: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&h=150&fit=crop&crop=faces',
    phone: '+1 (555) 777-3311',
    email: 'emma.chen@design.org',
    cnic: '42201-7788990-9',
    gender: 'Female',
    dob: '1999-01-19',
    address: '90 North Broadway, Loft 4',
    emergencyContactName: 'Liam Chen (Spouse)',
    emergencyContactPhone: '+1 (555) 777-3312',
    planId: 'plan-quarterly',
    planName: 'Quarterly Pro',
    startDate: '2026-07-20',
    expiryDate: '2026-10-20', // Expired
    status: 'Expired',
    branchId: 'branch-1',
    assignedTrainerId: 'trainer-3',
    joinDate: '2026-04-20',
    heightCm: 162,
    weightKg: 54.0,
    bmi: 20.6,
    bmiCategory: 'Normal Weight',
    fitnessGoals: ['Postural Alignment', 'Yoga Mastery'],
    medicalConditions: 'None',
    totalBilled: 258,
    totalPaid: 258,
    balanceDue: 0
  },
  {
    id: 'GYM-1010',
    fullName: 'Kashif Mehmood',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces',
    phone: '+1 (555) 888-1234',
    email: 'kashif.m@logistics.net',
    cnic: '42101-3344556-0',
    gender: 'Male',
    dob: '1985-09-14',
    address: 'Industrial Area Sector 12',
    emergencyContactName: 'Zubair Mehmood (Cousin)',
    emergencyContactPhone: '+1 (555) 888-1235',
    planId: 'plan-yearly',
    planName: 'Annual VIP Elite',
    startDate: '2026-02-01',
    expiryDate: '2027-02-01',
    status: 'Active',
    branchId: 'branch-1',
    assignedTrainerId: 'trainer-1',
    joinDate: '2026-02-01',
    heightCm: 176,
    weightKg: 85.0,
    bmi: 27.4,
    bmiCategory: 'Overweight',
    fitnessGoals: ['Cardiovascular Health', 'Weight Management'],
    medicalConditions: 'High blood pressure (monitored)',
    totalBilled: 449,
    totalPaid: 449,
    balanceDue: 0
  }
];

export const initialPayments: PaymentRecord[] = [
  {
    id: 'INV-2026-001',
    memberId: 'GYM-1007',
    memberName: 'Omar Siddiqui',
    memberPhone: '+1 (555) 912-7788',
    planName: 'Annual VIP Elite',
    date: '2026-11-08',
    amount: 449,
    discountApplied: 0,
    totalAmount: 449,
    amountPaid: 449,
    balanceDue: 0,
    paymentMethod: 'Credit/Debit Card',
    paymentStatus: 'Paid',
    collectedBy: 'Receptionist Sarah',
    notes: 'Annual VIP renewal upfront with credit card',
    branchId: 'branch-1'
  },
  {
    id: 'INV-2026-002',
    memberId: 'GYM-1001',
    memberName: 'Alexander Wright',
    memberPhone: '+1 (555) 234-9811',
    planName: 'Quarterly Pro',
    date: '2026-11-07',
    amount: 149,
    discountApplied: 20, // WELCOME20
    totalAmount: 129,
    amountPaid: 129,
    balanceDue: 0,
    paymentMethod: 'Cash',
    paymentStatus: 'Paid',
    collectedBy: 'Manager Ali',
    notes: 'Paid in cash with coupon WELCOME20 applied',
    branchId: 'branch-1'
  },
  {
    id: 'INV-2026-003',
    memberId: 'GYM-1003',
    memberName: 'Zain Malik',
    memberPhone: '+1 (555) 441-2099',
    planName: 'Standard Monthly',
    date: '2026-11-05',
    amount: 74,
    discountApplied: 0,
    totalAmount: 74,
    amountPaid: 27,
    balanceDue: 47,
    paymentMethod: 'EasyPaisa/JazzCash',
    paymentStatus: 'Partial',
    collectedBy: 'Receptionist Sarah',
    notes: 'Partial deposit paid, balance to be cleared by 15th',
    branchId: 'branch-1'
  },
  {
    id: 'INV-2026-004',
    memberId: 'GYM-1002',
    memberName: 'Sophia Martinez',
    memberPhone: '+1 (555) 871-3344',
    planName: 'Annual VIP Elite',
    date: '2026-11-04',
    amount: 449,
    discountApplied: 0,
    totalAmount: 449,
    amountPaid: 449,
    balanceDue: 0,
    paymentMethod: 'Bank Transfer',
    paymentStatus: 'Paid',
    collectedBy: 'Admin Farhan',
    notes: 'Wire transfer confirmed via Bank Alfalah',
    branchId: 'branch-1'
  },
  {
    id: 'INV-2026-005',
    memberId: 'GYM-1008',
    memberName: 'Rana Hammad',
    memberPhone: '+1 (555) 601-2244',
    planName: 'Student & Youth Pass',
    date: '2026-11-02',
    amount: 50,
    discountApplied: 0,
    totalAmount: 50,
    amountPaid: 15,
    balanceDue: 35,
    paymentMethod: 'Cash',
    paymentStatus: 'Partial',
    collectedBy: 'Receptionist Sarah',
    notes: 'Admission partial payment',
    branchId: 'branch-3'
  },
  {
    id: 'INV-2026-006',
    memberId: 'GYM-1004',
    memberName: 'Amina Tariq',
    memberPhone: '+1 (555) 902-3321',
    planName: 'Standard Monthly',
    date: '2026-10-10',
    amount: 74,
    discountApplied: 0,
    totalAmount: 74,
    amountPaid: 74,
    balanceDue: 0,
    paymentMethod: 'Credit/Debit Card',
    paymentStatus: 'Paid',
    collectedBy: 'Manager Ali',
    notes: 'Monthly pass auto-renewal',
    branchId: 'branch-2'
  }
];

export const initialExpenses: ExpenseRecord[] = [
  {
    id: 'EXP-101',
    title: 'Monthly Facility Lease - Downtown Branch',
    category: 'Rent',
    amount: 3200,
    date: '2026-11-01',
    paymentMethod: 'Bank Transfer',
    recordedBy: 'Admin Farhan',
    notes: 'Paid to Apex Commercial Plaza Ltd',
    branchId: 'branch-1'
  },
  {
    id: 'EXP-102',
    title: 'Electricity & HVAC Utilities Bill',
    category: 'Electricity & Utilities',
    amount: 840,
    date: '2026-11-03',
    paymentMethod: 'Bank Transfer',
    recordedBy: 'Admin Farhan',
    notes: 'High commercial AC and sauna usage bill',
    branchId: 'branch-1'
  },
  {
    id: 'EXP-103',
    title: 'Staff & Personal Trainers Monthly Payroll',
    category: 'Staff Salaries',
    amount: 4500,
    date: '2026-11-01',
    paymentMethod: 'Bank Transfer',
    recordedBy: 'Admin Farhan',
    notes: 'Salaries for 4 trainers + 2 receptionists + cleaning crew',
    branchId: 'branch-1'
  },
  {
    id: 'EXP-104',
    title: 'New Olympic Bumper Plates & Cable Replacement',
    category: 'Equipment',
    amount: 650,
    date: '2026-11-05',
    paymentMethod: 'Credit/Debit Card',
    recordedBy: 'Manager Ali',
    notes: '4x 20kg bumper plates and steel cable for lat pulldown station',
    branchId: 'branch-1'
  },
  {
    id: 'EXP-105',
    title: 'Whey Protein & Pre-Workout Bar Restock',
    category: 'Supplements',
    amount: 380,
    date: '2026-11-06',
    paymentMethod: 'Cash',
    recordedBy: 'Manager Ali',
    notes: 'Stocked 24 tubs of Optimum Nutrition Gold Standard for juice bar',
    branchId: 'branch-1'
  },
  {
    id: 'EXP-106',
    title: 'Instagram & Facebook Ads Campaign',
    category: 'Marketing',
    amount: 250,
    date: '2026-11-04',
    paymentMethod: 'Credit/Debit Card',
    recordedBy: 'Admin Farhan',
    notes: 'Local geo-targeted lead generation campaign',
    branchId: 'branch-1'
  }
];

export const initialAttendance: AttendanceRecord[] = [
  {
    id: 'ATT-901',
    memberId: 'GYM-1001',
    memberName: 'Alexander Wright',
    memberPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces',
    memberStatus: 'Active',
    planName: 'Quarterly Pro',
    timestamp: '2026-11-09T06:30:15',
    date: '2026-11-09',
    time: '06:30 AM',
    method: 'QR Code',
    branchId: 'branch-1'
  },
  {
    id: 'ATT-902',
    memberId: 'GYM-1002',
    memberName: 'Sophia Martinez',
    memberPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces',
    memberStatus: 'Active',
    planName: 'Annual VIP Elite',
    timestamp: '2026-11-09T07:15:00',
    date: '2026-11-09',
    time: '07:15 AM',
    method: 'QR Code',
    branchId: 'branch-1'
  },
  {
    id: 'ATT-903',
    memberId: 'GYM-1007',
    memberName: 'Omar Siddiqui',
    memberPhoto: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=faces',
    memberStatus: 'Active',
    planName: 'Annual VIP Elite',
    timestamp: '2026-11-09T08:00:22',
    date: '2026-11-09',
    time: '08:00 AM',
    method: 'Manual ID',
    branchId: 'branch-1'
  },
  {
    id: 'ATT-904',
    memberId: 'GYM-1010',
    memberName: 'Kashif Mehmood',
    memberPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces',
    memberStatus: 'Active',
    planName: 'Annual VIP Elite',
    timestamp: '2026-11-09T09:45:10',
    date: '2026-11-09',
    time: '09:45 AM',
    method: 'QR Code',
    branchId: 'branch-1'
  },
  {
    id: 'ATT-905',
    memberId: 'GYM-1004',
    memberName: 'Amina Tariq',
    memberPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=faces',
    memberStatus: 'Active',
    planName: 'Standard Monthly',
    timestamp: '2026-11-09T10:10:45',
    date: '2026-11-09',
    time: '10:10 AM',
    method: 'QR Code',
    branchId: 'branch-2'
  }
];

export const initialWorkoutPlans: WorkoutPlan[] = [
  {
    id: 'workout-1',
    memberId: 'GYM-1001',
    title: 'Hypertrophy 4-Day Push-Pull-Legs Protocol',
    goal: 'Muscle Growth & Shoulder Rehabilitation',
    difficulty: 'Intermediate',
    createdDate: '2026-10-01',
    days: [
      {
        dayName: 'Day 1: Heavy Chest & Triceps (Push A)',
        exercises: [
          { name: 'Incline Barbell Bench Press', sets: 4, reps: '8-10', targetMuscle: 'Upper Chest', restSeconds: 90 },
          { name: 'Flat Dumbbell Press', sets: 3, reps: '10-12', targetMuscle: 'Mid Chest', restSeconds: 75 },
          { name: 'Cable Chest Flyes (Low to High)', sets: 3, reps: '12-15', targetMuscle: 'Chest Squeeze', restSeconds: 60 },
          { name: 'Overhead Rope Tricep Extension', sets: 4, reps: '12-15', targetMuscle: 'Triceps Long Head', restSeconds: 60 },
          { name: 'Dips (Weighted or Assisted)', sets: 3, reps: 'To Failure', targetMuscle: 'Chest & Triceps', restSeconds: 60 }
        ]
      },
      {
        dayName: 'Day 2: Back & Biceps (Pull A)',
        exercises: [
          { name: 'Conventional Deadlift', sets: 3, reps: '5', targetMuscle: 'Posterior Chain', restSeconds: 120 },
          { name: 'Chest Supported T-Bar Row', sets: 4, reps: '8-10', targetMuscle: 'Upper Lats & Rhomboids', restSeconds: 90 },
          { name: 'Neutral Grip Lat Pulldown', sets: 3, reps: '10-12', targetMuscle: 'Lats Width', restSeconds: 75 },
          { name: 'Incline Dumbbell Bicep Curl', sets: 3, reps: '10-12', targetMuscle: 'Biceps Long Head', restSeconds: 60 },
          { name: 'Face Pulls with External Rotation', sets: 4, reps: '15-20', targetMuscle: 'Rear Delts & Rotator Cuff', restSeconds: 45 }
        ]
      },
      {
        dayName: 'Day 3: Quads, Hamstrings & Calves (Legs)',
        exercises: [
          { name: 'Barbell Back Squat', sets: 4, reps: '6-8', targetMuscle: 'Quads & Glutes', restSeconds: 120 },
          { name: 'Romanian Deadlift (Dumbbells)', sets: 3, reps: '8-10', targetMuscle: 'Hamstrings & Glutes', restSeconds: 90 },
          { name: 'Bulgarian Split Squats', sets: 3, reps: '10/leg', targetMuscle: 'Quads & Balance', restSeconds: 60 },
          { name: 'Seated Leg Curl Machine', sets: 3, reps: '12-15', targetMuscle: 'Hamstrings', restSeconds: 60 },
          { name: 'Standing Calf Raises', sets: 4, reps: '15-20', targetMuscle: 'Calves', restSeconds: 45 }
        ]
      },
      {
        dayName: 'Day 4: Shoulders, Traps & Core',
        exercises: [
          { name: 'Seated Dumbbell Shoulder Press', sets: 4, reps: '8-10', targetMuscle: 'Anterior Delts', restSeconds: 90 },
          { name: 'Egyptian Cable Lateral Raises', sets: 4, reps: '12-15', targetMuscle: 'Lateral Delts', restSeconds: 60 },
          { name: 'Dumbbell Shrugs (2-sec pause)', sets: 3, reps: '12', targetMuscle: 'Upper Traps', restSeconds: 60 },
          { name: 'Hanging Leg Raises', sets: 3, reps: '15', targetMuscle: 'Lower Abs', restSeconds: 45 }
        ]
      }
    ]
  }
];

export const initialDietPlans: DietPlan[] = [
  {
    id: 'diet-1',
    memberId: 'GYM-1001',
    title: 'Lean Hypertrophy High-Protein Diet (2,800 kcal)',
    dailyCalories: 2800,
    proteinGrams: 195,
    carbsGrams: 310,
    fatsGrams: 75,
    waterLiters: 3.5,
    instructions: [
      'Drink 500ml water immediately upon waking up with a pinch of Himalayan salt.',
      'Take 5g Creatine Monohydrate daily with post-workout shake or morning oats.',
      'Prioritize whole food sources and avoid refined seed oils and high-fructose syrups.',
      'Sleep minimum 7.5 to 8 hours for optimum muscle recovery and hormone levels.'
    ],
    createdDate: '2026-10-01',
    meals: [
      {
        mealName: 'Meal 1 - Power Breakfast',
        time: '08:00 AM',
        items: [
          '4 Whole Eggs + 2 Egg Whites scrambled in grass-fed butter',
          '80g Rolled Oats cooked with almond milk, blueberries & 1 scoop whey',
          '1 Black Coffee with cinnamon'
        ],
        calories: 720,
        proteinGrams: 52,
        carbsGrams: 65,
        fatsGrams: 26
      },
      {
        mealName: 'Meal 2 - Pre-Workout Fuel',
        time: '12:30 PM',
        items: [
          '200g Grilled Chicken Breast seasoned with turmeric and paprika',
          '200g Jasmine White Rice or Sweet Potato',
          '1 Cup Steamed Broccoli with olive oil drizzle'
        ],
        calories: 680,
        proteinGrams: 55,
        carbsGrams: 75,
        fatsGrams: 14
      },
      {
        mealName: 'Meal 3 - Post-Workout Anabolic Shake & Snack',
        time: '04:30 PM',
        items: [
          '1 Scoop Whey Isolate shaken with cold water',
          '1 Large Ripe Banana',
          '30g Raw Almonds or Walnuts'
        ],
        calories: 450,
        proteinGrams: 32,
        carbsGrams: 42,
        fatsGrams: 16
      },
      {
        mealName: 'Meal 4 - Dinner Recovery & Sustained Amino Acids',
        time: '08:30 PM',
        items: [
          '200g Lean Beef Fillet or Baked Salmon',
          '180g Boiled Quinoa or Baked Potato wedges',
          'Large Mixed Green Salad with lemon & olive oil'
        ],
        calories: 750,
        proteinGrams: 50,
        carbsGrams: 60,
        fatsGrams: 28
      },
      {
        mealName: 'Meal 5 - Bedtime Casein (Optional)',
        time: '10:30 PM',
        items: ['150g Low-fat Greek Yogurt with a handful of berries'],
        calories: 200,
        proteinGrams: 18,
        carbsGrams: 15,
        fatsGrams: 3
      }
    ]
  }
];

export const initialMeasurements: BodyMeasurement[] = [
  {
    id: 'meas-1',
    memberId: 'GYM-1001',
    date: '2026-08-01',
    weightKg: 89.2,
    bodyFatPercentage: 21.5,
    chestCm: 104,
    waistCm: 92,
    armsCm: 38,
    thighsCm: 61,
    notes: 'Initial baseline assessment before starting 12-week transformation.'
  },
  {
    id: 'meas-2',
    memberId: 'GYM-1001',
    date: '2026-09-01',
    weightKg: 87.0,
    bodyFatPercentage: 19.8,
    chestCm: 105,
    waistCm: 89,
    armsCm: 38.5,
    thighsCm: 60.5,
    notes: 'Down 2.2 kg, waist trimmed down 3cm. Shoulder mobility improving.'
  },
  {
    id: 'meas-3',
    memberId: 'GYM-1001',
    date: '2026-10-01',
    weightKg: 85.5,
    bodyFatPercentage: 18.2,
    chestCm: 106,
    waistCm: 86.5,
    armsCm: 39.2,
    thighsCm: 61.0,
    notes: 'Significant arm growth (+0.7 cm) and visible upper abs definition.'
  },
  {
    id: 'meas-4',
    memberId: 'GYM-1001',
    date: '2026-11-01',
    weightKg: 84.5,
    bodyFatPercentage: 16.8,
    chestCm: 107,
    waistCm: 84.0,
    armsCm: 40.0,
    thighsCm: 62.0,
    notes: 'Hit milestone 40cm arm measurement! Down from 92cm to 84cm waist.'
  }
];

export const initialSettings: GymSettings = {
  gymName: 'IRON PULSE FITNESS & GYM',
  tagline: 'Elite Performance, Strength & Transformation Club',
  logoUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=100&h=100&fit=crop&crop=faces',
  currencySymbol: '$',
  currencyCode: 'USD',
  taxRatePercent: 5,
  phone: '+1 (555) 789-0123',
  email: 'contact@ironpulsefitness.com',
  address: '450 Grand Avenue, Financial District, Suite 100',
  receiptHeader: 'THANK YOU FOR TRAINING WITH IRON PULSE FITNESS!',
  receiptFooter: 'Please keep this receipt for verification. Memberships are non-transferable.',
  termsAndConditions: 'All gym members must adhere to gym floor safety protocols, wipe down machines after use, and re-rack weights.',
  primaryColor: '#e11d48',
  darkMode: true
};
