import React, { useState } from 'react';
import { useGym } from '../../context/GymContext';
import {
  Dumbbell,
  ShieldCheck,
  Check,
  Star,
  Flame,
  Clock,
  MapPin,
  Phone,
  Mail,
  ChevronRight,
  Sparkles,
  ArrowRight,
  Users,
  Award,
  Zap,
  X,
  CheckCircle2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { formatCurrency } from '../../utils/formatters';

interface PublicWebsiteProps {
  onBackToApp: () => void;
}

export const PublicWebsite: React.FC<PublicWebsiteProps> = ({ onBackToApp }) => {
  const { plans, trainers, classes, settings, addMember } = useGym();

  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState(plans[1]?.id || plans[0]?.id);

  // Join form state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [goal, setGoal] = useState('Muscle Gain');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleJoinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    const chosenPlan = plans.find(p => p.id === selectedPlanId) || plans[0];
    const today = new Date();
    const expiry = new Date();
    expiry.setMonth(expiry.getMonth() + chosenPlan.durationMonths);

    addMember({
      fullName: name,
      avatarUrl: gender === 'Female'
        ? 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces'
        : 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces',
      phone,
      email: email || `${name.toLowerCase().replace(/\s+/g, '.')}@example.com`,
      cnic: 'Pending Verification',
      gender,
      dob: '2000-01-01',
      address: 'Online Web Registration',
      emergencyContactName: 'Self',
      emergencyContactPhone: phone,
      planId: chosenPlan.id,
      planName: chosenPlan.name,
      startDate: today.toISOString().split('T')[0],
      expiryDate: expiry.toISOString().split('T')[0],
      status: 'Active',
      branchId: 'branch-1',
      heightCm: 175,
      weightKg: 75,
      medicalConditions: 'Registered via public website',
      fitnessGoals: [goal]
    });

    try {
      confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } });
    } catch {
      // safe fallback
    }

    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setIsJoinModalOpen(false);
      setName('');
      setPhone('');
      setEmail('');
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans selection:bg-rose-600 selection:text-white">
      
      {/* Top Banner Notice */}
      <div className="bg-gradient-to-r from-rose-600 via-amber-600 to-rose-600 py-2 px-4 text-center text-xs font-bold flex items-center justify-center space-x-2">
        <Sparkles className="w-3.5 h-3.5" />
        <span>LIMITED TIME OFFER: Get 20% OFF on all Quarterly & Annual Memberships with code "WELCOME20"</span>
        <button
          onClick={onBackToApp}
          className="ml-3 underline hover:opacity-80"
        >
          Open Gym Admin Portal →
        </button>
      </div>

      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-rose-600 to-amber-500 flex items-center justify-center shadow-lg shadow-rose-600/40">
            <Dumbbell className="w-6 h-6 text-white transform -rotate-45" />
          </div>
          <div>
            <div className="font-black text-lg tracking-wider uppercase text-white flex items-center gap-1.5">
              {settings.gymName}
            </div>
            <div className="text-[10px] text-neutral-400 uppercase tracking-widest">
              Performance Club
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-8 text-sm font-semibold text-neutral-300">
          <a href="#about" className="hover:text-rose-500 transition-colors">About Us</a>
          <a href="#plans" className="hover:text-rose-500 transition-colors">Memberships</a>
          <a href="#trainers" className="hover:text-rose-500 transition-colors">Coaches</a>
          <a href="#classes" className="hover:text-rose-500 transition-colors">Classes</a>
          <a href="#contact" className="hover:text-rose-500 transition-colors">Contact</a>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsJoinModalOpen(true)}
            className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-xs shadow-lg shadow-rose-600/30 transition-all hover:scale-105"
          >
            Join Now
          </button>
          <button
            onClick={onBackToApp}
            className="hidden sm:inline-flex px-4 py-2.5 rounded-xl border border-neutral-700 hover:bg-neutral-800 text-neutral-300 font-bold text-xs transition-colors"
          >
            Staff Login
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-12 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-rose-950/40 via-neutral-950 to-neutral-950 -z-10"></div>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-bold uppercase tracking-wider">
              <Flame className="w-3.5 h-3.5" />
              <span>The Premier Fitness Destination</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight">
              BUILD YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-amber-400 to-rose-500">STRONGEST BODY</span> EVER.
            </h1>

            <p className="text-base text-neutral-400 max-w-xl mx-auto lg:mx-0">
              State-of-the-art powerlifting platforms, high-energy HIIT studios, world-class certified coaches, and an inspiring athletic community designed to unleash your potential.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                onClick={() => setIsJoinModalOpen(true)}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-black text-sm shadow-xl shadow-rose-600/30 transition-all hover:scale-105 flex items-center justify-center gap-2"
              >
                <span>Claim Free 3-Day Trial Pass</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#plans"
                className="w-full sm:w-auto px-6 py-4 rounded-2xl border border-neutral-800 hover:bg-neutral-900 text-neutral-300 font-bold text-sm transition-colors text-center"
              >
                View Membership Plans
              </a>
            </div>

            {/* Trust Proof */}
            <div className="pt-6 flex items-center justify-center lg:justify-start space-x-6 text-xs text-neutral-400">
              <div className="flex items-center space-x-1 text-amber-400">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <span className="text-white font-bold ml-1">4.9/5 Rating</span>
              </div>
              <span>•</span>
              <span>1,200+ Active Members</span>
              <span>•</span>
              <span>3 Metro Locations</span>
            </div>
          </div>

          {/* Hero Visual Card */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop"
                alt="Gym Interior"
                className="w-full h-[440px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent"></div>

              {/* Float badge 1 */}
              <div className="absolute bottom-6 left-6 p-4 rounded-2xl bg-neutral-900/90 backdrop-blur-md border border-neutral-700 shadow-xl flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-black text-white">Full Access 24/7</div>
                  <div className="text-[10px] text-neutral-400">Turnstile QR scan pass on phone</div>
                </div>
              </div>

              {/* Float badge 2 */}
              <div className="absolute top-6 right-6 p-3 rounded-2xl bg-neutral-900/90 backdrop-blur-md border border-neutral-700 shadow-xl flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping"></span>
                <span className="text-xs font-bold text-white">Live Classes Running</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Stats Counter Strip */}
      <section className="border-y border-neutral-800 bg-neutral-900/40 py-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl sm:text-4xl font-black text-white">18,000+</div>
            <div className="text-xs text-neutral-400 uppercase font-semibold mt-1">Sq Ft Athletic Floor</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-black text-rose-500">25+</div>
            <div className="text-xs text-neutral-400 uppercase font-semibold mt-1">Certified Coaches</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-black text-amber-400">45+</div>
            <div className="text-xs text-neutral-400 uppercase font-semibold mt-1">Weekly Group Classes</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-black text-emerald-400">99.8%</div>
            <div className="text-xs text-neutral-400 uppercase font-semibold mt-1">Goal Success Rate</div>
          </div>
        </div>
      </section>

      {/* Membership Plans Section */}
      <section id="plans" className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs font-bold text-rose-500 uppercase tracking-widest mb-2 font-mono">
            FLEXIBLE MEMBERSHIP TIERS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            CHOOSE YOUR PASSION PROTOCOL
          </h2>
          <p className="text-sm text-neutral-400 mt-2">
            No hidden cancellation traps. Cancel anytime or freeze your pass when traveling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map(p => (
            <div
              key={p.id}
              className={`rounded-3xl p-8 flex flex-col justify-between transition-all relative ${
                p.isPopular
                  ? 'bg-gradient-to-b from-neutral-900 via-neutral-900 to-neutral-950 border-2 border-rose-500 shadow-2xl shadow-rose-500/20'
                  : 'bg-neutral-900/60 border border-neutral-800 hover:border-neutral-700'
              }`}
            >
              {p.isPopular && (
                <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-gradient-to-r from-rose-600 to-amber-500 text-white shadow-md">
                  MOST POPULAR PASS
                </div>
              )}

              <div>
                <div className="text-xs font-mono font-bold uppercase text-neutral-400">
                  {p.durationMonths} Month{p.durationMonths > 1 ? 's' : ''} Membership
                </div>
                <h3 className="text-2xl font-black text-white mt-1">{p.name}</h3>
                <p className="text-xs text-neutral-400 mt-2 min-h-[36px]">{p.description}</p>

                <div className="my-6 pb-6 border-b border-neutral-800">
                  <div className="flex items-baseline space-x-1">
                    <span className="text-4xl font-black text-white">
                      {formatCurrency(p.monthlyFee, settings.currencySymbol)}
                    </span>
                    <span className="text-xs text-neutral-400">/ {p.durationMonths === 1 ? 'month' : `${p.durationMonths} mo`}</span>
                  </div>
                  <div className="text-[11px] text-neutral-500 mt-1">
                    Registration Admission: {formatCurrency(p.admissionFee, settings.currencySymbol)}
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  <div className="text-xs font-bold uppercase tracking-wider text-neutral-400">Included Amenities:</div>
                  {p.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start space-x-2.5 text-xs text-neutral-300">
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedPlanId(p.id);
                  setIsJoinModalOpen(true);
                }}
                className={`w-full py-3.5 rounded-2xl font-black text-xs uppercase tracking-wider transition-all shadow-lg ${
                  p.isPopular
                    ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-rose-600/40 hover:scale-105'
                    : 'bg-neutral-800 hover:bg-neutral-700 text-white'
                }`}
              >
                Join Now With This Plan
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Coaches Section */}
      <section id="trainers" className="py-24 bg-neutral-900/30 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-xs font-bold text-rose-500 uppercase tracking-widest mb-2 font-mono">
              MASTER INSTRUCTORS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              MEET OUR WORLD-CLASS COACHES
            </h2>
            <p className="text-sm text-neutral-400 mt-2">
              Certified exercise physiologists, strength coaches, and mobility masters dedicated to your transformation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trainers.map(t => (
              <div
                key={t.id}
                className="bg-neutral-900 border border-neutral-800 rounded-3xl p-5 overflow-hidden flex flex-col justify-between hover:border-rose-500/40 transition-all group"
              >
                <div>
                  <div className="rounded-2xl overflow-hidden mb-4 relative">
                    <img
                      src={t.photoUrl}
                      alt={t.fullName}
                      className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-neutral-950/80 backdrop-blur-sm text-amber-400 text-xs font-bold flex items-center gap-1">
                      <Star className="w-3 h-3 fill-current" />
                      <span>{t.rating}</span>
                    </div>
                  </div>

                  <h3 className="font-extrabold text-base text-white">{t.fullName}</h3>
                  <div className="text-xs font-semibold text-rose-500 mt-0.5">{t.specialty}</div>
                  <p className="text-xs text-neutral-400 mt-2 line-clamp-3">{t.bio}</p>
                </div>

                <div className="pt-4 border-t border-neutral-800 mt-4 flex items-center justify-between text-xs text-neutral-400">
                  <span>{t.experienceYears}+ Years Coaching</span>
                  <span className="text-rose-400 font-bold">1-on-1 Available</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t border-neutral-800 py-12 bg-neutral-950 text-neutral-400 text-xs">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Dumbbell className="w-6 h-6 text-rose-500" />
              <span className="font-black text-white text-base">{settings.gymName}</span>
            </div>
            <p className="text-neutral-500">
              The premier athletic club engineered for maximum physical & mental progression.
            </p>
          </div>

          <div>
            <div className="font-bold text-white text-sm mb-3">Facility Locations</div>
            <p>{settings.address}</p>
            <p className="mt-2 text-neutral-500">Open 24 Hours / 7 Days a week</p>
          </div>

          <div>
            <div className="font-bold text-white text-sm mb-3">Front Desk Contact</div>
            <p>Phone: {settings.phone}</p>
            <p>Email: {settings.email}</p>
          </div>

          <div>
            <div className="font-bold text-white text-sm mb-3">Software Management</div>
            <button
              onClick={onBackToApp}
              className="px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-700 text-white font-bold hover:bg-neutral-800 transition-colors w-full"
            >
              Open Staff Admin Console
            </button>
            <div className="text-[10px] text-neutral-600 mt-2 text-center">
              IronPulse Commercial Gym System v2.4
            </div>
          </div>
        </div>
      </footer>

      {/* ONLINE "JOIN NOW" MODAL */}
      {isJoinModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in text-neutral-900 dark:text-white">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl p-6">
            
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-800">
              <div>
                <h3 className="font-black text-base text-neutral-900 dark:text-white">
                  Join IronPulse Fitness
                </h3>
                <p className="text-xs text-neutral-500">Instant digital membership registration</p>
              </div>
              <button
                onClick={() => setIsJoinModalOpen(false)}
                className="p-1 text-neutral-400 hover:text-neutral-600 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isSuccess ? (
              <div className="py-12 text-center space-y-3 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-lg font-black text-neutral-900 dark:text-white">
                  Welcome to the Club, {name}! 🎉
                </h4>
                <p className="text-xs text-neutral-500 max-w-xs mx-auto">
                  Your membership is activated. Check your phone for your digital pass and QR turnstile code!
                </p>
              </div>
            ) : (
              <form onSubmit={handleJoinSubmit} className="space-y-3 mt-4 text-xs">
                <div>
                  <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Select Plan
                  </label>
                  <select
                    value={selectedPlanId}
                    onChange={e => setSelectedPlanId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white font-bold outline-none cursor-pointer"
                  >
                    {plans.map(p => (
                      <option key={p.id} value={p.id}>
                        {p.name} - ${p.monthlyFee}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="e.g. Alexander Wright"
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-1 focus:ring-rose-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Mobile / WhatsApp Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="+1 555-234-9811"
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-1 focus:ring-rose-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="alex@gmail.com"
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Gender
                    </label>
                    <select
                      value={gender}
                      onChange={e => setGender(e.target.value as 'Male' | 'Female' | 'Other')}
                      className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Primary Fitness Goal
                    </label>
                    <select
                      value={goal}
                      onChange={e => setGoal(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none"
                    >
                      <option value="Muscle Gain">Muscle Gain</option>
                      <option value="Weight Loss">Weight Loss</option>
                      <option value="Powerlifting">Powerlifting</option>
                      <option value="Endurance">Endurance</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-3 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs uppercase tracking-wider shadow-lg shadow-rose-600/30 transition-all hover:scale-105"
                >
                  Submit & Activate Membership
                </button>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
