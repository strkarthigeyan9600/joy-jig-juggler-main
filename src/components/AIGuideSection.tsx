import { Sparkles, MessageCircle, Mic, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Message = { id: number; sender: "user" | "bot"; text: string };

const AIGuideSection = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [listening, setListening] = useState(false);
  const [voiceOnly, setVoiceOnly] = useState(false);
  const [mode, setMode] = useState<'local'|'hf'|'openai'>(() => (localStorage.getItem('ai_mode') as 'local'|'hf'|'openai') || 'local');
  const msgId = useRef(0);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const r = new SpeechRecognition();
      r.lang = "en-US";
      r.interimResults = false;
      recognitionRef.current = r;
    }
  }, []);

  const startListening = () => {
    const r = recognitionRef.current;
    if (!r) return alert("Speech recognition not supported in this browser");
    try {
      r.start();
      setListening(true);
    } catch (e) {
      console.warn(e);
    }
  };

  const stopListening = () => {
    const r = recognitionRef.current;
    if (!r) return;
    r.stop();
    setListening(false);
  };

  const speakText = (text: string) => {
    if (!window.speechSynthesis) return;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
  };

  const sendMessage = (text?: string) => {
    const t = (text ?? input).trim();
    if (!t) return;
    const userMsg: Message = { id: ++msgId.current, sender: "user", text: t };
    setMessages((m) => [...m, userMsg]);
    setInput("");

    // Post to the local chat proxy / API
    const API_URL = import.meta.env.DEV ? "http://localhost:3001/api/chat" : "/api/chat";

    // Add a placeholder assistant message while waiting
    const placeholder: Message = { id: ++msgId.current, sender: "bot", text: "..." };
    setMessages((m) => [...m, placeholder]);

    (async () => {
      try {
        const history = messages.map((m) => ({ role: m.sender === "user" ? "user" : "assistant", content: m.text }));
        const res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: t, history, mode }),
        });
        const data = await res.json();
        const reply = data?.reply ?? data?.error ?? "(no reply)";

        setMessages((prev) => {
          const copy = [...prev];
          const idx = copy.findIndex((m) => m.id === placeholder.id);
          if (idx >= 0) copy[idx] = { ...copy[idx], text: reply };
          else copy.push({ id: ++msgId.current, sender: "bot", text: reply });
          return copy;
        });
        speakText(reply);
      } catch (err) {
        console.error(err);
        setMessages((prev) => [...prev, { id: ++msgId.current, sender: "bot", text: "Error contacting the AI service." }]);
      }
    })();
  };

  // Attach recognition handlers after sendMessage is defined so we can call it
  useEffect(() => {
    const r = recognitionRef.current;
    if (!r) return;

    r.onresult = (e: any) => {
      const transcript = e.results[0][0].transcript;
      if (voiceOnly) {
        // send immediately
        sendMessage(transcript);
      } else {
        setInput((prev) => (prev ? prev + " " + transcript : transcript));
      }
    };

    r.onend = () => {
      setListening(false);
      // if voice-only mode is active, restart listening automatically
      if (voiceOnly) {
        try {
          r.start();
          setListening(true);
        } catch (e) {
          console.warn('Failed to restart recognition:', e);
        }
      }
    };

    return () => {
      try { r.onresult = null; r.onend = null; } catch (e) {}
    };
  }, [voiceOnly, sendMessage]);

  // Auto-start/stop listening when toggling voiceOnly
  useEffect(() => {
    const r = recognitionRef.current;
    if (!r) return;
    if (voiceOnly) {
      try { r.start(); setListening(true); } catch (e) { console.warn(e); }
    } else {
      try { r.stop(); setListening(false); } catch (e) {}
    }
  }, [voiceOnly]);

  useEffect(() => {
    localStorage.setItem('ai_mode', mode);
  }, [mode]);

  return (
    <section className="py-20 md:py-28 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left - Info */}
          <div>
            <span className="inline-block bg-accent/10 border border-accent/20 rounded-full px-4 py-1.5 text-sm font-medium text-accent mb-4">
              AI Cultural Guide
            </span>
            <div className="mt-2 mb-4 flex gap-2 text-sm">
              <button
                onClick={() => setMode('local')}
                className={`px-3 py-1 rounded-full ${mode === 'local' ? 'bg-accent text-accent-foreground' : 'bg-muted'}`}>
                Local
              </button>
              <button
                onClick={() => setMode('hf')}
                className={`px-3 py-1 rounded-full ${mode === 'hf' ? 'bg-accent text-accent-foreground' : 'bg-muted'}`}>
                HuggingFace
              </button>
              <button
                onClick={() => setMode('openai')}
                className={`px-3 py-1 rounded-full ${mode === 'openai' ? 'bg-accent text-accent-foreground' : 'bg-muted'}`}>
                OpenAI
              </button>
              <button
                onClick={() => setVoiceOnly((v) => !v)}
                className={`px-3 py-1 rounded-full ${voiceOnly ? 'bg-accent text-accent-foreground' : 'bg-muted'}`}>
                Voice-only
              </button>
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold leading-tight mb-4">
              Your Personal <span className="text-accent italic">Cultural</span> <span className="text-accent italic">Expert</span>
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Ask anything about world cultures, traditions, festivals, or heritage sites. Our AI guide provides instant, knowledgeable responses to fuel your curiosity.
            </p>

            <ul className="space-y-3 mb-8">
              {[
                "Instant answers to cultural queries",
                "Voice input for hands-free exploration",
                "Context-aware recommendations",
                "Available 24/7 in multiple languages",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm">
                  <Sparkles className="w-4 h-4 text-accent shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <button
              onClick={() => document.querySelector("input")?.focus()}
              className="flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity"
            >
              <MessageCircle className="w-5 h-5" /> Start Conversation
            </button>
          </div>

          {/* Right - Chat */}
          <div className="bg-card border border-border rounded-2xl shadow-xl overflow-hidden">
            {/* Chat header */}
            <div className="p-4 border-b border-border flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-accent-foreground" />
              </div>
              <div>
                <div className="font-semibold text-sm">Cultural Guide</div>
                <div className="text-xs text-muted-foreground flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "hsl(142, 71%, 45%)" }} /> Online • AI Powered
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="p-4 space-y-4 min-h-[280px] max-h-[420px] overflow-y-auto">
              {messages.map((m) => (
                <div key={m.id} className={m.sender === "user" ? "flex justify-end" : "flex gap-2"}>
                  {m.sender === "bot" && (
                    <div className="w-7 h-7 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-1">
                      <Sparkles className="w-3.5 h-3.5 text-accent" />
                    </div>
                  )}
                  <div className={m.sender === "user" ? "bg-primary text-primary-foreground px-4 py-2.5 rounded-2xl rounded-tr-sm max-w-[80%] text-sm" : "bg-secondary px-4 py-3 rounded-2xl rounded-tl-sm max-w-[85%] text-sm leading-relaxed"}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-border">
              <div className="flex items-center gap-2 bg-secondary rounded-full px-4 py-2.5">
                {voiceOnly ? (
                  <div className="flex-1 text-sm text-muted-foreground">Listening... (toggle off to type)</div>
                ) : (
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                    type="text"
                    placeholder="Ask about any culture or tradition..."
                    className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  />
                )}
                <button
                  onClick={() => (listening ? stopListening() : startListening())}
                  className="p-2 rounded-full"
                  aria-label="Toggle voice input"
                >
                  <Mic className={`w-5 h-5 ${listening ? "text-accent" : "text-muted-foreground"}`} />
                </button>
                <button onClick={() => sendMessage()} className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                  <Send className="w-4 h-4 text-accent-foreground" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIGuideSection;
