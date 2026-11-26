import React, { useState } from 'react';
import { useGym } from '../../context/GymContext';
import { Dumbbell, Plus, Timer, Target, Flame, Check } from 'lucide-react';
import { WorkoutPlan } from '../../types';

export const WorkoutPlans: React.FC = () => {
  const { workoutPlans, members, saveWorkoutPlan } = useGym();
  const [selectedPlanId, setSelectedPlanId] = useState<string>(workoutPlans[0]?.id || '');
  const [assignMemberId, setAssignMemberId] = useState<string>(members[0]?.id || '');

  const activePlan = workoutPlans.find(w => w.id === selectedPlanId) || workoutPlans[0];

  const handleAssignToMember = () => {
    if (!activePlan || !assignMemberId) return;
    saveWorkoutPlan({
      ...activePlan,
      memberId: assignMemberId
    });
    alert(`Assigned "${activePlan.title}" to member successfully!`);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-4 rounded-2xl shadow-sm">
        <div>
          <h2 className="font-extrabold text-lg text-neutral-900 dark:text-white flex items-center gap-2">
            <Dumbbell className="w-5 h-5 text-rose-500" />
            Workout Routines & Exercise Protocols
          </h2>
          <p className="text-xs text-neutral-500">
            Periodized training splits: Push-Pull-Legs, Full Body, Upper/Lower, and Hypertrophy
          </p>
        </div>

        {/* Member assignment toolbar */}
        <div className="flex items-center space-x-2 text-xs">
          <span className="text-neutral-500">Assign to:</span>
          <select
            value={assignMemberId}
            onChange={e => setAssignMemberId(e.target.value)}
            className="py-1.5 px-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none font-semibold cursor-pointer"
          >
            {members.map(m => (
              <option key={m.id} value={m.id}>
                {m.fullName} ({m.id})
              </option>
            ))}
          </select>
          <button
            onClick={handleAssignToMember}
            className="py-1.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold transition-all"
          >
            Assign
          </button>
        </div>
      </div>

      {activePlan && (
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-neutral-100 dark:border-neutral-800">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-rose-500 font-mono">
                Active Protocol
              </span>
              <h3 className="text-xl font-black text-neutral-900 dark:text-white">
                {activePlan.title}
              </h3>
              <p className="text-xs text-neutral-500 mt-0.5">Primary Target: {activePlan.goal}</p>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">
              {activePlan.difficulty} Level
            </span>
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {activePlan.days.map((day, dIdx) => (
              <div
                key={dIdx}
                className="bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-4 space-y-3"
              >
                <div className="font-extrabold text-sm text-neutral-900 dark:text-white flex items-center justify-between">
                  <span className="text-rose-500">{day.dayName}</span>
                  <span className="text-[11px] text-neutral-400 font-normal">
                    {day.exercises.length} Exercises
                  </span>
                </div>

                <div className="space-y-2">
                  {day.exercises.map((ex, eIdx) => (
                    <div
                      key={eIdx}
                      className="p-3 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200/80 dark:border-neutral-750 flex items-center justify-between text-xs"
                    >
                      <div>
                        <div className="font-bold text-neutral-900 dark:text-white">
                          {ex.name}
                        </div>
                        <div className="text-[10px] text-neutral-400 mt-0.5 flex items-center gap-2">
                          <span className="flex items-center gap-1">
                            <Target className="w-3 h-3 text-rose-500" />
                            {ex.targetMuscle}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Timer className="w-3 h-3 text-amber-500" />
                            {ex.restSeconds}s rest
                          </span>
                        </div>
                      </div>

                      <div className="text-right font-mono font-bold text-neutral-800 dark:text-neutral-200 bg-neutral-100 dark:bg-neutral-800 px-2.5 py-1 rounded-lg">
                        {ex.sets} sets × {ex.reps}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
};
