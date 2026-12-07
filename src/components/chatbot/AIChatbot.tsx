"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUp,
  CalendarCheck,
  MessageCircle,
  Phone,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { getApiUrl, API_CONFIG } from "@/config/api";
import { company } from "@/data/siteData";
import { composeLocalAnswer, KnowledgeIndex, type ChatLink } from "@/lib/chatbot/engine";
import type { KnowledgeBase } from "@/lib/chatbot/knowledge";
import { ChatMarkdown, safeHref } from "./ChatMarkdown";
import "./chatbot.css";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  links?: ChatLink[];
  /** "ai" = answered by Claude, "local" = answered from the on-page knowledge base. */
  source?: "ai" | "local";
};

const STORAGE_KEY = "aiitzone-assistant-v1";
const TEASER_KEY = "aiitzone-assistant-teaser";
const MAX_INPUT = 1000;
const REQUEST_TIMEOUT_MS = 35_000;
/** API errors that mean "AI is switched off" — stop calling the server for this visit. */
const AI_OFF_CODES = new Set(["AI_NOT_CONFIGURED", "AI_UNAVAILABLE"]);
const HIDDEN_ON = [/^\/admin/];

const FALLBACK_SUGGESTIONS = [
  "What services does AIITZone offer?",
  "How much does a website cost?",
  "Tell me about the HRMS package",
  "How can I contact your team?",
];

const WELCOME: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi there! 👋 I'm the **AIITZone AI Assistant**.\n\nAsk me anything about our software, AI and digital services — packages and pricing, industry solutions, timelines, or how to get started.",
};

let knowledgePromise: Promise<KnowledgeIndex> | null = null;
function loadKnowledge(): Promise<KnowledgeIndex> {
  if (!knowledgePromise) {
    knowledgePromise = fetch("/chatbot-knowledge.json", { cache: "force-cache" })
      .then((response) => {
        if (!response.ok) throw new Error(`knowledge ${response.status}`);
        return response.json() as Promise<KnowledgeBase>;
      })
      .then((kb) => new KnowledgeIndex(kb))
      .catch((error) => {
        knowledgePromise = null;
        throw error;
      });
  }
  return knowledgePromise;
}

const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

function hasLinks(markdown: string) {
  return /\[[^\]]+\]\([^)\s]+\)/.test(markdown);
}

