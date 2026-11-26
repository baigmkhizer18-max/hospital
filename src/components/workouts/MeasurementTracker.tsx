import React, { useState } from 'react';
import { useGym } from '../../context/GymContext';
import { Award, Plus, TrendingDown, Scale, Activity, X } from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend
} from 'recharts';
import { formatDate } from '../../utils/formatters';

export const MeasurementTracker: React.FC = () => {
  const { measurements, members, addMeasurement, activeMemberId, darkMode } = useGym();

  const [selectedMemberId, setSelectedMemberId] = useState<string>(activeMemberId || 'GYM-1001');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form states
  const [weightKg, setWeightKg] = useState<number>(83.5);
  const [bodyFat, setBodyFat] = useState<number>(16.5);
  const [waistCm, setWaistCm] = useState<number>(83.0);
  const [chestCm, setChestCm] = useState<number>(107.5);
  const [armsCm, setArmsCm] = useState<number>(40.2);
  const [notes, setNotes] = useState('');

  const memberMeasurements = measurements
    .filter(m => m.memberId === selectedMemberId)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const chartData = memberMeasurements.map(m => ({
    date: formatDate(m.date),
    Weight: m.weightKg,
    BodyFat: m.bodyFatPercentage,
    Waist: m.waistCm,
    Arms: m.armsCm
  }));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addMeasurement({
      memberId: selectedMemberId,
      date: new Date().toISOString().split('T')[0],
      weightKg,
      bodyFatPercentage: bodyFat,
      waistCm,
      chestCm,
      armsCm,
      thighsCm: 62,
      notes
    });
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-4 rounded-2xl shadow-sm">
        <div>
          <h2 className="font-extrabold text-lg text-neutral-900 dark:text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" />
            Body Composition & Transformation Progress
          </h2>
          <p className="text-xs text-neutral-500">
            Track weight loss, body fat percentage, and muscle circumference improvements
          </p>
        </div>

        <div className="flex items-center space-x-2 text-xs">
          <select
            value={selectedMemberId}
            onChange={e => setSelectedMemberId(e.target.value)}
            className="py-2 px-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white font-semibold outline-none cursor-pointer"
          >
            {members.map(m => (
              <option key={m.id} value={m.id}>
                {m.fullName} ({m.id})
              </option>
            ))}
          </select>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-rose-600 hover:bg-rose-500 text-white shadow-md shadow-rose-600/30 transition-all hover:scale-105"
          >
            <Plus className="w-4 h-4" />
            <span>+ Log Metrics</span>
          </button>
        </div>
      </div>

      {/* Progress Chart */}
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-extrabold text-base text-neutral-900 dark:text-white">
              Transformation Progress Curve
            </h3>
            <p className="text-xs text-neutral-500">
              Weight (kg) vs Body Fat (%) vs Waist (cm)
            </p>
          </div>
          <div className="flex items-center space-x-3 text-xs font-semibold">
            <span className="text-rose-500 flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span>
              Weight (kg)
            </span>
            <span className="text-amber-500 flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span>
              Body Fat (%)
            </span>
            <span className="text-blue-500 flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block"></span>
              Waist (cm)
            </span>
          </div>
        </div>

        <div className="h-64 sm:h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#262626' : '#e5e7eb'} vertical={false} />
              <XAxis dataKey="date" stroke={darkMode ? '#737373' : '#9ca3af'} fontSize={11} tickLine={false} />
              <YAxis stroke={darkMode ? '#737373' : '#9ca3af'} fontSize={11} tickLine={false} domain={['dataMin - 5', 'dataMax + 5']} />
              <Tooltip
                contentStyle={{
                  backgroundColor: darkMode ? '#171717' : '#ffffff',
                  borderColor: darkMode ? '#404040' : '#e5e7eb',
                  borderRadius: '12px',
                  fontSize: '12px'
                }}
              />
              <Line type="monotone" dataKey="Weight" stroke="#e11d48" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey="BodyFat" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="Waist" stroke="#3b82f6" strokeWidth={2} strokeDasharray="3 3" dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Measurement History Table */}
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl overflow-hidden shadow-sm">
        <div className="p-4 border-b border-neutral-100 dark:border-neutral-800 font-extrabold text-sm text-neutral-900 dark:text-white">
          Historical Measurement Logs
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-neutral-50 dark:bg-neutral-850 border-b border-neutral-200 dark:border-neutral-800 text-neutral-400 uppercase font-bold text-[10px]">
              <tr>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Weight</th>
                <th className="py-3 px-4">Body Fat %</th>
                <th className="py-3 px-4">Waist</th>
                <th className="py-3 px-4">Chest</th>
                <th className="py-3 px-4">Arms</th>
                <th className="py-3 px-4">Progress Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
              {memberMeasurements.map(m => (
                <tr key={m.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-800/40">
                  <td className="py-3 px-4 font-mono font-bold text-neutral-900 dark:text-white">{formatDate(m.date)}</td>
                  <td className="py-3 px-4 font-mono font-extrabold text-rose-500">{m.weightKg} kg</td>
                  <td className="py-3 px-4 font-mono font-bold text-amber-500">{m.bodyFatPercentage}%</td>
                  <td className="py-3 px-4 font-mono text-neutral-600 dark:text-neutral-300">{m.waistCm} cm</td>
                  <td className="py-3 px-4 font-mono text-neutral-600 dark:text-neutral-300">{m.chestCm} cm</td>
                  <td className="py-3 px-4 font-mono font-bold text-emerald-500">{m.armsCm} cm</td>
                  <td className="py-3 px-4 text-neutral-500">{m.notes || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Log Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl p-6">
            <div className="flex items-center justify-between pb-4 border-b border-neutral-100 dark:border-neutral-800">
              <h3 className="font-extrabold text-base text-neutral-900 dark:text-white">
                Log Body Measurements
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 rounded-lg text-neutral-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-3 mt-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Weight (kg) *
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={weightKg}
                    onChange={e => setWeightKg(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white font-mono outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Body Fat (%)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={bodyFat}
                    onChange={e => setBodyFat(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white font-mono outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Waist (cm)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={waistCm}
                    onChange={e => setWaistCm(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white font-mono outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Arms Circumference (cm)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={armsCm}
                    onChange={e => setArmsCm(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white font-mono outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                  Coach / Transformation Notes
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  placeholder="e.g. Visibly leaner midsection, hit personal record"
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none"
                />
              </div>

              <div className="pt-3 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-rose-600 text-white font-bold"
                >
                  Save Metrics
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
