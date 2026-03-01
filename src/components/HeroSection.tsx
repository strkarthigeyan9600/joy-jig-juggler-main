import { Compass, MapPin, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const smoothScroll = (e: React.MouseEvent, href: string) => {
  e.preventDefault();
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

const heroStats = [
  { label: "Heritage Sites", value: 2500, suffix: "+" },
  { label: "Active Explorers", value: 50000, suffix: "+", display: "50K+" },
  { label: "Stories Told", value: 10000, suffix: "+", display: "10K+" },
];

const AnimatedHeroStat = ({ label, value, suffix, display }: { label: string; value: number; suffix: string; display?: string }) => {
  const [shown, setShown] = useState("0");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = value;
    const finalDisplay = display || target.toLocaleString() + suffix;
    const duration = 1800;
    const steps = 45;
    const stepTime = duration / steps;
    let current = 0;
    const increment = target / steps;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              clearInterval(timer);
              setShown(finalDisplay);
              return;
            }
            if (display && display.includes("K")) {
              setShown(Math.round(current / 1000) + "K+");
            } else {
              setShown(Math.round(current).toLocaleString() + suffix);
            }
          }, stepTime);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, suffix, display]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-2xl md:text-3xl font-display font-bold text-primary-foreground">{shown}</div>
      <div className="text-xs text-primary-foreground/70">{label}</div>
    </div>
  );
};

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/5" />
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 text-sm font-medium text-primary mb-6 animate-in fade-in-0 slide-in-from-bottom-3 duration-700">
          <Compass className="w-4 h-4" />
          AI-Powered Cultural Exploration
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight mb-6 max-w-4xl mx-auto animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-100">
          Discover the World's{" "}
          <span className="text-primary italic">Cultural</span>{" "}
          Treasures
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-in fade-in-0 slide-in-from-bottom-3 duration-700 delay-200">
          HeritQuest combines cutting-edge AI with deep cultural knowledge to create
          an unforgettable exploration experience.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in-0 slide-in-from-bottom-3 duration-700 delay-300">
          <a
            href="#map"
            onClick={(e) => smoothScroll(e, "#map")}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold text-base hover:opacity-90 transition-opacity shadow-lg shadow-primary/25"
          >
            <MapPin className="w-5 h-5" /> Start Exploring
          </a>
          <a
            href="#guide"
            onClick={(e) => smoothScroll(e, "#guide")}
            className="flex items-center gap-2 border-2 border-foreground/20 px-8 py-3 rounded-full font-semibold text-base hover:bg-foreground/5 transition-colors"
          >
            <Sparkles className="w-5 h-5" /> Ask AI Guide
          </a>
        </div>

        {/* Stats bar */}
        <div className="mt-16 bg-gradient-to-r from-primary via-primary/90 to-accent rounded-2xl p-6 max-w-3xl mx-auto">
          <p className="text-primary-foreground/80 text-sm mb-3">
            Join thousands of cultural enthusiasts on their discovery journey.
          </p>
          <div className="grid grid-cols-3 gap-4">
            {heroStats.map((stat) => (
              <AnimatedHeroStat key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
