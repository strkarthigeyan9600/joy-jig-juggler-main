import { Play, Volume2, Clock, ChevronRight, BookOpen } from "lucide-react";
import templeImage from "@/assets/temple-story.jpg";

const chapters = [
  { num: 1, title: "The Legend of the Temple", duration: "5 min", active: true },
  { num: 2, title: "Ancient Rituals & Ceremonies", duration: "7 min", active: false },
  { num: 3, title: "Architectural Marvels", duration: "6 min", active: false },
  { num: 4, title: "Stories from the Stones", duration: "8 min", active: false },
];

const StoriesSection = () => {
  return (
    <section id="stories" className="py-20 md:py-28 bg-dark-surface text-dark-surface-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <span className="inline-block bg-primary/15 rounded-full px-4 py-1.5 text-sm font-medium text-primary mb-4">
            Cultural Stories
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            Immersive <span className="text-primary italic">Storytelling</span>
          </h2>
          <p className="text-dark-surface-foreground/60 mt-4 max-w-xl mx-auto">
            Experience cultural narratives through AI-powered storytelling with voice
            narration. Every heritage site has a story waiting to be told.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 max-w-5xl mx-auto items-start">
          {/* Featured story card */}
          <div className="lg:col-span-3 relative rounded-2xl overflow-hidden group">
            <img
              src={templeImage}
              alt="The Sacred Temples of South India"
              className="w-full h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/30 to-transparent" />

            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform">
                <Play className="w-7 h-7 text-primary-foreground ml-1" />
              </div>
            </div>

            {/* Content overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="flex items-center gap-2 text-xs text-dark-surface-foreground/80 mb-2">
                <BookOpen className="w-3.5 h-3.5" /> Featured Story
              </div>
              <h3 className="text-xl md:text-2xl font-display font-bold text-dark-surface-foreground mb-1">
                The Sacred Temples of South India
              </h3>
              <p className="text-sm text-dark-surface-foreground/70">
                Discover the architectural brilliance and spiritual significance of ancient temple complexes.
              </p>

              {/* Audio bar */}
              <div className="flex items-center gap-3 mt-4">
                <Volume2 className="w-5 h-5 text-primary" />
                <div className="flex-1 h-1 bg-dark-surface-foreground/20 rounded-full relative">
                  <div className="absolute left-0 top-0 h-full w-[35%] bg-primary rounded-full" />
                </div>
                <span className="text-xs text-dark-surface-foreground/60">2:15 / 6:30</span>
              </div>
            </div>
          </div>

          {/* Chapters list */}
          <div className="lg:col-span-2">
            <h4 className="text-lg font-display font-bold mb-4">Story Chapters</h4>
            <div className="space-y-3">
              {chapters.map((ch) => (
                <div
                  key={ch.num}
                  className={`flex items-center gap-3 p-3 rounded-xl border transition-colors cursor-pointer ${
                    ch.active
                      ? "bg-primary/10 border-primary/30"
                      : "border-dark-surface-foreground/10 hover:border-primary/20"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 text-sm font-bold ${
                      ch.active
                        ? "bg-primary text-primary-foreground"
                        : "bg-dark-surface-foreground/10 text-dark-surface-foreground/60"
                    }`}
                  >
                    {ch.active ? <Volume2 className="w-5 h-5" /> : ch.num}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className={`font-semibold text-sm ${ch.active ? "text-primary" : ""}`}>
                      {ch.title}
                    </div>
                    <div className="text-xs text-dark-surface-foreground/50 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {ch.duration}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-dark-surface-foreground/40 shrink-0" />
                </div>
              ))}
            </div>

            <button className="w-full mt-4 flex items-center justify-center gap-2 border border-primary/30 text-primary rounded-xl py-3 text-sm font-semibold hover:bg-primary/5 transition-colors">
              View All Stories <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StoriesSection;
