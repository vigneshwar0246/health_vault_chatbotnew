import React from 'react';
import { HealthPreset } from '../types';
import { Apple, HeartPulse, Stethoscope, Moon, Droplets, Dumbbell } from 'lucide-react';

interface Props {
  onSelectPrompt: (prompt: string) => void;
}

export const HEALTH_PRESETS: HealthPreset[] = [
  {
    id: '1',
    icon: 'Stethoscope',
    title: 'Symptom Helper',
    description: 'Check mild symptoms',
    category: 'symptom',
    prompt: 'I have a mild headache and feel fatigue after sitting at my desk. What are potential general causes and self-care tips?',
  },
  {
    id: '2',
    icon: 'Apple',
    title: 'Balanced Nutrition',
    description: '1-day meal plan',
    category: 'nutrition',
    prompt: 'Can you provide a 1-day balanced, anti-inflammatory meal plan with high protein, fresh greens, and good fats?',
  },
  {
    id: '3',
    icon: 'HeartPulse',
    title: 'Stress Relief',
    description: '5-min calm exercise',
    category: 'mental',
    prompt: 'Give me a quick 5-minute deep diaphragmatic breathing and progressive muscle relaxation exercise to lower stress now.',
  },
  {
    id: '4',
    icon: 'Moon',
    title: 'Sleep Hygiene',
    description: 'Improve sleep depth',
    category: 'sleep',
    prompt: 'What are evidence-based sleep hygiene tips to help me fall asleep faster and get deeper restful sleep?',
  },
  {
    id: '5',
    icon: 'Droplets',
    title: 'Hydration Target',
    description: 'Water & electrolytes',
    category: 'nutrition',
    prompt: 'How much water should I drink daily for optimal cellular health, and what are subtle early signs of dehydration?',
  },
  {
    id: '6',
    icon: 'Dumbbell',
    title: 'Posture Workout',
    description: '15-min home routine',
    category: 'fitness',
    prompt: 'Suggest a 15-minute low-impact posture and mobility routine I can do at home without equipment.',
  },
];

export const QuickPromptPills: React.FC<Props> = ({ onSelectPrompt }) => {
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Stethoscope':
        return <Stethoscope className="w-4 h-4 text-rose-500 dark:text-rose-400" />;
      case 'Apple':
        return <Apple className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />;
      case 'HeartPulse':
        return <HeartPulse className="w-4 h-4 text-pink-500 dark:text-pink-400" />;
      case 'Moon':
        return <Moon className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />;
      case 'Droplets':
        return <Droplets className="w-4 h-4 text-cyan-500 dark:text-cyan-400" />;
      case 'Dumbbell':
        return <Dumbbell className="w-4 h-4 text-amber-500 dark:text-amber-400" />;
      default:
        return <HeartPulse className="w-4 h-4 text-teal-500" />;
    }
  };

  return (
    <div className="w-full my-3">
      <div className="flex items-center justify-between mb-2 px-1">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Quick Health Topics & Prompts
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {HEALTH_PRESETS.map((preset) => (
          <button
            key={preset.id}
            onClick={() => onSelectPrompt(preset.prompt)}
            className="group flex flex-col items-start p-3 text-left bg-white/5 border border-white/10 hover:bg-white/10 hover:-translate-y-0.5 rounded-2xl transition-all duration-200 backdrop-blur-md shadow-lg"
          >
            <div className="flex items-center gap-2 mb-1">
              <div className="p-1.5 rounded-xl bg-white/10 shadow-xs group-hover:scale-110 transition-transform border border-white/10">
                {renderIcon(preset.icon)}
              </div>
              <span className="text-xs font-bold text-white line-clamp-1">
                {preset.title}
              </span>
            </div>
            <span className="text-[11px] text-slate-400 line-clamp-1">
              {preset.description}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
