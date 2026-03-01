import {
  Volume2, Clock, ChevronRight, X, VolumeX, Loader2,
  Pause, SkipForward, SkipBack, Film, Music,
} from "lucide-react";
import templeImage from "@/assets/temple-story.jpg";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const API_BASE = "http://localhost:3001";

type Chapter = {
  id: string;
  num: number;
  title: string;
  duration: string;
  summary?: string;
};

type VideoScript = {
  narration: string;
  scenes: string[];
  visuals: string[];
  musicSuggestion: string;
};

// Cinematic gradient palettes cycling per scene
const SCENE_GRADIENTS = [
  "from-slate-900 via-indigo-950 to-slate-900",
  "from-stone-900 via-amber-950 to-stone-900",
  "from-slate-900 via-teal-950 to-slate-900",
  "from-zinc-900 via-rose-950 to-zinc-900",
  "from-gray-900 via-violet-950 to-gray-900",
  "from-neutral-900 via-emerald-950 to-neutral-900",
  "from-slate-900 via-cyan-950 to-slate-900",
  "from-stone-900 via-orange-900 to-stone-900",
];

const SCENE_DURATION_MS = 9000;

const fallbackChapters: Chapter[] = [
  { id: "legend-temple",        num: 1, title: "The Legend of the Temple",     duration: "5 min", summary: "Explore the myths and legends behind sacred temples." },
  { id: "ancient-rituals",      num: 2, title: "Ancient Rituals & Ceremonies", duration: "7 min", summary: "Step into the world of ancient ceremonial practices." },
  { id: "architectural-marvels",num: 3, title: "Architectural Marvels",        duration: "6 min", summary: "Discover the engineering genius of ancient builders." },
  { id: "stories-from-stones",  num: 4, title: "Stories from the Stones",      duration: "8 min", summary: "Read the stories carved into temple walls." },
];

/** Minimal rich text (bold, italic, bullets) */
const RichStoryText = ({ text }: { text: string }) => {
  const lines = text.split("\n");
  return (
    <div className="space-y-2 text-sm leading-relaxed">
      {lines.map((line, i) => {
        if (!line.trim()) return <div key={i} className="h-2" />;
        const isBullet = /^[-•*]\s/.test(line.trim());
        const content = isBullet ? line.trim().slice(2) : line;
        let parts: (string | JSX.Element)[] = [content];
        parts = parts.flatMap((p) =>
          typeof p === "string"
            ? p.split(/\*\*(.+?)\*\*/g).map((seg, j) => (j % 2 === 1 ? <strong key={`b${i}-${j}`}>{seg}</strong> : seg))
            : [p]
        );
        parts = parts.flatMap((p) =>
          typeof p === "string"
            ? p.split(/\*(.+?)\*/g).map((seg, j) => (j % 2 === 1 ? <em key={`i${i}-${j}`}>{seg}</em> : seg))
            : [p]
        );
        if (isBullet) {
          return (
            <div key={i} className="flex items-start gap-2 ml-2">
              <span className="text-primary mt-0.5">•</span>
              <span>{parts}</span>
            </div>
          );
        }
        return <p key={i}>{parts}</p>;
      })}
    </div>
  );
};

