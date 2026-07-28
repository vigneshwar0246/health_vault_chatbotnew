import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, MicOff, Sparkles, Trash2, CornerDownLeft } from 'lucide-react';

interface Props {
  onSendMessage: (text: string) => void;
  isLoading: boolean;
  onClearChat: () => void;
  onTogglePresets: () => void;
  showPresets: boolean;
}

export const GlassInputArea: React.FC<Props> = ({
  onSendMessage,
  isLoading,
  onClearChat,
  onTogglePresets,
  showPresets,
}) => {
  const [input, setInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(120, textareaRef.current.scrollHeight)}px`;
    }
  }, [input]);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSendMessage(input.trim());
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  // Simulated Voice Input
  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
    } else {
      setIsRecording(true);
      // Simulate speech to text insertion after 2.5 seconds
      setTimeout(() => {
        setInput((prev) => (prev ? prev + ' ' : '') + 'I have been having trouble sleeping lately and waking up tired.');
        setIsRecording(false);
      }, 2500);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto my-2 sticky bottom-3 px-2 sm:px-0 z-20">
      
      {/* Speech Recording Bar if active */}
      {isRecording && (
        <div className="mb-2 p-2.5 rounded-2xl bg-teal-500/20 border border-teal-500/40 text-teal-800 dark:text-teal-200 flex items-center justify-between text-xs font-semibold animate-pulse">
          <div className="flex items-center gap-2">
            <Mic className="w-4 h-4 text-teal-600 dark:text-teal-300 animate-bounce" />
            <span>Listening to speech... Speak clearly about your health topic</span>
          </div>
          <button
            onClick={() => setIsRecording(false)}
            className="text-[11px] underline hover:text-teal-900"
          >
            Cancel
          </button>
        </div>
      )}

      {/* Main Glass Input Capsule */}
      <form
        onSubmit={handleSubmit}
        className="bg-white/5 border border-white/10 rounded-2xl p-2 sm:p-2.5 flex items-end gap-2 shadow-2xl backdrop-blur-md transition-all focus-within:ring-2 focus-within:ring-indigo-500/50"
      >
        {/* Toggle Presets Pill */}
        <button
          type="button"
          onClick={onTogglePresets}
          className={`p-2.5 rounded-xl transition-all ${
            showPresets
              ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/20'
              : 'glass-pill text-slate-400 hover:text-white'
          }`}
          title="Toggle Prompt Ideas"
        >
          <Sparkles className="w-4 h-4" />
        </button>

        {/* Text Area Input */}
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Describe how you feel or ask a health query..."
          rows={1}
          className="flex-1 bg-transparent border-none text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none resize-none py-1.5 px-1 max-h-32"
        />

        {/* Action Buttons */}
        <div className="flex items-center gap-1">
          {/* Voice Mic Button */}
          <button
            type="button"
            onClick={toggleRecording}
            className={`p-2.5 rounded-xl transition-all ${
              isRecording
                ? 'bg-rose-500 text-white animate-pulse'
                : 'glass-pill text-slate-400 hover:text-white'
            }`}
            title={isRecording ? 'Stop Voice Recording' : 'Voice Assistant Dictation'}
          >
            {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

          {/* Clear Chat Option */}
          <button
            type="button"
            onClick={onClearChat}
            className="p-2.5 rounded-xl glass-pill text-slate-400 hover:text-rose-400 transition-colors hidden sm:flex"
            title="Clear Chat History"
          >
            <Trash2 className="w-4 h-4" />
          </button>

          {/* Send Button */}
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className={`p-2.5 rounded-xl font-medium transition-all duration-300 flex items-center justify-center ${
              input.trim() && !isLoading
                ? 'bg-indigo-500 hover:bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 hover:scale-105 active:scale-95'
                : 'bg-white/5 text-slate-500 cursor-not-allowed border border-white/5'
            }`}
            title="Send Message"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </button>
        </div>
      </form>

      <div className="flex items-center justify-between mt-1 px-3 text-[10px] text-slate-500 dark:text-slate-400">
        <span>Press <strong>Enter</strong> to send • <strong>Shift+Enter</strong> for newline</span>
        <span className="hidden sm:inline">AI Medical Disclaimer Applies</span>
      </div>
    </div>
  );
};
