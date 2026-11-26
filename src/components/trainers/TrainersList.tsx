import React from 'react';
import { useGym } from '../../context/GymContext';
import { Flame, Star, Award, Phone, Mail, Users, CheckCircle2 } from 'lucide-react';

export const TrainersList: React.FC = () => {
  const { trainers, members } = useGym();

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-4 rounded-2xl shadow-sm">
        <h2 className="font-extrabold text-lg text-neutral-900 dark:text-white flex items-center gap-2">
          <Flame className="w-5 h-5 text-rose-500" />
          Certified Fitness Trainers & Performance Coaches
        </h2>
        <p className="text-xs text-neutral-500">
          Personal trainers assigned to members for customized workouts and nutrition supervision
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {trainers.map(trainer => {
          const assignedCount = members.filter(m => m.assignedTrainerId === trainer.id).length;

          return (
            <div
              key={trainer.id}
              className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-5 shadow-sm flex flex-col justify-between hover:border-rose-500/40 transition-all"
            >
              <div>
                <div className="flex items-center space-x-3 mb-3">
                  <img
                    src={trainer.photoUrl}
                    alt={trainer.fullName}
                    className="w-14 h-14 rounded-2xl object-cover border-2 border-rose-500 shadow-md flex-shrink-0"
                  />
                  <div>
                    <h3 className="font-black text-sm text-neutral-900 dark:text-white">
                      {trainer.fullName}
                    </h3>
                    <div className="text-[11px] font-bold text-rose-500 mt-0.5">
                      {trainer.specialty}
                    </div>
                    <div className="flex items-center space-x-1 mt-1 text-xs text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span className="font-bold text-neutral-800 dark:text-neutral-200">{trainer.rating}</span>
                      <span className="text-[10px] text-neutral-400">({trainer.experienceYears}y exp)</span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-neutral-600 dark:text-neutral-400 mb-3 line-clamp-3">
                  {trainer.bio}
                </p>

                {/* Certifications */}
                <div className="space-y-1 mb-3">
                  <div className="text-[10px] uppercase font-bold text-neutral-400">Certifications</div>
                  {trainer.certifications.map((cert, cIdx) => (
                    <div key={cIdx} className="flex items-center space-x-1.5 text-[11px] text-neutral-700 dark:text-neutral-300">
                      <Award className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                      <span className="truncate">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom footer */}
              <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs">
                <span className="flex items-center space-x-1 text-neutral-500">
                  <Users className="w-3.5 h-3.5" />
                  <span>{assignedCount} Assigned</span>
                </span>

                <a
                  href={`tel:${trainer.phone}`}
                  className="px-2.5 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 font-bold text-[11px] text-neutral-800 dark:text-neutral-200"
                >
                  Contact
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
