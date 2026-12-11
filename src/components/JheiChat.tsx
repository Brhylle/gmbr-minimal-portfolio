import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Send,
  RotateCcw,
  ShieldCheck,
  AlertCircle,
  FileText,
  Download,
  ExternalLink,
} from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

const STARTER_PROMPTS = [
  'Can I download your resume?',
  'Who is Jhei?',
  'What is your primary tech stack?',
  'How do I contact you?',
];

export default function JheiChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: "Hi! I'm **Jhei**, Jheizon's portfolio assistant. Ask me anything about his work, skills, or how to get in touch.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen, messages, isLoading]);

  const handleSend = async (textToSend?: string) => {
    const messageContent = (textToSend || input).trim();
    if (!messageContent || isLoading) return;

    if (messageContent.length > 350) {
      setErrorMessage('Please keep your message under 350 characters.');
      return;
    }

    setErrorMessage(null);
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: messageContent,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg.text,
          history: updatedMessages
            .filter((m) => m.id !== 'welcome')
            .slice(-4)
            .map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = await response.json();

      if (!response.ok || data.error) {
        throw new Error(data.error || 'Failed to get response');
      }

      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        role: 'assistant',
        text: data.answer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err: any) {
      console.error('Chat error:', err);
      setErrorMessage(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        text: 'Hi! What would you like to know about Jheizon?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setErrorMessage(null);
  };

  const renderPdfCard = (url: string, key: string) => (
    <div
      key={key}
      className="my-3 rounded-xl border border-border bg-background/90 p-3.5 backdrop-blur-md"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-suit/30 bg-suit/15 text-suit-light">
          <FileText className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="truncate text-xs font-medium text-foreground">
              Dela_Cruz_Resume.pdf
            </span>
            <span className="inline-flex items-center gap-0.5 rounded-full bg-suit/15 px-1.5 py-0.5 font-mono text-[10px] text-suit-light">
              <ShieldCheck className="h-2.5 w-2.5" /> Verified
            </span>
          </div>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            PDF · Official Resume · 182 KB
          </p>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2 border-t border-border/70 pt-2.5">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs text-foreground/90 transition-colors hover:border-suit/50 hover:text-foreground"
        >
          <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
          <span>View PDF</span>
        </a>
        <a
          href={url}
          download="Dela_Cruz_Jheizon_Brhylle_Resume.pdf"
          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-suit px-3 py-1.5 text-xs font-medium text-background transition-colors hover:bg-suit-light"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Download</span>
        </a>
      </div>
    </div>
  );

  const renderFormattedText = (text: string) => {
    const formatInline = (str: string) => {
      const linkParts = str.split(/(\[[^\]]+\]\([^)]+\))/g);
      return linkParts.map((lPart, lIdx) => {
        const linkMatch = lPart.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (linkMatch) {
          const url = linkMatch[2];
          const label = linkMatch[1];
          const isPdfDocument = url.endsWith('.pdf') || url.includes('Resume.pdf');

          if (isPdfDocument) {
            return renderPdfCard(url, `file-card-${lIdx}`);
          }

          return (
            <a
              key={`link-${lIdx}`}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="break-all font-medium text-suit-light underline underline-offset-2 transition-colors hover:text-foreground"
            >
              {label}
            </a>
          );
        }

        return lPart.split(/(\*\*.*?\*\*)/g).map((part, pIdx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={`b-${pIdx}`} className="font-semibold text-foreground">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return part;
        });
      });
    };

    const lines = text.split('\n');
    return lines.map((line, idx) => {
      const trimmed = line.trim();
      if (!trimmed) return <div key={idx} className="h-1.5" />;

      const pdfMatch = trimmed.match(/\[([^\]]+)\]\(([^)]+\.pdf)\)/i);
      if (pdfMatch) {
        return renderPdfCard(pdfMatch[2], `file-card-line-${idx}`);
      }

      const isBullet =
        trimmed.startsWith('- ') || trimmed.startsWith('• ') || trimmed.startsWith('* ');
      const content = isBullet ? trimmed.replace(/^[-•*]\s+/, '') : line;

      if (isBullet) {
        return (
          <div key={idx} className="my-1 flex items-start space-x-2 pl-1">
            <span className="mt-1 text-xs leading-none text-suit">•</span>
            <span className="flex-1 text-foreground/90">{formatInline(content)}</span>
          </div>
        );
      }

      return (
        <div
          key={idx}
          className={
            idx > 0
              ? 'mt-2 leading-relaxed text-foreground/90'
              : 'leading-relaxed text-foreground/90'
          }
        >
          {formatInline(content)}
        </div>
      );
    });
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              className="relative"
            >
              <button
                id="jhei-chat-toggle-btn"
                onClick={() => setIsOpen(true)}
                className="group flex items-center gap-2.5 rounded-full border border-border bg-surface/90 py-2 pl-2 pr-4 text-foreground shadow-lg backdrop-blur-md transition-all duration-200 hover:border-suit/60 hover:bg-surface-elevated focus:outline-none focus:ring-2 focus:ring-suit/40"
                aria-label="Open Jhei AI Assistant"
              >
                <div className="relative h-7 w-7 overflow-hidden rounded-full border border-suit/40">
                  <img
                    src="/portrait.jpg"
                    alt=""
                    className="h-full w-full object-cover object-top"
                  />
                  <span className="absolute bottom-0 right-0 h-2 w-2 rounded-full border border-surface bg-brass" />
                </div>
                <span className="font-mono text-xs tracking-wide text-foreground/90 group-hover:text-foreground">
                  Ask Jhei
                </span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-4 z-50 flex h-[540px] max-h-[82vh] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-border bg-background/95 shadow-2xl backdrop-blur-xl sm:right-6 sm:w-[400px]"
          >
            <div className="flex items-center justify-between border-b border-border/80 bg-surface/70 px-4 py-3.5">
              <div className="flex items-center gap-3">
                <div className="relative h-9 w-9 overflow-hidden rounded-full border border-suit/40">
                  <img
                    src="/portrait.jpg"
                    alt="Jhei assistant"
                    className="h-full w-full object-cover object-top"
                  />
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-surface bg-brass" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-medium tracking-tight text-foreground">
                      Jhei
                    </h3>
                    <span className="rounded bg-suit/20 px-1.5 py-0.5 font-mono text-[10px] text-suit-light">
                      AI
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">Portfolio Assistant</p>
                </div>
              </div>

              <div className="flex items-center gap-1 text-muted-foreground">
                <button
                  onClick={handleReset}
                  title="Reset conversation"
                  className="rounded-lg p-1.5 transition-colors hover:bg-surface-elevated hover:text-foreground"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  title="Close chat"
                  className="rounded-lg p-1.5 transition-colors hover:bg-surface-elevated hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 border-b border-border/50 bg-surface/40 px-4 py-1.5 text-[11px] text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-suit" />
              <span className="truncate">Grounded resume knowledge with PII guardrails</span>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-4 text-sm">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 leading-relaxed ${
                      msg.role === 'user'
                        ? 'rounded-br-none bg-suit text-background'
                        : 'rounded-bl-none border border-border/80 bg-surface text-foreground/90'
                    }`}
                  >
                    {msg.role === 'user' ? msg.text : renderFormattedText(msg.text)}
                  </div>
                  <span className="mt-1 px-1 font-mono text-[10px] text-muted-foreground/60">
                    {msg.timestamp}
                  </span>
                </div>
              ))}

              {isLoading && (
                <div className="flex items-start gap-2">
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-none border border-border/80 bg-surface px-4 py-3">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-suit" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-suit [animation-delay:0.2s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-suit [animation-delay:0.4s]" />
                  </div>
                </div>
              )}

              {errorMessage && (
                <div className="flex items-center gap-2 rounded-lg border border-brass/30 bg-brass/10 p-2.5 text-xs text-brass">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {messages.length <= 2 && !isLoading && (
              <div className="flex flex-wrap gap-1.5 border-t border-border/50 bg-surface/30 px-4 py-2.5">
                {STARTER_PROMPTS.map((prompt, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(prompt)}
                    className="rounded-full border border-border/80 bg-surface px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-suit/50 hover:text-foreground"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            <div className="border-t border-border/80 bg-surface/50 p-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="relative flex items-center"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  maxLength={350}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about skills, experience, or contact..."
                  className="w-full rounded-xl border border-border bg-background/90 py-2.5 pl-3.5 pr-20 text-sm text-foreground placeholder-muted-foreground/60 transition-colors focus:border-suit/60 focus:outline-none"
                  disabled={isLoading}
                />
                <div className="absolute right-2 flex items-center gap-1.5">
                  <span className="hidden font-mono text-[10px] text-muted-foreground/60 sm:inline">
                    {input.length}/350
                  </span>
                  <button
                    type="submit"
                    disabled={!input.trim() || isLoading}
                    className="rounded-lg bg-suit p-1.5 text-background transition-colors hover:bg-suit-light disabled:opacity-40"
                    aria-label="Send message"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
