import React, { useState, useEffect, useRef } from 'react';
import { Message, UserVitals, ColorTheme } from './types';
import { GlassBackground } from './components/GlassBackground';
import { HeaderNav } from './components/HeaderNav';
import { QuickPromptPills } from './components/QuickPromptPills';
import { ChatMessage } from './components/ChatMessage';
import { VitalsGlassPanel } from './components/VitalsGlassPanel';
import { GlassInputArea } from './components/GlassInputArea';
import { DisclaimerModal } from './components/DisclaimerModal';
import { Activity, Sparkles, AlertCircle } from 'lucide-react';

const INITIAL_MESSAGE: Message = {
  id: 'init-1',
  role: 'assistant',
  content: `Hello! 👋 I am **Vitalis AI**, your glassmorphic health and wellness companion.

I am here to help you explore evidence-based nutrition tips, stress relief exercises, sleep hygiene habits, and answer general wellness queries.

How can I assist your health journey today? You can try one of the quick prompt pills below or calculate your **BMI & Hydration Target** in the side panel!`,
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
};

export default function App() {
  // Theme & Dark Mode State
  const [theme, setTheme] = useState<ColorTheme>('indigo');
  const [isDark, setIsDark] = useState<boolean>(true);

  // Disclaimer Modal State
  const [showDisclaimer, setShowDisclaimer] = useState<boolean>(false);

  // Vitals Panel State (Desktop & Mobile)
  const [isVitalsOpen, setIsVitalsOpen] = useState<boolean>(true);

  // Quick Presets visibility
  const [showPresets, setShowPresets] = useState<boolean>(true);

  // Vitals State
  const [vitals, setVitals] = useState<UserVitals>(() => {
    const saved = localStorage.getItem('vitalis_vitals');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return {
      heightCm: 172,
      weightKg: 68,
      waterLiters: 1.25,
      waterTargetLiters: 2.5,
      sleepHours: 7.5,
      mood: 'calm',
    };
  });

  // Messages State
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('vitalis_chat_history');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) { /* ignore */ }
    }
    return [INITIAL_MESSAGE];
  });

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Sync dark class on document element
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Persist messages & vitals to LocalStorage
  useEffect(() => {
    localStorage.setItem('vitalis_chat_history', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('vitalis_vitals', JSON.stringify(vitals));
  }, [vitals]);

  // Scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (userText: string) => {
    if (!userText.trim() || isLoading) return;

    setErrorMessage(null);
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: userText,
      timestamp: timeStr,
    };

    const updatedHistory = [...messages, newMsg];
    setMessages(updatedHistory);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: updatedHistory.map((m) => ({ role: m.role, content: m.content })),
          userVitals: {
            bmi: (vitals.weightKg / Math.pow(vitals.heightCm / 100, 2)).toFixed(1),
            waterLiters: vitals.waterLiters,
            sleepHours: vitals.sleepHours,
            mood: vitals.mood,
          },
        }),
      });

      if (!response.ok) {
        throw new Error(`Server returned status ${response.status}`);
      }

      const data = await response.json();

      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.text || "I'm sorry, I couldn't generate a response at this moment.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error('Failed to send message:', err);
      setErrorMessage('Unable to connect to Vitalis AI server. Please check your internet connection.');
      
      // Fallback response for offline resilience
      const fallbackMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I am having trouble reaching the AI server right now. Here is a general health reminder: **Stay hydrated, take breaks from screen time every 45 minutes, and practice 5 deep breaths.** Please try again in a few moments!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    if (window.confirm('Clear all conversation history?')) {
      setMessages([INITIAL_MESSAGE]);
      localStorage.removeItem('vitalis_chat_history');
    }
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-500 selection:bg-teal-500 selection:text-white ${isDark ? 'dark' : ''}`}>
      
      {/* Glassmorphic Background Canvas */}
      <GlassBackground theme={theme} isDark={isDark} />

      {/* Glass Navigation Bar */}
      <HeaderNav
        theme={theme}
        setTheme={setTheme}
        isDark={isDark}
        setIsDark={setIsDark}
        onOpenDisclaimer={() => setShowDisclaimer(true)}
        onToggleVitalsPanel={() => setIsVitalsOpen(!isVitalsOpen)}
        isVitalsOpen={isVitalsOpen}
      />

      {/* Main Glass Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-2 flex gap-4 overflow-hidden relative">
        
        {/* Central Chat Container */}
        <section className="flex-1 flex flex-col min-w-0 glass-card rounded-3xl p-3 sm:p-5 shadow-2xl transition-all duration-300 relative overflow-hidden">
          
          {/* Top Chat Info Subheader */}
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-white/10 px-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs font-semibold text-slate-200">
                Frosted Glass AI Health Assistant Session
              </span>
            </div>
            <button
              onClick={() => setShowDisclaimer(true)}
              className="text-[11px] text-amber-300 font-medium hover:underline flex items-center gap-1"
            >
              <span>Disclaimer Notice</span>
            </button>
          </div>

          {/* Quick Prompts Presets Bar */}
          {showPresets && (
            <div className="animate-fadeIn">
              <QuickPromptPills onSelectPrompt={handleSendMessage} />
            </div>
          )}

          {/* Chat Messages List */}
          <div className="flex-1 overflow-y-auto px-2 py-2 scroll-smooth space-y-2 min-h-[350px]">
            {messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} />
            ))}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex items-center gap-3 my-3 p-3 rounded-2xl glass-card max-w-xs animate-pulse">
                <div className="w-8 h-8 rounded-xl bg-indigo-500 text-white flex items-center justify-center">
                  <Activity className="w-4 h-4 animate-spin" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-indigo-300">
                    Vitalis AI is crafting response...
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}

            {errorMessage && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Glass Area */}
          <GlassInputArea
            onSendMessage={handleSendMessage}
            isLoading={isLoading}
            onClearChat={handleClearChat}
            onTogglePresets={() => setShowPresets(!showPresets)}
            showPresets={showPresets}
          />

        </section>

        {/* Biometrics & Tools Side Panel (Desktop Sticky & Mobile Overlay) */}
        {isVitalsOpen && (
          <div className="hidden lg:block">
            <VitalsGlassPanel
              vitals={vitals}
              setVitals={setVitals}
              onSendSymptomPrompt={handleSendMessage}
            />
          </div>
        )}

        {/* Mobile Vitals Drawer */}
        {isVitalsOpen && (
          <div className="lg:hidden fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm p-4 flex justify-end">
            <div className="w-full max-w-xs h-full overflow-y-auto">
              <VitalsGlassPanel
                vitals={vitals}
                setVitals={setVitals}
                onSendSymptomPrompt={handleSendMessage}
                onCloseMobile={() => setIsVitalsOpen(false)}
              />
            </div>
          </div>
        )}

      </main>

      {/* Footer Disclaimer Bar */}
      <footer className="py-2 text-center text-[11px] text-slate-500 dark:text-slate-400 glass-card mx-4 my-2 rounded-xl">
        <p>
          Vitalis Glassmorphic Health Assistant • AI content for informational guidance only • Not a substitute for professional medical care.
        </p>
      </footer>

      {/* Disclaimer Modal */}
      <DisclaimerModal isOpen={showDisclaimer} onClose={() => setShowDisclaimer(false)} />

    </div>
  );
}
