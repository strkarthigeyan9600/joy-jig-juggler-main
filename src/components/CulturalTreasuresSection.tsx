import { Calendar, MapPin, Music, Heart, ArrowRight } from "lucide-react";
import festivalsImg from "@/assets/festivals.jpg";
import heritageImg from "@/assets/heritage-sites.jpg";
import folkArtsImg from "@/assets/folk-arts.jpg";

const categories = [
  {
    icon: Calendar,
    image: festivalsImg,
    badge: "120+ Festivals",
    title: "Festivals & Celebrations",
    description: "Experience the vibrant colors and traditions of cultural festivals from around the world.",
  },
  {
    icon: MapPin,
    image: heritageImg,
    badge: "85+ Sites",
    title: "Heritage Sites",
    description: "Explore ancient temples, monuments, and architectural marvels that tell stories of the past.",
  },
  {
    icon: Music,
    image: folkArtsImg,
    badge: "200+ Traditions",
    title: "Folk Arts & Traditions",
    description: "Discover the living traditions of music, dance, and craftsmanship passed through generations.",
  },
];

const CulturalTreasuresSection = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-golden/10 text-golden font-body text-sm font-medium mb-4">
            Personalized Discovery
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Explore Cultural <span className="text-golden">Treasures</span>
          </h2>
          <p className="font-body text-muted-foreground max-w-xl mx-auto">
            AI-curated experiences tailored to your interests. Discover festivals, heritage sites, and folk traditions that resonate with you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-10">
          {categories.map((cat) => (
            <div key={cat.title} className="bg-card rounded-xl overflow-hidden shadow-md border border-border/50 group hover:shadow-lg transition-shadow">
              <div className="relative h-52 overflow-hidden">
                <img src={cat.image} alt={cat.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3 w-9 h-9 rounded-lg bg-card/80 backdrop-blur flex items-center justify-center">
                  <cat.icon className="w-4 h-4 text-golden" />
                </div>
                <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-card/80 backdrop-blur text-xs font-body font-medium text-foreground">
                  {cat.badge}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-semibold text-foreground mb-1">{cat.title}</h3>
                <p className="font-body text-sm text-muted-foreground mb-4">{cat.description}</p>
                <div className="flex items-center justify-between">
                  <button className="font-body text-sm text-golden font-medium flex items-center gap-1 hover:gap-2 transition-all">
                    Explore Now <ArrowRight className="w-4 h-4" />
                  </button>
                  <button className="text-muted-foreground hover:text-golden transition-colors">
                    <Heart className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-golden/40 text-golden font-body text-sm font-medium hover:bg-golden/10 transition-colors">
            View All Categories <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CulturalTreasuresSection;
