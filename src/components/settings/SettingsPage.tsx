import React, { useState } from 'react';
import { useGym } from '../../context/GymContext';
import {
  Settings,
  Building2,
  Receipt,
  Download,
  Upload,
  RotateCcw,
  Save,
  CheckCircle2,
  DollarSign,
  ShieldCheck
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const {
    settings,
    updateSettings,
    branches,
    exportDatabaseJSON,
    importDatabaseJSON,
    resetToDemoData
  } = useGym();

  const [gymName, setGymName] = useState(settings.gymName);
  const [tagline, setTagline] = useState(settings.tagline);
  const [phone, setPhone] = useState(settings.phone);
  const [email, setEmail] = useState(settings.email);
  const [address, setAddress] = useState(settings.address);
  const [currencySymbol, setCurrencySymbol] = useState(settings.currencySymbol);
  const [taxRatePercent, setTaxRatePercent] = useState(settings.taxRatePercent);
  const [receiptHeader, setReceiptHeader] = useState(settings.receiptHeader);
  const [receiptFooter, setReceiptFooter] = useState(settings.receiptFooter);

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      gymName,
      tagline,
      phone,
      email,
      address,
      currencySymbol,
      taxRatePercent,
      receiptHeader,
      receiptFooter
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = event => {
      const text = event.target?.result as string;
      if (text) {
        const ok = importDatabaseJSON(text);
        if (ok) {
          alert('Database restored successfully from JSON backup!');
        } else {
          alert('Failed to parse database backup JSON file.');
        }
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      
      {/* Header */}
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-4 rounded-2xl shadow-sm">
        <h2 className="font-extrabold text-lg text-neutral-900 dark:text-white flex items-center gap-2">
          <Settings className="w-5 h-5 text-rose-500" />
          Gym Settings & White-Label Configuration
        </h2>
        <p className="text-xs text-neutral-500">
          Customize your gym branding, currency, receipt headers, multi-branch network, and backup database
        </p>
      </div>

      {savedSuccess && (
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4" />
          <span>Settings successfully updated and saved!</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Gym General Information */}
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm space-y-4 text-xs">
          <h3 className="font-extrabold text-sm text-neutral-900 dark:text-white border-b border-neutral-100 dark:border-neutral-800 pb-3 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-rose-500" />
            Gym Brand & Contact Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                Gym Business Name *
              </label>
              <input
                type="text"
                required
                value={gymName}
                onChange={e => setGymName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-1 focus:ring-rose-500 font-bold"
              />
            </div>

            <div>
              <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                Slogan / Tagline
              </label>
              <input
                type="text"
                value={tagline}
                onChange={e => setTagline(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                Primary Phone Number
              </label>
              <input
                type="text"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                Official Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                Physical Gym Facility Address
              </label>
              <input
                type="text"
                value={address}
                onChange={e => setAddress(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none"
              />
            </div>
          </div>

          {/* Currency and Tax */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-neutral-100 dark:border-neutral-800">
            <div>
              <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                Currency Symbol
              </label>
              <select
                value={currencySymbol}
                onChange={e => setCurrencySymbol(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white font-mono font-bold outline-none cursor-pointer"
              >
                <option value="$">$ (USD / International Dollar)</option>
                <option value="Rs ">Rs (PKR / Pakistani Rupee)</option>
                <option value="€">€ (EUR / Euro)</option>
                <option value="£">£ (GBP / British Pound)</option>
                <option value="₹">₹ (INR / Indian Rupee)</option>
                <option value="AED ">AED (United Arab Emirates Dirham)</option>
                <option value="SAR ">SAR (Saudi Riyal)</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                Sales Tax Rate (%)
              </label>
              <input
                type="number"
                min={0}
                max={50}
                value={taxRatePercent}
                onChange={e => setTaxRatePercent(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white font-mono outline-none"
              />
            </div>
          </div>
        </div>

        {/* Receipt & Thermal Printer Customization */}
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm space-y-4 text-xs">
          <h3 className="font-extrabold text-sm text-neutral-900 dark:text-white border-b border-neutral-100 dark:border-neutral-800 pb-3 flex items-center gap-2">
            <Receipt className="w-4 h-4 text-rose-500" />
            Receipt & Invoice Print Customization
          </h3>

          <div>
            <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
              Receipt Header Greeting
            </label>
            <input
              type="text"
              value={receiptHeader}
              onChange={e => setReceiptHeader(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
              Receipt Footer Note / Terms
            </label>
            <input
              type="text"
              value={receiptFooter}
              onChange={e => setReceiptFooter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="flex items-center space-x-2 px-6 py-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md shadow-rose-600/30 transition-all hover:scale-105"
        >
          <Save className="w-4 h-4" />
          <span>Save Changes</span>
        </button>
      </form>

      {/* Multi-Branch Overview */}
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm space-y-3 text-xs">
        <h3 className="font-extrabold text-sm text-neutral-900 dark:text-white flex items-center gap-2">
          <Building2 className="w-4 h-4 text-emerald-500" />
          Multi-Branch Network Configuration
        </h3>
        <p className="text-neutral-500">
          Support multiple fitness centers under a single gym franchise.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          {branches.map(b => (
            <div
              key={b.id}
              className="p-3.5 rounded-2xl bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800"
            >
              <div className="font-bold text-neutral-900 dark:text-white text-xs flex items-center justify-between">
                <span>{b.name}</span>
                {b.isMain && <span className="text-[9px] bg-rose-500 text-white px-1.5 py-0.5 rounded">HQ</span>}
              </div>
              <div className="text-[11px] text-neutral-500 mt-1">{b.address}</div>
              <div className="text-[10px] text-neutral-400 font-mono mt-0.5">{b.phone}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Database Backup & Disaster Recovery */}
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm space-y-4 text-xs">
        <h3 className="font-extrabold text-sm text-neutral-900 dark:text-white flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-rose-500" />
          Data Backup & Disaster Recovery
        </h3>
        <p className="text-neutral-500">
          Export your entire member database, invoices, and attendance logs to an offline JSON file for safe keeping.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={exportDatabaseJSON}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 dark:bg-neutral-100 dark:hover:bg-white text-white dark:text-neutral-900 font-bold transition-all shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>Export Complete Gym Backup (JSON)</span>
          </button>

          <label className="flex items-center space-x-2 px-4 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-bold transition-colors cursor-pointer">
            <Upload className="w-4 h-4" />
            <span>Restore from Backup (JSON)</span>
            <input type="file" accept=".json" onChange={handleImportFile} className="hidden" />
          </label>

          <button
            type="button"
            onClick={() => {
              if (window.confirm('Reset all members, payments, and attendance back to demo data?')) {
                resetToDemoData();
              }
            }}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl border border-rose-500/30 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 font-bold transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Demo Seed Data</span>
          </button>
        </div>
      </div>

    </div>
  );
};