// ─── Cinematic AI Video Player ─────────────────────────────────────────────
const VideoPlayer = ({
  script,
  title,
  summary,
  onClose,
}: {
  script: VideoScript;
  title: string;
  summary?: string;
  onClose: () => void;
}) => {
  const [currentScene, setCurrentScene] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [sceneProgress, setSceneProgress] = useState(0);
  const [isNarrating, setIsNarrating] = useState(false);
  const [fadeIn, setFadeIn] = useState(true);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number>(Date.now());

  const scenes = useMemo(() => script.scenes || [], [script.scenes]);
  const visuals = script.visuals || [];
  const total = scenes.length;

  // Narration helpers
  const startNarration = useCallback(() => {
    if (!window.speechSynthesis || !script.narration) return;
    const clean = script.narration.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\*(.+?)\*/g, "$1").replace(/^[-•*]\s/gm, "");
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = "en-US";
    utter.rate = 0.88;
    utter.onend = () => setIsNarrating(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
    setIsNarrating(true);
  }, [script.narration]);

  const stopNarration = useCallback(() => {
    window.speechSynthesis?.cancel();
    setIsNarrating(false);
  }, []);

  // Advance to a new scene with fade transition
  const goToScene = useCallback(
    (idx: number) => {
      if (idx >= total) { setIsPlaying(false); stopNarration(); return; }
      setFadeIn(false);
      setTimeout(() => {
        setCurrentScene(idx);
        setSceneProgress(0);
        startTimeRef.current = Date.now();
        setFadeIn(true);
      }, 380);
    },
    [total, stopNarration]
  );

  // Per-scene progress ticker
  useEffect(() => {
    if (progressRef.current) clearInterval(progressRef.current);
    if (!isPlaying) return;
    progressRef.current = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      setSceneProgress(Math.min(100, (elapsed / SCENE_DURATION_MS) * 100));
    }, 120);
    return () => { if (progressRef.current) clearInterval(progressRef.current); };
  }, [isPlaying, currentScene]);

  // Auto-advance timer
  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (!isPlaying) return;
    timerRef.current = setTimeout(() => goToScene(currentScene + 1), SCENE_DURATION_MS);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [isPlaying, currentScene, goToScene]);

  // Start narration on mount
  useEffect(() => {
    startNarration();
    return () => stopNarration();
  }, [startNarration, stopNarration]);

  // Keyboard controls
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") { stopNarration(); onClose(); }
      if (e.key === "ArrowRight") goToScene(Math.min(currentScene + 1, total - 1));
      if (e.key === "ArrowLeft") goToScene(Math.max(currentScene - 1, 0));
      if (e.key === " ") { e.preventDefault(); setIsPlaying((v) => !v); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [currentScene, total, goToScene, stopNarration, onClose]);

  const handlePlayPause = () => {
    setIsPlaying((v) => {
      if (v && timerRef.current) clearTimeout(timerRef.current);
      else startTimeRef.current = Date.now() - (sceneProgress / 100) * SCENE_DURATION_MS;
      return !v;
    });
  };

  const gradient = SCENE_GRADIENTS[currentScene % SCENE_GRADIENTS.length];
  const overallProgress = total > 0 ? ((currentScene + sceneProgress / 100) / total) * 100 : 0;

  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-black" onClick={(e) => e.stopPropagation()}>
      {/* Animated scene background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} transition-all duration-700`} />

      {/* Cinematic letterbox bars */}
      <div className="absolute top-0 left-0 right-0 h-12 bg-black z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-black z-10 pointer-events-none" />

      {/* ── Header ── */}
      <div className="relative z-20 flex items-center justify-between px-6 py-3 bg-black/70 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <Film className="w-4 h-4 text-primary" />
          <div>
            <div className="text-white font-semibold text-sm leading-tight">{title}</div>
            {summary && <div className="text-white/40 text-xs">{summary}</div>}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-white/50 text-xs">
            {currentScene + 1} / {total}
          </span>
          <button
            onClick={() => (isNarrating ? stopNarration() : startNarration())}
            className="p-1.5 rounded hover:bg-white/10 transition-colors"
            title={isNarrating ? "Stop narration" : "Start narration"}
          >
            {isNarrating
              ? <Volume2 className="w-4 h-4 text-primary animate-pulse" />
              : <VolumeX className="w-4 h-4 text-white/50" />}
          </button>
          <button onClick={() => { stopNarration(); onClose(); }} className="p-1.5 rounded hover:bg-white/10 transition-colors">
            <X className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      {/* ── Scene content ── */}
      <div
        className="relative z-20 flex-1 flex flex-col items-center justify-center px-8 md:px-24 text-center"
        style={{ opacity: fadeIn ? 1 : 0, transform: fadeIn ? "translateY(0)" : "translateY(12px)", transition: "opacity 0.38s ease, transform 0.38s ease" }}
      >
        {/* Scene pill */}
        <div className="mb-6 inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-3 py-1 text-xs text-white/60">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          Scene {currentScene + 1}
        </div>

        {/* Scene headline */}
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-4xl mb-8"
          style={{ textShadow: "0 2px 32px rgba(0,0,0,0.9)" }}>
          {scenes[currentScene] || title}
        </h2>

        {/* Scene dots */}
        <div className="flex items-center gap-2">
          {scenes.map((_, i) => (
            <button
              key={i}
              onClick={() => goToScene(i)}
              className={`rounded-full transition-all duration-300 ${
                i === currentScene ? "w-6 h-2 bg-primary" : i < currentScene ? "w-2 h-2 bg-white/40" : "w-2 h-2 bg-white/15"
              }`}
            />
          ))}
        </div>
      </div>

      {/* ── Visual caption ── */}
      {visuals[currentScene] && (
        <div
          className="relative z-20 px-8 pb-2 text-center"
          style={{ opacity: fadeIn ? 1 : 0, transition: "opacity 0.38s ease" }}
        >
          <p className="text-white/55 text-xs md:text-sm italic max-w-2xl mx-auto leading-relaxed">
            🎬 {visuals[currentScene]}
          </p>
        </div>
      )}

      {/* ── Music chip ── */}
      {script.musicSuggestion && (
        <div className="relative z-20 text-center pb-1">
          <span className="inline-flex items-center gap-1.5 text-white/35 text-xs">
            <Music className="w-3 h-3" />
            {script.musicSuggestion}
          </span>
        </div>
      )}

      {/* ── Controls ── */}
      <div className="relative z-20 bg-black/85 backdrop-blur-sm px-6 py-3">
        {/* Overall progress */}
        <div className="w-full h-1 bg-white/10 rounded-full mb-3 overflow-hidden">
          <div className="h-full bg-primary rounded-full" style={{ width: `${overallProgress}%`, transition: "width 0.12s linear" }} />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => goToScene(Math.max(currentScene - 1, 0))} disabled={currentScene === 0}
              className="p-2 rounded-full hover:bg-white/10 transition-colors disabled:opacity-30">
              <SkipBack className="w-5 h-5 text-white" />
            </button>
            <button onClick={handlePlayPause}
              className="w-10 h-10 rounded-full bg-primary flex items-center justify-center hover:opacity-90 transition-opacity">
              {isPlaying
                ? <Pause className="w-5 h-5 text-primary-foreground" />
                : <Film className="w-5 h-5 text-primary-foreground" />}
            </button>
            <button onClick={() => goToScene(Math.min(currentScene + 1, total - 1))} disabled={currentScene >= total - 1}
              className="p-2 rounded-full hover:bg-white/10 transition-colors disabled:opacity-30">
              <SkipForward className="w-5 h-5 text-white" />
            </button>
          </div>
          <span className="text-white/40 text-xs">{currentScene + 1} / {total} scenes</span>
        </div>
      </div>
    </div>
  );
};

