import React, { useState } from 'react';
import { useGym } from '../../context/GymContext';
import { FitnessClass } from '../../types';
import {
  CalendarCheck,
  Clock,
  MapPin,
  User,
  Users,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export const ClassSchedule: React.FC = () => {
  const { classes, bookClass, cancelClassBooking, members, activeMemberId, role } = useGym();
  const [selectedDay, setSelectedDay] = useState<string>('All');
  const [bookingMemberId, setBookingMemberId] = useState<string>(activeMemberId || members[0]?.id || '');
  const [toast, setToast] = useState<string | null>(null);

  const daysOfWeek = ['All', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const filtered = classes.filter(c => selectedDay === 'All' || c.dayOfWeek === selectedDay);

  const handleBook = (classItem: FitnessClass) => {
    const res = bookClass(classItem.id, bookingMemberId);
    setToast(res.message);
    setTimeout(() => setToast(null), 3000);
  };

  const handleCancel = (classItem: FitnessClass) => {
    cancelClassBooking(classItem.id, bookingMemberId);
    setToast(`Cancelled booking in ${classItem.name}`);
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="space-y-4">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-4 rounded-2xl shadow-sm">
        <div>
          <h2 className="font-extrabold text-lg text-neutral-900 dark:text-white flex items-center gap-2">
            <CalendarCheck className="w-5 h-5 text-rose-500" />
            Group Fitness Classes & Schedule
          </h2>
          <p className="text-xs text-neutral-500">
            HIIT, Yoga, Powerlifting, Kickboxing, and CrossFit WODs with live capacity limits
          </p>
        </div>

        {/* Member Booking Selector */}
        <div className="flex items-center space-x-2 text-xs">
          <span className="text-neutral-500 font-medium">Book for Member:</span>
          <select
            value={bookingMemberId}
            onChange={e => setBookingMemberId(e.target.value)}
            className="py-1.5 px-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none font-semibold cursor-pointer"
          >
            {members.map(m => (
              <option key={m.id} value={m.id}>
                {m.fullName} ({m.id})
              </option>
            ))}
          </select>
        </div>
      </div>

      {toast && (
        <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-600 dark:text-rose-400 text-xs font-semibold flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toast}</span>
        </div>
      )}

      {/* Day Filter Pills */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 text-xs">
        {daysOfWeek.map(day => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`px-3.5 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all ${
              selectedDay === day
                ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                : 'bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400'
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Classes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(c => {
          const isFull = c.bookedCount >= c.capacity;
          const isMemberBooked = c.bookedMemberIds.includes(bookingMemberId);
          const percentBooked = Math.round((c.bookedCount / c.capacity) * 100);

          return (
            <div
              key={c.id}
              className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-5 shadow-sm flex flex-col justify-between hover:border-neutral-300 dark:hover:border-neutral-700 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-rose-500">
                    {c.dayOfWeek} • {c.time}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">
                    {c.level}
                  </span>
                </div>

                <h3 className="font-extrabold text-base text-neutral-900 dark:text-white">
                  {c.name}
                </h3>
                <p className="text-xs text-neutral-500 mt-1 min-h-[34px]">
                  {c.description}
                </p>

                <div className="space-y-1.5 my-3 text-xs text-neutral-600 dark:text-neutral-400">
                  <div className="flex items-center space-x-2">
                    <User className="w-3.5 h-3.5 text-neutral-400" />
                    <span>Coach: <strong className="text-neutral-800 dark:text-neutral-200">{c.trainerName}</strong></span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                    <span>Location: {c.room} ({c.durationMinutes} mins)</span>
                  </div>
                </div>

                {/* Capacity Progress Bar */}
                <div className="my-3 space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-neutral-500">Booked Seats:</span>
                    <span className="font-bold text-neutral-900 dark:text-white font-mono">
                      {c.bookedCount} / {c.capacity} ({percentBooked}%)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-neutral-100 dark:bg-neutral-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        percentBooked >= 90
                          ? 'bg-rose-500'
                          : percentBooked >= 70
                          ? 'bg-amber-500'
                          : 'bg-emerald-500'
                      }`}
                      style={{ width: `${Math.min(100, percentBooked)}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800">
                {isMemberBooked ? (
                  <button
                    onClick={() => handleCancel(c)}
                    className="w-full py-2 px-3 rounded-xl text-xs font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30 hover:bg-amber-500/20 transition-colors"
                  >
                    ✓ Booked — Click to Cancel Spot
                  </button>
                ) : isFull ? (
                  <button
                    disabled
                    className="w-full py-2 px-3 rounded-xl text-xs font-bold bg-neutral-100 dark:bg-neutral-800 text-neutral-400 cursor-not-allowed"
                  >
                    Class Fully Booked (Waitlist)
                  </button>
                ) : (
                  <button
                    onClick={() => handleBook(c)}
                    className="w-full py-2 px-3 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white shadow-md shadow-rose-600/30 transition-all hover:scale-[1.02]"
                  >
                    Book Class Spot Now
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
