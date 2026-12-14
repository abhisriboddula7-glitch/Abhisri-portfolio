import { ArrowRight, MessageSquare, Send, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import type {
  CertificationItem,
  ChatMessage,
  ProjectItem,
  SocialLinks,
} from '../types/portfolio';
import { answerPortfolioQuestion } from '../utils/portfolioAssistant';

interface PortfolioChatbotProps {
  projects: ProjectItem[];
  certifications: CertificationItem[];
  socialLinks: SocialLinks;
}

const STARTER_PROMPTS = [
  "What is Abhisri's CGPA and college?",
  'Tell me about her Python projects',
  'Which AI certifications does she hold?',
  'Is she open to internships?',
];

export function PortfolioChatbot({
  projects,
  certifications,
  socialLinks,
}: PortfolioChatbotProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Hi! I'm Ask Abhi's Portfolio. Ask me about Abhisri's B.Tech studies, skills, projects, certifications, resume, or internship availability.",
      timestamp: 'Now',
    },
  ]);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    const now = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: now,
    };

    const reply = answerPortfolioQuestion(trimmed, {
      projects,
      certifications,
      socialLinks,
    });

    const assistantMsg: ChatMessage = {
      id: `bot-${Date.now() + 1}`,
      sender: 'assistant',
      text: reply.text,
      timestamp: now,
      relatedSection: reply.relatedSection,
    };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    setInput('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.aside
            aria-label="Ask Abhi's Portfolio Assistant"
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-[calc(100vw-2.5rem)] sm:w-[370px] max-h-[520px] flex flex-col rounded-2xl border border-zinc-200/90 dark:border-white/15 bg-white/95 dark:bg-[#111118]/95 glass-surface shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3.5 border-b border-zinc-200/80 dark:border-white/10 flex items-center justify-between gap-3 bg-gradient-to-r from-violet-600/10 to-purple-500/10">
              <div>
                <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-white">
                  Ask Abhi's Portfolio
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Instant Q&A from verified portfolio facts
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close portfolio assistant"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={listRef}
              className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[240px]"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-violet-600 text-white rounded-br-sm'
                        : 'bg-zinc-100 dark:bg-white/10 text-zinc-800 dark:text-zinc-100 rounded-bl-sm'
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.relatedSection && (
                      <a
                        href={msg.relatedSection.href}
                        onClick={() => setOpen(false)}
                        className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-violet-700 dark:text-violet-300 hover:underline"
                      >
                        <span>{msg.relatedSection.label}</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Starter Prompts */}
            <div className="px-4 py-2 border-t border-zinc-200/70 dark:border-white/10 flex flex-wrap gap-1.5 bg-zinc-50/70 dark:bg-white/[0.02]">
              {STARTER_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendQuestion(prompt)}
                  className="text-left text-[11px] font-medium px-2.5 py-1 rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#171722] text-zinc-700 dark:text-zinc-200 hover:border-violet-400 transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendQuestion(input);
              }}
              className="p-3 border-t border-zinc-200/80 dark:border-white/10 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about skills, projects, CGPA..."
                aria-label="Ask a question about Abhisri's portfolio"
                className="flex-1 rounded-xl border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#0D0D14] px-3 py-2 text-xs text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
              <button
                type="submit"
                aria-label="Send question"
                className="w-9 h-9 rounded-xl bg-violet-600 hover:bg-violet-700 text-white flex items-center justify-center shrink-0 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Toggle Ask Abhi's Portfolio assistant"
        className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-zinc-950 dark:bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
      >
        <MessageSquare className="w-4 h-4" />
        <span>Ask Abhi's Portfolio</span>
      </button>
    </div>
  );
}
