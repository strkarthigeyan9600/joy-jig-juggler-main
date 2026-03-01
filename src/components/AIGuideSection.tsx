import { Sparkles, MessageCircle, Mic, Send, Trash2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const API_BASE = "http://localhost:3001";

type Message = { id: number; sender: "user" | "bot"; text: string };

/** Minimal markdown-like renderer: **bold**, *italic*, bullet lists, newlines */
const RichText = ({ text }: { text: string }) => {
  const lines = text.split("\n");
  return (
    <div className="space-y-1">
      {lines.map((line, i) => {
        const isBullet = /^[-•*]\s/.test(line.trim());
        const content = isBullet ? line.trim().slice(2) : line;
        // bold
        let parts: (string | JSX.Element)[] = [content];
        parts = parts.flatMap((p) =>
          typeof p === "string"
            ? p.split(/\*\*(.+?)\*\*/g).map((seg, j) => (j % 2 === 1 ? <strong key={`b${i}-${j}`}>{seg}</strong> : seg))
            : [p]
        );
        // italic
        parts = parts.flatMap((p) =>
          typeof p === "string"
            ? p.split(/\*(.+?)\*/g).map((seg, j) => (j % 2 === 1 ? <em key={`i${i}-${j}`}>{seg}</em> : seg))
            : [p]
        );
        if (isBullet) {
          return (
            <div key={i} className="flex items-start gap-1.5">
              <span className="text-accent mt-0.5">•</span>
              <span>{parts}</span>
            </div>
          );
        }
        return <p key={i}>{parts}</p>;
      })}
    </div>
  );
};

/** Typing indicator dots */
const TypingIndicator = () => (
  <div className="flex gap-2 items-center">
    <div className="w-7 h-7 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
      <Sparkles className="w-3.5 h-3.5 text-accent" />
    </div>
    <div className="bg-secondary px-4 py-3 rounded-2xl rounded-tl-sm flex gap-1 items-center">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-2 h-2 rounded-full bg-muted-foreground/50 animate-bounce"
          style={{ animationDelay: `${i * 0.15}s`, animationDuration: "0.6s" }}
        />
      ))}
    </div>
  </div>
);