export function AIChatbot() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>(FALLBACK_SUGGESTIONS);
  const [teaser, setTeaser] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  const aiEnabledRef = useRef(true);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const panelId = useId();
  const titleId = useId();

  const hidden = HIDDEN_ON.some((pattern) => pattern.test(pathname));

  /* ---- restore & persist the conversation for this browser tab ---------- */
  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ChatMessage[];
        if (Array.isArray(parsed) && parsed.length) setMessages(parsed.slice(-40));
      }
    } catch {
      /* storage unavailable */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-40)));
    } catch {
      /* storage unavailable */
    }
  }, [messages, hydrated]);

  /* ---- gentle one-time teaser bubble ------------------------------------ */
  useEffect(() => {
    if (hidden) return;
    let shown = false;
    try {
      shown = window.sessionStorage.getItem(TEASER_KEY) === "1";
    } catch {
      /* ignore */
    }
    if (shown) return;
    const timer = window.setTimeout(() => {
      setTeaser(true);
      try {
        window.sessionStorage.setItem(TEASER_KEY, "1");
      } catch {
        /* ignore */
      }
    }, 9000);
    return () => window.clearTimeout(timer);
  }, [hidden]);

  /* ---- open / close behaviour -------------------------------------------- */
  useEffect(() => {
    if (!open) return;
    setTeaser(false);
    loadKnowledge()
      .then((index) => {
        if (index.kb.suggestions?.length) setSuggestions(index.kb.suggestions);
      })
      .catch(() => undefined);
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 120);
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.classList.add("aic-open");
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("aic-open");
    };
  }, [open]);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTo({ top: list.scrollHeight, behavior: "smooth" });
  }, [messages, busy, open]);

  useEffect(() => () => abortRef.current?.abort(), []);

  const closeOnSmallScreens = useCallback(() => {
    if (window.matchMedia("(max-width: 639px)").matches) setOpen(false);
  }, []);

  /* ---- asking ------------------------------------------------------------ */
  const ask = useCallback(
    async (raw: string) => {
      const question = raw.trim().slice(0, MAX_INPUT);
      if (!question || busy) return;

      const userMessage: ChatMessage = { id: newId(), role: "user", content: question };
      const history = messages
        .filter((message) => message.id !== WELCOME.id)
        .slice(-10)
        .map(({ role, content }) => ({ role, content }));

      setMessages((current) => [...current, userMessage]);
      setInput("");
      setBusy(true);

      let index: KnowledgeIndex | null = null;
      try {
        index = await loadKnowledge();
      } catch {
        index = null;
      }

      // Rank with the previous question too, so follow-ups ("how much is it?") keep their topic.
      const previousQuestion = [...history].reverse().find((turn) => turn.role === "user")?.content ?? "";
      const ranked = index ? index.search(`${question} ${question.split(/\s+/).length < 6 ? previousQuestion : ""}`, 6) : [];

      let reply: ChatMessage | null = null;

      if (aiEnabledRef.current) {
        const controller = new AbortController();
        abortRef.current = controller;
        const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
        try {
          const response = await fetch(getApiUrl(API_CONFIG.ENDPOINTS.CHAT_ASK), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              message: question,
              history,
              contextIds: ranked.map((item) => item.doc.id),
              page: pathname,
            }),
            signal: controller.signal,
          });
          const data = (await response.json().catch(() => null)) as
            | { success: true; data: { answer: string } }
            | { success: false; error?: { code?: string; message?: string } }
            | null;

          if (data && data.success && data.data.answer) {
            const links = hasLinks(data.data.answer)
              ? []
              : ranked.slice(0, 2).map((item) => ({ label: item.doc.title.split(" — ")[0], href: item.doc.url }));
            reply = { id: newId(), role: "assistant", content: data.data.answer, links, source: "ai" };
          } else if (data && !data.success) {
            const code = data.error?.code ?? "";
            if (AI_OFF_CODES.has(code)) aiEnabledRef.current = false;
            if (code === "RATE_LIMITED") {
              reply = {
                id: newId(),
                role: "assistant",
                content: `${data.error?.message ?? "You're sending messages quickly."} Meanwhile, you can reach our team directly at **${company.phone}**.`,
                links: [{ label: "WhatsApp us", href: `https://wa.me/${company.whatsapp}` }],
              };
            }
          } else if (response.status === 404) {
            aiEnabledRef.current = false; // endpoint not deployed: answer locally from now on
          }
        } catch {
          /* network error or timeout — fall through to the local answer */
        } finally {
          window.clearTimeout(timeout);
          abortRef.current = null;
        }
      }

      if (!reply) {
        if (index) {
          const local = composeLocalAnswer(index, question);
          reply = { id: newId(), role: "assistant", content: local.text, links: local.links, source: "local" };
        } else {
          reply = {
            id: newId(),
            role: "assistant",
            content: `I'm having trouble connecting right now. Please reach our team directly at **${company.phone}** or **${company.email}** — we'll be glad to help.`,
            links: [
              { label: "Contact us", href: "/contact-us" },
              { label: "WhatsApp", href: `https://wa.me/${company.whatsapp}` },
            ],
          };
        }
      }

      setMessages((current) => [...current, reply!]);
      setBusy(false);
      window.setTimeout(() => inputRef.current?.focus(), 30);
    },
    [busy, messages, pathname],
  );

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    void ask(input);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      void ask(input);
    }
  };

  const reset = () => {
    abortRef.current?.abort();
    setBusy(false);
    setMessages([WELCOME]);
    setInput("");
    inputRef.current?.focus();
  };

  // Auto-grow the textarea.
  useEffect(() => {
    const element = inputRef.current;
    if (!element) return;
    element.style.height = "auto";
    element.style.height = `${Math.min(element.scrollHeight, 120)}px`;
  }, [input]);

  if (hidden) return null;

  const showSuggestions = messages.length <= 1 && !busy;

  return (
    <>
      {teaser && !open && (
        <div className="aic-teaser" role="status">
          <button type="button" className="aic-teaser-body" onClick={() => setOpen(true)}>
            <strong>Need help choosing a solution?</strong>
            <span>Ask our AI assistant — instant answers, 24/7.</span>
          </button>
          <button type="button" className="aic-teaser-close" aria-label="Dismiss" onClick={() => setTeaser(false)}>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <button
        ref={launcherRef}
        type="button"
        className={`aic-launcher ${open ? "aic-launcher-open" : ""}`}
        aria-label={open ? "Close AI assistant" : "Open AI assistant"}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="aic-launcher-icon aic-launcher-icon-chat" aria-hidden="true">
          <Sparkles className="h-6 w-6" />
        </span>
        <span className="aic-launcher-icon aic-launcher-icon-close" aria-hidden="true">
          <X className="h-6 w-6" />
        </span>
        <span className="aic-launcher-label">Ask AI</span>
      </button>

      <section
        id={panelId}
        className={`aic-panel ${open ? "aic-panel-open" : ""}`}
        role="dialog"
        aria-modal="false"
        aria-labelledby={titleId}
        aria-hidden={!open}
        inert={!open}
      >
        <header className="aic-header">
          <div className="aic-avatar" aria-hidden="true">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="aic-header-text">
            <h2 id={titleId}>AIITZone AI Assistant</h2>
            <p>
              <span className="aic-status-dot" aria-hidden="true" /> Online · Instant answers
            </p>
          </div>
          <button type="button" className="aic-icon-btn" onClick={reset} aria-label="Start a new conversation" title="New conversation">
            <RotateCcw className="h-4 w-4" />
          </button>
          <button type="button" className="aic-icon-btn" onClick={() => setOpen(false)} aria-label="Close assistant" title="Close">
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="aic-messages" ref={listRef} aria-live="polite" aria-relevant="additions">
          {messages.map((message) => (
            <div key={message.id} className={`aic-row aic-row-${message.role}`}>
              {message.role === "assistant" && (
                <div className="aic-bubble-avatar" aria-hidden="true">
                  <Sparkles className="h-3.5 w-3.5" />
                </div>
              )}
              <div className={`aic-bubble aic-bubble-${message.role}`}>
                {message.role === "assistant" ? (
                  <div className="aic-md">
                    <ChatMarkdown text={message.content} onNavigate={closeOnSmallScreens} />
                  </div>
                ) : (
                  <p>{message.content}</p>
                )}
                {!!message.links?.length && (
                  <div className="aic-links">
                    {message.links.map((link) => {
                      const href = safeHref(link.href);
                      if (!href) return null;
                      return href.startsWith("/") ? (
                        <Link key={href} href={href} className="aic-link-chip" onClick={closeOnSmallScreens}>
                          {link.label}
                        </Link>
                      ) : (
                        <a key={href} href={href} className="aic-link-chip" target="_blank" rel="noopener noreferrer">
                          {link.label}
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          ))}

          {busy && (
            <div className="aic-row aic-row-assistant">
              <div className="aic-bubble-avatar" aria-hidden="true">
                <Sparkles className="h-3.5 w-3.5" />
              </div>
              <div className="aic-bubble aic-bubble-assistant aic-typing" aria-label="Assistant is typing">
                <span />
                <span />
                <span />
              </div>
            </div>
          )}

          {showSuggestions && (
            <div className="aic-suggestions" aria-label="Suggested questions">
              {suggestions.map((suggestion) => (
                <button key={suggestion} type="button" className="aic-suggestion" onClick={() => void ask(suggestion)}>
                  {suggestion}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="aic-quick">
          <Link href="/book-demo" className="aic-quick-btn" onClick={closeOnSmallScreens}>
            <CalendarCheck className="h-3.5 w-3.5" /> Book a demo
          </Link>
          <a href={`https://wa.me/${company.whatsapp}`} className="aic-quick-btn" target="_blank" rel="noopener noreferrer">
            <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
          </a>
          <a href={`tel:${company.phone.replace(/\s+/g, "")}`} className="aic-quick-btn">
            <Phone className="h-3.5 w-3.5" /> Call us
          </a>
        </div>

        <form className="aic-form" onSubmit={onSubmit}>
          <label htmlFor={`${panelId}-input`} className="sr-only">
            Ask a question
          </label>
          <textarea
            id={`${panelId}-input`}
            ref={inputRef}
            rows={1}
            value={input}
            maxLength={MAX_INPUT}
            placeholder="Ask about services, pricing, timelines…"
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={onKeyDown}
            disabled={busy}
          />
          <button type="submit" className="aic-send" disabled={busy || !input.trim()} aria-label="Send message">
            <ArrowUp className="h-5 w-5" />
          </button>
        </form>
        <p className="aic-disclaimer">AI assistant · Answers are based on AIITZone.com. Please confirm final quotes with our team.</p>
      </section>
    </>
  );
}
