import { useEffect, useRef, useState } from 'react';
import { api } from '../api/client.js';

function getVisitorId() {
  const savedId = localStorage.getItem('chat_visitor_id');
  if (savedId) return savedId;

  let visitorId;
  if (typeof globalThis.crypto?.randomUUID === 'function') {
    visitorId = globalThis.crypto.randomUUID();
  } else {
    const bytes = typeof globalThis.crypto?.getRandomValues === 'function'
      ? globalThis.crypto.getRandomValues(new Uint8Array(16))
      : Array.from({ length: 16 }, () => Math.floor(Math.random() * 256));
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
    visitorId = `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  }
  localStorage.setItem('chat_visitor_id', visitorId);
  return visitorId;
}

export default function ChatWidget() {
  const [visitorId] = useState(getVisitorId);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [connected, setConnected] = useState(true);
  const [sending, setSending] = useState(false);
  const lastMessageId = useRef(0);
  const messageList = useRef(null);
  const textArea = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    let active = true;
    const poll = async () => {
      try {
        const { data } = await api.get(`/chat/${visitorId}/messages`, {
          params: { after: lastMessageId.current || undefined },
        });
        if (!active) return;
        setConnected(true);
        setMessages((current) => {
          const knownIds = new Set(current.map((message) => message.id));
          const additions = data.messages.filter((message) => !knownIds.has(message.id));
          if (additions.length) {
            lastMessageId.current = Math.max(lastMessageId.current, ...additions.map((message) => message.id));
          }
          return [...current, ...additions];
        });
      } catch {
        if (active) setConnected(false);
      }
    };
    poll();
    const intervalId = window.setInterval(poll, 3000);
    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, [isOpen, visitorId]);

  useEffect(() => {
    messageList.current?.scrollTo({ top: messageList.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (!isOpen) return undefined;
    textArea.current?.focus();
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isOpen]);

  const send = async (event) => {
    event.preventDefault();
    const message = text.trim();
    if (!message || sending) return;
    setSending(true);
    setError('');
    try {
      const { data } = await api.post(`/chat/${visitorId}/messages`, { text: message });
      lastMessageId.current = Math.max(lastMessageId.current, data.id);
      setMessages((current) => current.some((item) => item.id === data.id) ? current : [...current, data]);
      setText('');
    } catch (requestError) {
      setError(requestError.response?.data?.error || 'Could not send your message. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      {isOpen && (
        <section className="mb-3 flex h-[min(32rem,calc(100dvh-7rem))] w-[min(23rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f10] shadow-2xl" aria-label="Chat with EVISU">
          <header className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-[0.1em]">Talk to us</h2>
              <p className="mt-1 text-[10px] text-white/45">{connected ? 'Live chat · replies while you’re here' : 'Reconnecting…'}</p>
            </div>
            <button type="button" className="btn-ghost px-3 py-1.5" onClick={() => setIsOpen(false)} aria-label="Close chat">×</button>
          </header>
          <div ref={messageList} className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
            {messages.length === 0 && (
              <p className="rounded-xl bg-white/[0.05] p-3 text-sm text-white/60">Hi! Send us a message and our team will reply here while you’re online.</p>
            )}
            {messages.map((message) => (
              <div key={message.id} className={`max-w-[85%] rounded-xl px-3 py-2 text-sm ${message.sender === 'visitor' ? 'ml-auto bg-white text-black' : 'bg-white/[0.08] text-white'}`}>
                <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.12em] opacity-55">{message.sender === 'visitor' ? 'You' : 'EVISU'}</p>
                <p className="whitespace-pre-wrap break-words">{message.text}</p>
              </div>
            ))}
          </div>
          <form onSubmit={send} className="border-t border-white/10 p-3">
            {error && <p role="alert" className="mb-2 text-xs text-red-300">{error}</p>}
            <div className="flex items-end gap-2">
              <textarea
                ref={textArea}
                className="input max-h-28 min-h-11 resize-none"
                rows={1}
                maxLength={1000}
                aria-label="Your message"
                placeholder="Write a message…"
                value={text}
                onChange={(event) => {
                  setText(event.target.value);
                  event.target.style.height = '44px';
                  event.target.style.height = `${Math.min(event.target.scrollHeight, 112)}px`;
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && !event.shiftKey) {
                    event.preventDefault();
                    event.currentTarget.form?.requestSubmit();
                  }
                }}
              />
              <button className="btn px-4 py-3" type="submit" disabled={!text.trim() || sending} aria-label="Send message">Send</button>
            </div>
          </form>
        </section>
      )}
      <button type="button" onClick={() => setIsOpen((open) => !open)} className="ml-auto flex h-14 items-center gap-2 rounded-full border border-white/20 bg-white px-5 text-xs font-black uppercase tracking-[0.1em] text-black shadow-xl transition hover:bg-[#cbd1d5]" aria-expanded={isOpen}>
        <span aria-hidden="true">✦</span> {isOpen ? 'Close chat' : 'Chat with us'}
      </button>
    </div>
  );
}
