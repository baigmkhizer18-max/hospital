import React from 'react';
import { useGym } from '../../context/GymContext';
import { Apple, Droplets, Flame, Sparkles, CheckCircle2 } from 'lucide-react';

export const DietPlans: React.FC = () => {
  const { dietPlans } = useGym();
  const currentDiet = dietPlans[0];

  if (!currentDiet) return null;

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-4 rounded-2xl shadow-sm">
        <h2 className="font-extrabold text-lg text-neutral-900 dark:text-white flex items-center gap-2">
          <Apple className="w-5 h-5 text-emerald-500" />
          Nutrition Guidelines & Custom Diet Plans
        </h2>
        <p className="text-xs text-neutral-500">
          Target calories, daily macronutrient breakdown, and tailored meal timetables
        </p>
      </div>

      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm space-y-6">
        
        {/* Title and Macros Summary */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-neutral-100 dark:border-neutral-800">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-500 font-mono">
              Prescribed Nutrition Protocol
            </span>
            <h3 className="text-xl font-black text-neutral-900 dark:text-white">
              {currentDiet.title}
            </h3>
            <div className="flex items-center gap-2 mt-1 text-xs text-neutral-500">
              <span className="flex items-center gap-1 text-cyan-500 font-semibold">
                <Droplets className="w-3.5 h-3.5" />
                Target Water: {currentDiet.waterLiters} Liters/day
              </span>
            </div>
          </div>

          {/* Macro cards */}
          <div className="grid grid-cols-4 gap-2 text-center text-xs">
            <div className="p-3 bg-neutral-50 dark:bg-neutral-800 rounded-2xl border border-neutral-200 dark:border-neutral-700 min-w-[70px]">
              <div className="text-[10px] uppercase text-neutral-400 font-bold">Calories</div>
              <div className="text-base font-black text-emerald-500 mt-0.5">{currentDiet.dailyCalories}</div>
              <div className="text-[9px] text-neutral-400">kcal</div>
            </div>

            <div className="p-3 bg-neutral-50 dark:bg-neutral-800 rounded-2xl border border-neutral-200 dark:border-neutral-700 min-w-[70px]">
              <div className="text-[10px] uppercase text-neutral-400 font-bold">Protein</div>
              <div className="text-base font-black text-rose-500 mt-0.5">{currentDiet.proteinGrams}g</div>
              <div className="text-[9px] text-neutral-400">Muscle</div>
            </div>

            <div className="p-3 bg-neutral-50 dark:bg-neutral-800 rounded-2xl border border-neutral-200 dark:border-neutral-700 min-w-[70px]">
              <div className="text-[10px] uppercase text-neutral-400 font-bold">Carbs</div>
              <div className="text-base font-black text-amber-500 mt-0.5">{currentDiet.carbsGrams}g</div>
              <div className="text-[9px] text-neutral-400">Energy</div>
            </div>

            <div className="p-3 bg-neutral-50 dark:bg-neutral-800 rounded-2xl border border-neutral-200 dark:border-neutral-700 min-w-[70px]">
              <div className="text-[10px] uppercase text-neutral-400 font-bold">Fats</div>
              <div className="text-base font-black text-blue-500 mt-0.5">{currentDiet.fatsGrams}g</div>
              <div className="text-[9px] text-neutral-400">Hormones</div>
            </div>
          </div>
        </div>

        {/* Meals timetable */}
        <div className="space-y-3">
          <h4 className="text-sm font-extrabold text-neutral-900 dark:text-white">
            Daily Meal Schedule
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentDiet.meals.map((meal, mIdx) => (
              <div
                key={mIdx}
                className="p-4 bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-2xl space-y-2 text-xs"
              >
                <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-700">
                  <span className="font-extrabold text-neutral-900 dark:text-white">
                    {meal.mealName}
                  </span>
                  <span className="font-mono text-neutral-400 font-bold">{meal.time}</span>
                </div>

                <ul className="space-y-1 my-2">
                  {meal.items.map((item, iIdx) => (
                    <li key={iIdx} className="text-neutral-700 dark:text-neutral-300 flex items-start space-x-1.5">
                      <span className="text-emerald-500 mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between pt-2 border-t border-neutral-200 dark:border-neutral-700 text-[10px] text-neutral-500 font-mono">
                  <span>{meal.calories} kcal</span>
                  <span>P: {meal.proteinGrams}g • C: {meal.carbsGrams}g • F: {meal.fatsGrams}g</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Coach Instructions */}
        <div className="p-4 bg-neutral-50 dark:bg-neutral-850 rounded-2xl border border-neutral-200 dark:border-neutral-800 space-y-2 text-xs">
          <div className="font-bold text-neutral-800 dark:text-neutral-200 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-500" />
            Trainer Coaching Rules
          </div>
          <ul className="space-y-1 text-neutral-600 dark:text-neutral-400">
            {currentDiet.instructions.map((inst, idx) => (
              <li key={idx} className="flex items-start space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                <span>{inst}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>

    </div>
  );
};
