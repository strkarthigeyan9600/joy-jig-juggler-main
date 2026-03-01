import { Compass, Map, BookOpen, Sparkles, MessageCircle, Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { href: "#map", icon: Map, label: "Map" },
  { href: "#guide", icon: Compass, label: "AI Guide" },
  { href: "#stories", icon: BookOpen, label: "Stories" },
  { href: "#features", icon: Sparkles, label: "Features" },
];

const smoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
  e.preventDefault();
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          className="flex items-center gap-2"
        >
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
            <Compass className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-display font-bold">
            Herit<span className="text-primary">Quest</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => smoothScroll(e, link.href)}
              className="flex items-center gap-1.5 hover:text-foreground transition-colors"
            >
              <link.icon className="w-4 h-4" /> {link.label}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button className="hidden sm:block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Sign In
          </button>
          <a
            href="#guide"
            onClick={(e) => smoothScroll(e, "#guide")}
            className="hidden sm:flex items-center gap-1.5 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            <MessageCircle className="w-4 h-4" /> Ask Guide
          </a>
          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-secondary"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-card/95 backdrop-blur-md animate-in slide-in-from-top-2 duration-200">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { smoothScroll(e, link.href); setMobileOpen(false); }}
                className="flex items-center gap-2 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                <link.icon className="w-4 h-4" /> {link.label}
              </a>
            ))}
            <a
              href="#guide"
              onClick={(e) => { smoothScroll(e, "#guide"); setMobileOpen(false); }}
              className="flex items-center justify-center gap-1.5 bg-primary text-primary-foreground px-4 py-2.5 rounded-full text-sm font-semibold mt-2"
            >
              <MessageCircle className="w-4 h-4" /> Ask Guide
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
