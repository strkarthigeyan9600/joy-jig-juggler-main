import { Compass, Mail, MapPin } from "lucide-react";

const footerLinks = {
  Explore: ["Heritage Sites", "Cultural Festivals", "Folk Traditions", "Interactive Map"],
  Features: ["AI Storytelling", "Voice Narration", "Cultural Guide", "Personalization"],
  Company: ["About Us", "Our Mission", "Careers", "Contact"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};

const Footer = () => {
  return (
    <footer className="bg-dark-surface text-dark-surface-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <Compass className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-display font-bold">
                Herit<span className="text-primary">Quest</span>
              </span>
            </div>
            <p className="text-sm text-dark-surface-foreground/60 leading-relaxed mb-6">
              Discover the world's cultural treasures through AI-powered storytelling, interactive maps, and personalized exploration.
            </p>
            <div className="space-y-2 text-sm text-dark-surface-foreground/50">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" /> hello@heritquest.com
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" /> Cultural Heritage Center, Global
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-sm font-bold uppercase tracking-wider text-primary mb-4">{heading}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-dark-surface-foreground/50 hover:text-dark-surface-foreground transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-dark-surface-foreground/10 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-dark-surface-foreground/40">
            © 2024 HeritQuest. All rights reserved. Preserving culture through technology.
          </p>
          <p className="text-xs text-dark-surface-foreground/40">
            Made with ❤️ for cultural enthusiasts worldwide
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
