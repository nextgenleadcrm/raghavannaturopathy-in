import { useEffect, useRef, useState } from 'react';

// Chat widget. Only mounted when PUBLIC_CHAT_ENABLED is "true" (see BaseLayout.astro).
// Messages go to /api/chat (or PUBLIC_CHAT_ENDPOINT), which forwards them to n8n.
// The text comes in the page's language from BaseLayout ("chat" in src/i18n/<lang>.json).
type Msg = { role: 'bot' | 'user'; text: string };

const ENDPOINT: string = import.meta.env.PUBLIC_CHAT_ENDPOINT || '/api/chat';

function getSessionId(): string {
  const key = 'raghavan-chat-session';
  let id = sessionStorage.getItem(key);
  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem(key, id);
  }
  return id;
}

export default function ChatWidget({ text }: { text: Record<string, string> }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([{ role: 'bot', text: text.greeting }]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, busy]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    setInput('');
    setMessages((m) => [...m, { role: 'user', text }]);
    setBusy(true);
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ message: text, sessionId: getSessionId() }),
      });
      const data = await res.json().catch(() => ({}));
      setMessages((m) => [
        ...m,
        { role: 'bot', text: typeof data.reply === 'string' ? data.reply : text.error },
      ]);
    } catch {
      setMessages((m) => [...m, { role: 'bot', text: text.connectionError }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed bottom-24 right-4 z-50 flex flex-col items-end gap-3 md:bottom-6 md:right-6">
      {open && (
        <section
          aria-label={text.panelLabel}
          className="flex h-[480px] w-[min(360px,calc(100vw-2rem))] flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg"
        >
          <header className="flex items-center justify-between bg-navy px-4 py-3 text-white">
            <p className="text-sm font-bold">{text.title}</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={text.closeLabel}
              className="rounded px-2 py-1 text-lg leading-none hover:bg-white/10"
            >
              ×
            </button>
          </header>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-mist p-4">
            {messages.map((m, i) => (
              <div key={i} className={m.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                <p
                  className={
                    m.role === 'user'
                      ? 'max-w-[85%] rounded-lg bg-navy px-3 py-2 text-sm text-white'
                      : 'max-w-[85%] rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-title'
                  }
                >
                  {m.text}
                </p>
              </div>
            ))}
            {busy && <p className="text-xs text-body">{text.typing}</p>}
          </div>

          <form onSubmit={send} className="flex gap-2 border-t border-gray-200 p-3">
            <label className="sr-only" htmlFor="chat-input">
              {text.inputLabel}
            </label>
            <input
              id="chat-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={1000}
              placeholder={text.placeholder}
              className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm text-title focus:border-navy focus:outline-none"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              className="rounded-md bg-navy px-4 py-2 text-sm font-bold text-white disabled:opacity-50"
            >
              {text.send}
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="rounded-full bg-navy px-5 py-3 text-sm font-bold text-white shadow-lg hover:bg-navy-hover"
      >
        {open ? text.close : text.open}
      </button>
    </div>
  );
}
