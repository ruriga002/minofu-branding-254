import { useEffect, useState } from 'react';
import { api } from '../../api/client.js';

export default function AdminChats() {
  const [chats, setChats] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [messages, setMessages] = useState([]);
  const [messagesChatId, setMessagesChatId] = useState('');
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    let active = true;
    const loadChats = async () => {
      try {
        const { data } = await api.get('/admin/chats');
        if (!active) return;
        setChats(data);
        setSelectedId((current) => (
          current && data.some((chat) => chat.visitorId === current)
            ? current
            : data[0]?.visitorId || ''
        ));
        setError('');
      } catch {
        if (active) setError('Could not load active chats. Check your admin session and try again.');
      }
    };
    loadChats();
    const intervalId = window.setInterval(loadChats, 3000);
    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    if (!selectedId) return undefined;
    let active = true;
    const loadMessages = async () => {
      try {
        const { data } = await api.get(`/admin/chats/${selectedId}/messages`);
        if (active) {
          setMessages(data.messages);
          setMessagesChatId(selectedId);
          setError('');
        }
      } catch (requestError) {
        if (active) setError(requestError.response?.data?.error || 'Could not load this conversation.');
      }
    };
    loadMessages();
    const intervalId = window.setInterval(loadMessages, 2500);
    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, [selectedId]);

  const send = async (event) => {
    event.preventDefault();
    const message = text.trim();
    if (!message || !selectedId || sending) return;
    setSending(true);
    setError('');
    try {
      const { data } = await api.post(`/admin/chats/${selectedId}/messages`, { text: message });
      setMessages((current) => current.some((item) => item.id === data.id) ? current : [...current, data]);
      setText('');
    } catch (requestError) {
      setError(requestError.response?.data?.error || 'Could not send your reply. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section>
      <div className="mb-6">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Customer support</p>
        <h1 className="font-display text-4xl uppercase">Live chats</h1>
        <p className="mt-2 text-sm text-white/50">Only visitors with the chat window open appear here.</p>
      </div>
      {error && <p role="alert" className="mb-4 text-sm text-red-300">{error}</p>}
      <div className="grid min-h-[30rem] overflow-hidden rounded-2xl border border-white/10 bg-surface md:grid-cols-[17rem_minmax(0,1fr)]">
        <aside className="border-b border-white/10 md:border-b-0 md:border-r">
          <div className="border-b border-white/10 p-4 text-xs font-bold uppercase tracking-[0.12em] text-white/50">Online visitors · {chats.length}</div>
          {chats.length === 0 ? (
            <p className="p-4 text-sm text-white/45">No visitors are online in chat right now.</p>
          ) : (
            <ul className="max-h-64 overflow-y-auto md:max-h-[30rem]">
              {chats.map((chat) => (
                <li key={chat.visitorId}>
                  <button type="button" onClick={() => setSelectedId(chat.visitorId)} className={`w-full border-b border-white/[0.06] p-4 text-left transition ${selectedId === chat.visitorId ? 'bg-white/[0.08]' : 'hover:bg-white/[0.04]'}`} aria-pressed={selectedId === chat.visitorId}>
                    <span className="block text-xs font-bold">Visitor {chat.visitorId.slice(0, 8)}</span>
                    <span className="mt-1 block truncate text-xs text-white/45">{chat.latestMessage?.text || 'Chat opened'}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </aside>
        <div className="flex min-h-[28rem] flex-col">
          {selectedId ? (
            <>
              <div className="border-b border-white/10 p-4 text-xs font-bold uppercase tracking-[0.1em]">Visitor {selectedId.slice(0, 8)}</div>
              <div className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
                {messagesChatId === selectedId && messages.map((message) => (
                  <div key={message.id} className={`max-w-[85%] rounded-xl px-3 py-2 text-sm ${message.sender === 'admin' ? 'ml-auto bg-white text-black' : 'bg-white/[0.08]'}`}>
                    <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.12em] opacity-55">{message.sender === 'admin' ? 'You' : 'Visitor'}</p>
                    <p className="whitespace-pre-wrap break-words">{message.text}</p>
                  </div>
                ))}
              </div>
              <form onSubmit={send} className="border-t border-white/10 p-3">
                <div className="flex items-end gap-2">
                  <textarea className="input min-h-11 resize-none" rows={1} maxLength={1000} aria-label="Your reply" placeholder="Write a reply…" value={text} onChange={(event) => setText(event.target.value)} />
                  <button className="btn px-4 py-3" type="submit" disabled={!text.trim() || sending}>Send</button>
                </div>
              </form>
            </>
          ) : (
            <p className="m-auto p-6 text-center text-sm text-white/45">Select an active chat to reply.</p>
          )}
        </div>
      </div>
    </section>
  );
}
