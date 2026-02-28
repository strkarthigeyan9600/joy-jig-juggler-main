import { useEffect, useRef, useState } from "react";

type Message = { id: string; role: "user" | "assistant"; text: string };

const API_URL = import.meta.env.DEV ? 'http://localhost:3001/api/chat' : '/api/chat';

export default function ChatBot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<any>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    const globalAny: any = window as any;
    const SpeechRecognition = globalAny.SpeechRecognition || globalAny.webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    const r = new SpeechRecognition();
    r.lang = 'en-US';
    r.interimResults = false;
    r.onresult = (ev: any) => {
      const t = ev.results[0][0].transcript as string;
      setInput((s) => (s ? s + ' ' + t : t));
    };
    r.onend = () => setListening(false);
    recognitionRef.current = r;
  }, []);

  function startListening() {
    const r = recognitionRef.current;
    if (!r) return alert('SpeechRecognition not supported in this browser.');
    try { r.start(); setListening(true); } catch (e) { console.warn(e); }
  }
  function stopListening() { const r = recognitionRef.current; if (r) r.stop(); setListening(false); }

  function speak(text: string) {
    if (!('speechSynthesis' in window)) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }

  function post(role: Message['role'], text: string) {
    const m = { id: String(Date.now()) + Math.random(), role, text };
    setMessages((s) => [...s, m]);
    return m;
  }

  async function sendToServer(text: string) {
    try {
      post('assistant', '...');
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history: messages.map(m => ({ role: m.role, content: m.text })) }),
      });
      const data = await res.json();
      const reply = data?.reply ?? data?.error ?? '(no reply)';
      setMessages((prev) => {
        // replace placeholder
        const copy = [...prev];
        const idx = copy.map(m => m.role).lastIndexOf('assistant');
        if (idx >= 0 && copy[idx].text === '...') copy[idx] = { ...copy[idx], text: reply };
        else copy.push({ id: String(Date.now()), role: 'assistant', text: reply });
        return copy;
      });
      speak(data.reply || reply);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [...prev, { id: String(Date.now()), role: 'assistant', text: 'Error contacting server' }]);
    }
  }

  async function handleSend() {
    const text = input.trim();
    if (!text) return;
    post('user', text);
    setInput('');
    await sendToServer(text);
  }

  return (
    <div className="max-w-2xl mx-auto p-4 bg-white/90 rounded-lg shadow-lg mt-8">
      <h3 className="text-lg font-semibold mb-2">Cultural Guide</h3>
      <div className="h-64 overflow-y-auto p-2 border rounded-md bg-gray-50">
        {messages.map(m => (
          <div key={m.id} className={`mb-2 ${m.role === 'user' ? 'text-right' : 'text-left'}`}>
            <div className={`inline-block px-3 py-1 rounded ${m.role === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-900'}`}>
              {m.text}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <div className="mt-3 flex gap-2 items-center">
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="Ask about cultures, sites, or traditions..." className="flex-1 p-2 border rounded" />
        <div className="flex flex-col gap-2">
          <button onClick={handleSend} className="px-3 py-2 bg-green-600 text-white rounded">Send</button>
          <button onClick={() => listening ? stopListening() : startListening()} className={`px-3 py-2 rounded ${listening ? 'bg-red-500 text-white' : 'bg-gray-200'}`}>{listening ? 'Stop' : 'Mic'}</button>
        </div>
      </div>
      <p className="text-sm text-muted-foreground mt-2">Audio input uses browser SpeechRecognition; audio output uses SpeechSynthesis.</p>
    </div>
  );
}
