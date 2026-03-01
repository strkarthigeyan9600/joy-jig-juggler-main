import { Sparkles, Volume2, MapPin, MessageCircle, Heart, Brain } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Insights",
    description: "Get deep cultural analysis and lesser-known facts powered by advanced AI understanding.",
    color: "bg-primary/10 text-primary",
    link: "#guide",
  },
  {
    icon: Volume2,
    title: "Voice Narration",
    description: "Listen to stories and cultural narratives with natural, engaging voice synthesis.",
    color: "bg-destructive/10 text-destructive",
    link: "#stories",
  },
  {
    icon: MapPin,
    title: "Interactive Maps",
    description: "Explore heritage sites and festivals through intuitive, location-aware navigation.",
    color: "bg-accent/10 text-accent",
    link: "#map",
  },
  {
    icon: MessageCircle,
    title: "Cultural Guide Chat",
    description: "Ask questions and get instant, knowledgeable responses about any cultural topic.",
    color: "bg-foreground/10 text-foreground",
    link: "#guide",
  },
  {
    icon: Heart,
    title: "Personalized Discovery",
    description: "AI learns your interests to recommend cultural experiences tailored just for you.",
    color: "bg-destructive/10 text-destructive",
    link: "#guide",
  },
  {
    icon: Brain,
    title: "Deep Learning",
    description: "Go beyond surface-level facts with contextual insights and historical connections.",
    color: "bg-accent/10 text-accent",
    link: "#stories",
  },
];

const FeatureCard = ({ f, index }: { f: typeof features[0]; index: number }) => {
  const ref = useRef<HTMLAnchorElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      ref={ref}
      href={f.link}
      onClick={(e) => {
        e.preventDefault();
        document.querySelector(f.link)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
      className={`bg-card border border-border rounded-xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-500 block ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className={`w-12 h-12 rounded-xl ${f.color} flex items-center justify-center mb-5`}>
        <f.icon className="w-6 h-6" />
      </div>
      <h3 className="text-lg font-display font-bold mb-2">{f.title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
    </a>
  );
};

const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <span className="inline-block bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 text-sm font-medium text-primary mb-4">
            Powerful Features
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            Technology Meets <span className="text-primary italic">Tradition</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            HeritQuest combines cutting-edge AI with deep cultural knowledge to create
            an unforgettable exploration experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {features.map((f, i) => (
            <FeatureCard key={f.title} f={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
