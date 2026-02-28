import { Compass, Map, BookOpen, Sparkles, MessageCircle } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
            <Compass className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-display font-bold">
            Herit<span className="text-primary">Quest</span>
          </span>
        </div>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#" className="flex items-center gap-1.5 hover:text-foreground transition-colors">
            <Compass className="w-4 h-4" /> Explore
          </a>
          <a href="#" className="flex items-center gap-1.5 hover:text-foreground transition-colors">
            <Map className="w-4 h-4" /> Map
          </a>
          <a href="#stories" className="flex items-center gap-1.5 hover:text-foreground transition-colors">
            <BookOpen className="w-4 h-4" /> Stories
          </a>
          <a href="#features" className="flex items-center gap-1.5 hover:text-foreground transition-colors">
            <Sparkles className="w-4 h-4" /> Features
          </a>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button className="hidden sm:block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Sign In
          </button>
          <button className="flex items-center gap-1.5 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity">
            <MessageCircle className="w-4 h-4" /> Ask Guide
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