const AIGuideSection = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [listening, setListening] = useState(false);
  const [voiceOnly, setVoiceOnly] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [mode, setMode] = useState<'local'|'hf'|'openai'>(() => (localStorage.getItem('ai_mode') as 'local'|'hf'|'openai') || 'hf');
  const msgId = useRef(0);
  const recognitionRef = useRef<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Welcome message on mount
  useEffect(() => {
    const welcome: Message = {
      id: ++msgId.current,
      sender: "bot",
      text: "Hello! I'm your **Cultural Guide**, powered by **Gemini AI**. Ask me anything about world cultures, traditions, festivals, or heritage sites. You can also try one of the suggestions below!",
    };
    setMessages([welcome]);
  }, []);

  // Fetch suggested questions
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/api/chat/suggestions`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data?.suggestions)) setSuggestions(data.suggestions);
        }
      } catch {
        setSuggestions([
          "Tell me about the Taj Mahal",
          "What is Diwali?",
          "Explain Japanese tea ceremony",
          "What are famous festivals in India?",
        ]);
      }
    })();
  }, []);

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
    // Strip markdown before speaking
    const clean = text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\*(.+?)\*/g, "$1").replace(/^[-•*]\s/gm, "");
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = "en-US";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
  };

  const sendMessage = useCallback((text?: string) => {
    const t = (text ?? input).trim();
    if (!t) return;
    const userMsg: Message = { id: ++msgId.current, sender: "user", text: t };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setSuggestions([]); // hide suggestions after first message
    setIsTyping(true);

    (async () => {
      try {
        const history = messages.map((m) => ({ role: m.sender === "user" ? "user" : "assistant", content: m.text }));
        const res = await fetch(`${API_BASE}/api/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: t, history, mode }),
        });
        const data = await res.json();
        const reply = data?.reply ?? data?.error ?? "(no reply)";

        setIsTyping(false);
        setMessages((prev) => [...prev, { id: ++msgId.current, sender: "bot", text: reply }]);
        speakText(reply);
      } catch (err) {
        console.error(err);
        setIsTyping(false);
        setMessages((prev) => [...prev, { id: ++msgId.current, sender: "bot", text: "Error contacting the AI service. Please try again." }]);
      }
    })();
  }, [input, messages, mode]);

  const clearChat = () => {
    window.speechSynthesis?.cancel();
    const welcome: Message = {
      id: ++msgId.current,
      sender: "bot",
      text: "Chat cleared! Feel free to ask me anything about world cultures.",
    };
    setMessages([welcome]);
    // Reload suggestions
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/api/chat/suggestions`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data?.suggestions)) setSuggestions(data.suggestions);
        }
      } catch { /* ignore */ }
    })();
  };

  // Attach recognition handlers
  useEffect(() => {
    const r = recognitionRef.current;
    if (!r) return;

    r.onresult = (e: any) => {
      const transcript = e.results[0][0].transcript;
      if (voiceOnly) {
        sendMessage(transcript);
      } else {
        setInput((prev) => (prev ? prev + " " + transcript : transcript));
      }
    };

    r.onend = () => {
      setListening(false);
      if (voiceOnly) {
        try { r.start(); setListening(true); } catch (e) { console.warn('Failed to restart recognition:', e); }
      }
    };

    return () => {
      try { r.onresult = null; r.onend = null; } catch (e) {}
    };
  }, [voiceOnly, sendMessage]);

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
    <section id="guide" className="py-20 md:py-28 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left - Info */}
          <div>
            <span className="inline-block bg-accent/10 border border-accent/20 rounded-full px-4 py-1.5 text-sm font-medium text-accent mb-4">
              AI Cultural Guide
            </span>
            <div className="mt-2 mb-4 flex gap-2 text-sm flex-wrap">
              <button
                onClick={() => setMode('hf')}
                className={`px-3 py-1 rounded-full transition-colors ${mode === 'hf' ? 'bg-accent text-accent-foreground' : 'bg-muted hover:bg-muted/80'}`}>
                ✨ Gemini AI
              </button>
              <button
                onClick={() => setMode('local')}
                className={`px-3 py-1 rounded-full transition-colors ${mode === 'local' ? 'bg-accent text-accent-foreground' : 'bg-muted hover:bg-muted/80'}`}>
                Local KB
              </button>
              <button
                onClick={() => setMode('openai')}
                className={`px-3 py-1 rounded-full transition-colors ${mode === 'openai' ? 'bg-accent text-accent-foreground' : 'bg-muted hover:bg-muted/80'}`}>
                OpenAI
              </button>
              <button
                onClick={() => setVoiceOnly((v) => !v)}
                className={`px-3 py-1 rounded-full transition-colors ${voiceOnly ? 'bg-accent text-accent-foreground' : 'bg-muted hover:bg-muted/80'}`}>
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
              onClick={() => {
                const chatInput = chatContainerRef.current?.querySelector("input");
                chatInput?.focus();
                chatInput?.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              className="flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity"
            >
              <MessageCircle className="w-5 h-5" /> Start Conversation
            </button>
          </div>

          {/* Right - Chat */}
          <div ref={chatContainerRef} className="bg-card border border-border rounded-2xl shadow-xl overflow-hidden">
            {/* Chat header */}
            <div className="p-4 border-b border-border flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-accent-foreground" />
              </div>
              <div className="flex-1">
                <div className="font-semibold text-sm">Cultural Guide</div>
                <div className="text-xs text-muted-foreground flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "hsl(142, 71%, 45%)" }} /> Online • AI Powered
                </div>
              </div>
              {messages.length > 1 && (
                <button
                  onClick={clearChat}
                  title="Clear chat"
                  className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Messages */}
            <div className="p-4 space-y-4 min-h-[280px] max-h-[420px] overflow-y-auto scroll-smooth">
              {messages.map((m) => (
                <div key={m.id} className={`${m.sender === "user" ? "flex justify-end" : "flex gap-2"} animate-in fade-in-0 slide-in-from-bottom-2 duration-300`}>
                  {m.sender === "bot" && (
                    <div className="w-7 h-7 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-1">
                      <Sparkles className="w-3.5 h-3.5 text-accent" />
                    </div>
                  )}
                  <div className={m.sender === "user" ? "bg-primary text-primary-foreground px-4 py-2.5 rounded-2xl rounded-tr-sm max-w-[80%] text-sm" : "bg-secondary px-4 py-3 rounded-2xl rounded-tl-sm max-w-[85%] text-sm leading-relaxed"}>
                    {m.sender === "bot" ? <RichText text={m.text} /> : m.text}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && <TypingIndicator />}

              {/* Suggested questions */}
              {suggestions.length > 0 && messages.length <= 1 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {suggestions.map((q) => (
                    <button
                      key={q}
                      onClick={() => sendMessage(q)}
                      className="text-xs px-3 py-1.5 rounded-full border border-accent/30 text-accent hover:bg-accent/10 transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-border">
              <div className="flex items-center gap-2 bg-secondary rounded-full px-4 py-2.5">
                {voiceOnly ? (
                  <div className="flex-1 text-sm text-muted-foreground flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    Listening... (toggle off to type)
                  </div>
                ) : (
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
                    type="text"
                    placeholder="Ask about any culture or tradition..."
                    className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                    disabled={isTyping}
                  />
                )}
                <button
                  onClick={() => (listening ? stopListening() : startListening())}
                  className={`p-2 rounded-full transition-colors ${listening ? "bg-accent/20" : ""}`}
                  aria-label="Toggle voice input"
                >
                  <Mic className={`w-5 h-5 ${listening ? "text-accent animate-pulse" : "text-muted-foreground"}`} />
                </button>
                <button
                  onClick={() => sendMessage()}
                  disabled={isTyping || (!input.trim() && !voiceOnly)}
                  className="w-8 h-8 rounded-full bg-accent flex items-center justify-center disabled:opacity-50 transition-opacity"
                >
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
