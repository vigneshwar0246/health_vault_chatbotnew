import React, { useState } from 'react';
import { Message } from '../types';
import { Activity, User, Copy, Check, ThumbsUp, ThumbsDown, ShieldAlert, Sparkles } from 'lucide-react';

interface Props {
  message: Message;
}

export const ChatMessage: React.FC<Props> = ({ message }) => {
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState<boolean | null>(null);

  const isUser = message.role === 'user';

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Helper to highlight potential emergency red flags in response text
  const containsRedFlags =
    !isUser &&
    (message.content.toLowerCase().includes("emergency") ||
      message.content.toLowerCase().includes("chest pain") ||
      message.content.toLowerCase().includes("911") ||
      message.content.toLowerCase().includes("difficulty breathing") ||
      message.content.toLowerCase().includes("call emergency"));

  // Basic formatting parser for bold, headers, and bullet points
  const formatContent = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      // Headers
      if (line.startsWith('### ')) {
        return (
          <h4 key={idx} className="text-sm font-bold text-teal-700 dark:text-teal-300 mt-3 mb-1">
            {line.replace('### ', '')}
          </h4>
        );
      }
      if (line.startsWith('**') && line.endsWith('**') && line.length < 50) {
        return (
          <h5 key={idx} className="text-xs font-bold text-slate-800 dark:text-slate-100 mt-2 mb-0.5">
            {line.replaceAll('**', '')}
          </h5>
        );
      }
      // Bullet points
      if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
        const bulletText = line.trim().substring(2);
        return (
          <li key={idx} className="ml-4 list-disc text-xs leading-relaxed my-0.5">
            {renderBoldText(bulletText)}
          </li>
        );
      }
      // Numbered list
      if (/^\d+\.\s/.test(line.trim())) {
        return (
          <div key={idx} className="ml-2 text-xs leading-relaxed my-0.5 font-medium">
            {renderBoldText(line)}
          </div>
        );
      }
      if (line.trim() === '') {
        return <div key={idx} className="h-1.5" />;
      }
      return (
        <p key={idx} className="text-xs leading-relaxed my-1">
          {renderBoldText(line)}
        </p>
      );
    });
  };

  const renderBoldText = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={i} className="font-semibold text-slate-900 dark:text-white">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  return (
    <div className={`flex gap-3 my-3 max-w-3xl ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}>
      
      {/* Avatar Icon */}
      <div
        className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-md ${
          isUser
            ? 'bg-gradient-to-tr from-indigo-500 to-indigo-600 text-white shadow-indigo-500/25'
            : 'bg-white/10 backdrop-blur-md text-indigo-300 border border-white/10'
        }`}
      >
        {isUser ? <User className="w-4 h-4" /> : <Activity className="w-4 h-4 text-indigo-400" />}
      </div>

      {/* Message Bubble Container */}
      <div className="flex flex-col max-w-[85%] sm:max-w-[80%]">
        
        {/* Role Header */}
        <div className={`flex items-center gap-2 mb-1 px-1 ${isUser ? 'justify-end' : 'justify-start'}`}>
          <span className="text-[11px] font-semibold text-slate-300">
            {isUser ? 'You' : 'Vitalis AI'}
          </span>
          <span className="text-[10px] text-slate-500">
            {message.timestamp}
          </span>
        </div>

        {/* Glass Bubble */}
        <div
          className={`p-4 rounded-2xl transition-all duration-300 text-slate-100 shadow-lg ${
            isUser
              ? 'bubble-user text-white rounded-tr-xs'
              : 'bubble-bot text-slate-100 rounded-tl-xs'
          }`}
        >
          {/* Emergency Warning Callout Banner if detected */}
          {containsRedFlags && (
            <div className="mb-3 p-2.5 rounded-xl bg-rose-500/20 border border-rose-500/30 text-rose-200 flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <p className="text-[11px] font-medium leading-snug">
                <strong>Medical Emergency Warning:</strong> If you or someone around you is experiencing chest pain, severe shortness of breath, sudden numbness, or loss of consciousness, please call emergency medical services immediately.
              </p>
            </div>
          )}

          {/* Formatted Message Body */}
          <div className="prose prose-sm dark:prose-invert max-w-none text-xs sm:text-sm">
            {isUser ? <p className="leading-relaxed whitespace-pre-wrap">{message.content}</p> : formatContent(message.content)}
          </div>

          {/* Footer Actions for AI Messages */}
          {!isUser && (
            <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-400">
              <div className="flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-indigo-400" />
                <span>General Wellness Info</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="p-1 rounded-md hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                  title="Copy message"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => setLiked(liked === true ? null : true)}
                  className={`p-1 rounded-md hover:bg-white/10 transition-colors ${
                    liked === true ? 'text-indigo-400' : 'text-slate-400'
                  }`}
                  title="Helpful response"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setLiked(liked === false ? null : false)}
                  className={`p-1 rounded-md hover:bg-white/10 transition-colors ${
                    liked === false ? 'text-rose-400' : 'text-slate-400'
                  }`}
                  title="Needs improvement"
                >
                  <ThumbsDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