// ─── Main Stories Section ────────────────────────────────────────────────────
const StoriesSection = () => {
  const [chapters, setChapters] = useState<Chapter[]>(fallbackChapters);
  const [activeChapterId, setActiveChapterId] = useState<string>(fallbackChapters[0].id);

  // Story text (fallback / modal)
  const [fullStory, setFullStory] = useState<string>("");
  const [storyModalOpen, setStoryModalOpen] = useState(false);
  const [isNarrating, setIsNarrating] = useState(false);

  // Video state
  const [videoScript, setVideoScript] = useState<VideoScript | null>(null);
  const [videoPlayerOpen, setVideoPlayerOpen] = useState(false);
  const [loadingVideoId, setLoadingVideoId] = useState<string | null>(null);

  const storyContentRef = useRef<HTMLDivElement>(null);

  // Load chapters on mount
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/api/stories/chapters`);
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data?.chapters) && data.chapters.length) {
          setChapters(data.chapters);
          setActiveChapterId(data.chapters[0].id);
        }
      } catch { /* use fallback */ }
    })();
  }, []);

  const activeChapter = useMemo(
    () => chapters.find((c) => c.id === activeChapterId) || chapters[0],
    [activeChapterId, chapters]
  );

  // ── Generate AI video and open player ──────────────────────────────────
  const handleChapterClick = async (chapter: Chapter) => {
    if (loadingVideoId) return;
    setActiveChapterId(chapter.id);
    setLoadingVideoId(chapter.id);
    window.speechSynthesis?.cancel();
    setIsNarrating(false);

    try {
      const res = await fetch(`${API_BASE}/api/ai/generate-video-script`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: chapter.title }),
      });
      const data = await res.json();
      if (res.ok && Array.isArray(data?.scenes) && data.scenes.length) {
        setVideoScript(data as VideoScript);
        setVideoPlayerOpen(true);
      } else {
        // Fallback: load text story and open read modal
        await loadTextStory(chapter);
      }
    } catch {
      await loadTextStory(chapter);
    } finally {
      setLoadingVideoId(null);
    }
  };

  const loadTextStory = async (chapter: Chapter) => {
    try {
      const res = await fetch(`${API_BASE}/api/stories/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chapterId: chapter.id }),
      });
      const data = await res.json();
      if (res.ok && typeof data?.story === "string") {
        setFullStory(data.story.trim());
        setStoryModalOpen(true);
      }
    } catch { /* silent */ }
  };

  const stopNarration = useCallback(() => {
    window.speechSynthesis?.cancel();
    setIsNarrating(false);
  }, []);

  const startNarration = useCallback(() => {
    if (!window.speechSynthesis || !fullStory) return;
    const clean = fullStory.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\*(.+?)\*/g, "$1").replace(/^[-•*]\s/gm, "");
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = "en-US";
    utter.rate = 0.9;
    utter.onend = () => setIsNarrating(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
    setIsNarrating(true);
  }, [fullStory]);

  return (
    <>
      <section id="stories" className="py-20 md:py-28 bg-dark-surface text-dark-surface-foreground">
        <div className="container mx-auto px-4">

          {/* Section heading */}
          <div className="text-center mb-14">
            <span className="inline-block bg-primary/15 rounded-full px-4 py-1.5 text-sm font-medium text-primary mb-4">
              Cultural Stories
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-bold">
              Cinematic <span className="text-primary italic">AI Documentary</span>
            </h2>
            <p className="text-dark-surface-foreground/60 mt-4 max-w-xl mx-auto">
              Click any chapter to generate an immersive AI-powered cinematic experience with
              animated scenes, voice narration, and cultural visuals — powered by Gemini AI.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-8 max-w-5xl mx-auto items-start">

            {/* ── Featured card ── */}
            <div
              className="lg:col-span-3 relative rounded-2xl overflow-hidden group cursor-pointer select-none"
              onClick={() => !loadingVideoId && activeChapter && handleChapterClick(activeChapter)}
            >
              <img
                src={templeImage}
                alt="Featured story"
                className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

              {/* Center icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                {loadingVideoId === activeChapterId ? (
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-16 h-16 rounded-full bg-primary/80 flex items-center justify-center shadow-lg">
                      <Loader2 className="w-7 h-7 text-primary-foreground animate-spin" />
                    </div>
                    <span className="text-white/70 text-xs bg-black/50 px-3 py-1 rounded-full animate-pulse">
                      Generating AI Video…
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform duration-200">
                      <Film className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <span className="text-white/60 text-xs bg-black/40 px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                      Generate &amp; Watch Video
                    </span>
                  </div>
                )}
              </div>

              {/* Bottom overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-2 text-xs text-white/60 mb-2">
                  <Film className="w-3.5 h-3.5 text-primary" /> AI Documentary
                </div>
                <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-1">
                  {activeChapter?.title || "The Sacred Temples of South India"}
                </h3>
                {activeChapter?.summary && (
                  <p className="text-xs text-white/50 mb-1 italic">{activeChapter.summary}</p>
                )}
                <div className="flex items-center gap-3 mt-4">
                  <Film className="w-4 h-4 text-primary" />
                  <div className="flex-1 flex gap-0.5">
                    {[1,2,3,4,5,6,7,8].map((_, i) => (
                      <div key={i} className="h-1 flex-1 rounded-full bg-white/15" />
                    ))}
                  </div>
                  <span className="text-xs text-white/50">{activeChapter?.duration}</span>
                </div>
              </div>
            </div>

            {/* ── Chapter list ── */}
            <div className="lg:col-span-2">
              <h4 className="text-lg font-display font-bold mb-4 flex items-center gap-2">
                <Film className="w-4 h-4 text-primary" /> Story Chapters
              </h4>
              <div className="space-y-3">
                {chapters.map((ch) => {
                  const isActive = ch.id === activeChapterId;
                  const isLoadingThis = loadingVideoId === ch.id;

                  return (
                    <div
                      key={ch.id}
                      onClick={() => !loadingVideoId && handleChapterClick(ch)}
                      className={`flex items-center gap-3 p-3 rounded-xl border transition-all duration-200 cursor-pointer ${
                        loadingVideoId && !isLoadingThis ? "opacity-50 pointer-events-none" : ""
                      } ${
                        isActive
                          ? "bg-primary/10 border-primary/30 scale-[1.01]"
                          : "border-dark-surface-foreground/10 hover:border-primary/20 hover:bg-dark-surface-foreground/5"
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 text-sm font-bold transition-colors ${
                        isActive ? "bg-primary text-primary-foreground" : "bg-dark-surface-foreground/10 text-dark-surface-foreground/60"
                      }`}>
                        {isLoadingThis ? <Loader2 className="w-5 h-5 animate-spin" />
                          : isActive ? <Film className="w-5 h-5" />
                          : ch.num}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className={`font-semibold text-sm ${isActive ? "text-primary" : ""}`}>{ch.title}</div>
                        <div className="text-xs text-dark-surface-foreground/50 flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3" /> {ch.duration}
                          {isLoadingThis && <span className="ml-1 text-primary animate-pulse">• Generating…</span>}
                          {!isLoadingThis && <span className="ml-1 text-primary/60">• AI Video</span>}
                        </div>
                      </div>
                      <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${isActive ? "text-primary translate-x-0.5" : "text-dark-surface-foreground/40"}`} />
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 p-3 rounded-xl bg-primary/5 border border-primary/15">
                <p className="text-xs text-dark-surface-foreground/55 flex items-start gap-2">
                  <Film className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  Click any chapter to generate a cinematic AI documentary with animated scenes and voice narration powered by Gemini AI.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── AI Video Player ── */}
      {videoPlayerOpen && videoScript && (
        <VideoPlayer
          script={videoScript}
          title={activeChapter?.title || "Cultural Documentary"}
          summary={activeChapter?.summary}
          onClose={() => { setVideoPlayerOpen(false); setVideoScript(null); }}
        />
      )}

      {/* ── Story Text Fallback Modal ── */}
      {storyModalOpen && fullStory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => { setStoryModalOpen(false); stopNarration(); }}
        >
          <div
            className="bg-card text-card-foreground rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] flex flex-col overflow-hidden animate-in fade-in-0 zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 border-b border-border flex items-center justify-between shrink-0">
              <div>
                <h3 className="font-display font-bold text-lg">{activeChapter?.title}</h3>
                {activeChapter?.summary && <p className="text-xs text-muted-foreground mt-0.5 italic">{activeChapter.summary}</p>}
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => (isNarrating ? stopNarration() : startNarration())} className="p-2 rounded-lg hover:bg-secondary transition-colors">
                  {isNarrating ? <VolumeX className="w-4 h-4 text-primary" /> : <Volume2 className="w-4 h-4 text-muted-foreground" />}
                </button>
                <button onClick={() => { setStoryModalOpen(false); stopNarration(); }} className="p-2 rounded-lg hover:bg-secondary transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div ref={storyContentRef} className="p-6 overflow-y-auto flex-1">
              <RichStoryText text={fullStory} />
            </div>
            <div className="p-4 border-t border-border flex items-center justify-between shrink-0">
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="w-3 h-3" /> {activeChapter?.duration}
              </span>
              {isNarrating && (
                <span className="text-xs text-primary flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" /> Narrating...
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default StoriesSection;
