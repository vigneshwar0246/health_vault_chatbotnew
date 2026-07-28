import React, { useState } from 'react';
import { UserVitals } from '../types';
import { Scale, Droplet, Moon, Heart, PhoneCall, Plus, Minus, AlertTriangle, ChevronRight, X } from 'lucide-react';

interface Props {
  vitals: UserVitals;
  setVitals: React.Dispatch<React.SetStateAction<UserVitals>>;
  onSendSymptomPrompt: (prompt: string) => void;
  onCloseMobile?: () => void;
}

export const VitalsGlassPanel: React.FC<Props> = ({
  vitals,
  setVitals,
  onSendSymptomPrompt,
  onCloseMobile,
}) => {
  const [activeTab, setActiveTab] = useState<'bmi' | 'water' | 'symptoms'>('bmi');

  // BMI calculation
  const heightM = vitals.heightCm / 100;
  const bmiNumber = vitals.heightCm > 0 && vitals.weightKg > 0 ? (vitals.weightKg / (heightM * heightM)).toFixed(1) : '22.0';

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { label: 'Underweight', color: 'text-amber-500 bg-amber-500/10' };
    if (bmi < 25) return { label: 'Normal / Healthy', color: 'text-emerald-500 bg-emerald-500/10' };
    if (bmi < 30) return { label: 'Overweight', color: 'text-orange-500 bg-orange-500/10' };
    return { label: 'Obesity Class', color: 'text-rose-500 bg-rose-500/10' };
  };

  const bmiValue = parseFloat(bmiNumber);
  const bmiCat = getBMICategory(bmiValue);

  const handleWaterAdd = (amountLiters: number) => {
    setVitals((prev) => ({
      ...prev,
      waterLiters: Math.min(prev.waterTargetLiters * 1.5, Math.max(0, parseFloat((prev.waterLiters + amountLiters).toFixed(2)))),
    }));
  };

  const symptomAreas = [
    { title: 'Head & Tension', query: 'I have head pressure, neck tension, and light sensitivity.' },
    { title: 'Throat & Cough', query: 'I have a sore throat, dry cough, and mild congestion.' },
    { title: 'Stomach & Digestion', query: 'I am experiencing mild bloating and indigestion after meals.' },
    { title: 'Joints & Muscle Ache', query: 'I have joint stiffness in knees and general lower back fatigue.' },
    { title: 'Stress & Anxiety', query: 'I feel anxious, restless, and unable to focus today.' },
  ];

  return (
    <aside className="w-full lg:w-80 shrink-0 flex flex-col gap-4">
      {/* Container Glass Panel */}
      <div className="glass-card rounded-2xl p-4 transition-all duration-300 flex flex-col gap-4 relative">
        
        {/* Mobile Close Button */}
        {onCloseMobile && (
          <button
            onClick={onCloseMobile}
            className="lg:hidden absolute top-3 right-3 p-1 rounded-lg glass-pill text-slate-500 hover:text-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-indigo-400" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Biometrics & Vitals
            </h2>
          </div>
        </div>

        {/* Health Score Frosted Card (Frosted Glass Theme Signature) */}
        <div className="bg-white/5 rounded-2xl p-4 border border-white/10 backdrop-blur-md">
          <p className="text-slate-400 text-xs uppercase tracking-wider mb-2 font-medium">Health Score</p>
          <div className="flex items-end justify-between">
            <span className="text-3xl font-bold text-white">84</span>
            <span className="text-emerald-400 text-xs font-semibold px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/20">
              +2% today
            </span>
          </div>
          <div className="w-full bg-white/10 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-indigo-500 h-full w-[84%] transition-all duration-500" />
          </div>
        </div>

        {/* Daily Quick Summary */}
        <div className="space-y-2.5 bg-white/5 rounded-2xl p-3 border border-white/10 text-xs">
          <p className="text-slate-400 text-[10px] uppercase tracking-wider font-semibold">Daily Biometrics</p>
          <div className="flex justify-between items-center text-slate-300">
            <span>Heart Rate</span>
            <span className="text-white font-medium">72 bpm</span>
          </div>
          <div className="flex justify-between items-center text-slate-300">
            <span>Sleep Duration</span>
            <span className="text-white font-medium">{vitals.sleepHours}h 24m</span>
          </div>
          <div className="flex justify-between items-center text-slate-300">
            <span>Hydration</span>
            <span className="text-white font-medium">{vitals.waterLiters} / {vitals.waterTargetLiters}L</span>
          </div>
        </div>

        {/* Sub-tab switcher */}
        <div className="grid grid-cols-3 gap-1 p-1 rounded-xl glass-pill">
          <button
            onClick={() => setActiveTab('bmi')}
            className={`py-1.5 text-[11px] font-semibold rounded-lg transition-all ${
              activeTab === 'bmi'
                ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/25'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            BMI Calc
          </button>
          <button
            onClick={() => setActiveTab('water')}
            className={`py-1.5 text-[11px] font-semibold rounded-lg transition-all ${
              activeTab === 'water'
                ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/25'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Hydration
          </button>
          <button
            onClick={() => setActiveTab('symptoms')}
            className={`py-1.5 text-[11px] font-semibold rounded-lg transition-all ${
              activeTab === 'symptoms'
                ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/25'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Symptom Guide
          </button>
        </div>

        {/* TAB 1: BMI CALCULATOR */}
        {activeTab === 'bmi' && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">BMI Metric</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${bmiCat.color}`}>
                {bmiCat.label}
              </span>
            </div>

            <div className="text-center py-2 glass-pill rounded-xl my-1">
              <span className="text-3xl font-extrabold text-teal-700 dark:text-teal-300">{bmiNumber}</span>
              <p className="text-[10px] text-slate-400 mt-0.5">kg/m²</p>
            </div>

            {/* Inputs */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] font-medium text-slate-500 dark:text-slate-400 block mb-1">
                  Height (cm)
                </label>
                <input
                  type="number"
                  value={vitals.heightCm}
                  onChange={(e) => setVitals({ ...vitals, heightCm: Number(e.target.value) || 0 })}
                  className="w-full text-xs font-semibold px-2.5 py-1.5 rounded-lg glass-input text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>
              <div>
                <label className="text-[10px] font-medium text-slate-500 dark:text-slate-400 block mb-1">
                  Weight (kg)
                </label>
                <input
                  type="number"
                  value={vitals.weightKg}
                  onChange={(e) => setVitals({ ...vitals, weightKg: Number(e.target.value) || 0 })}
                  className="w-full text-xs font-semibold px-2.5 py-1.5 rounded-lg glass-input text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>
            </div>

            <button
              onClick={() =>
                onSendSymptomPrompt(
                  `My height is ${vitals.heightCm}cm and weight is ${vitals.weightKg}kg (BMI: ${bmiNumber}). What is an optimal daily caloric intake and nutrient breakdown for maintaining health?`
                )
              }
              className="mt-1 w-full py-1.5 text-xs font-semibold rounded-xl bg-teal-500/10 text-teal-700 dark:text-teal-300 hover:bg-teal-500/20 border border-teal-500/20 transition-all flex items-center justify-center gap-1"
            >
              <span>Ask AI Nutrition Advice</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* TAB 2: HYDRATION TRACKER */}
        {activeTab === 'water' && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Daily Water Target</span>
              <span className="text-xs font-bold text-cyan-600 dark:text-cyan-400">
                {vitals.waterLiters} / {vitals.waterTargetLiters} L
              </span>
            </div>

            {/* Progress Glass Bar */}
            <div className="w-full h-3 rounded-full bg-slate-200/50 dark:bg-slate-800/50 overflow-hidden relative">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 to-teal-400 transition-all duration-500 rounded-full"
                style={{ width: `${Math.min(100, (vitals.waterLiters / vitals.waterTargetLiters) * 100)}%` }}
              />
            </div>

            <div className="flex items-center justify-between gap-2 my-1">
              <button
                onClick={() => handleWaterAdd(-0.25)}
                className="flex-1 py-1.5 rounded-lg glass-pill hover:bg-rose-500/10 text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1 text-xs font-medium"
              >
                <Minus className="w-3.5 h-3.5" /> -250 ml
              </button>
              <button
                onClick={() => handleWaterAdd(0.25)}
                className="flex-1 py-1.5 rounded-lg bg-cyan-600 text-white hover:bg-cyan-500 flex items-center justify-center gap-1 text-xs font-semibold shadow-xs"
              >
                <Plus className="w-3.5 h-3.5" /> +250 ml
              </button>
            </div>

            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed bg-cyan-500/5 p-2 rounded-lg border border-cyan-500/10">
              💡 <strong>Hydration Tip:</strong> Sip water regularly rather than gulping large amounts at once for optimal cellular hydration.
            </p>
          </div>
        )}

        {/* TAB 3: SYMPTOM TRIAGE SELECTOR */}
        {activeTab === 'symptoms' && (
          <div className="flex flex-col gap-2">
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Select a body area to ask Vitalis AI for guidance:
            </span>
            <div className="flex flex-col gap-1.5 max-h-56 overflow-y-auto pr-1">
              {symptomAreas.map((area, idx) => (
                <button
                  key={idx}
                  onClick={() => onSendSymptomPrompt(area.query)}
                  className="w-full p-2 rounded-xl glass-pill hover:glass-card hover:translate-x-1 text-left text-xs font-medium text-slate-700 dark:text-slate-200 flex items-center justify-between transition-all"
                >
                  <span>{area.title}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Emergency Callout Card */}
        <div className="mt-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-800 dark:text-rose-200 flex flex-col gap-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-rose-700 dark:text-rose-300">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>Emergency Guidance</span>
          </div>
          <p className="text-[11px] leading-snug text-slate-600 dark:text-slate-300">
            For urgent chest discomfort, severe dyspnea, or sudden weakness, call emergency services.
          </p>
          <div className="flex items-center gap-1 text-xs font-bold text-rose-600 dark:text-rose-400 mt-1">
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Emergency Services: 911 / 112</span>
          </div>
        </div>

      </div>
    </aside>
  );
};
