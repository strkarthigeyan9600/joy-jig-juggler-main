import { Search, ZoomIn, Compass, Layers } from "lucide-react";
import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconRetinaUrl from "leaflet/dist/images/marker-icon-2x.png";
import shadowUrl from "leaflet/dist/images/marker-shadow.png";

const filters = ["All", "Heritage Sites", "Festivals", "Folk Arts"];

const markers = [
  { lat: 28.6139, lng: 77.209, label: "Red Fort, India", type: "Heritage Sites" },
  { lat: 27.1751, lng: 78.0421, label: "Taj Mahal, India", type: "Heritage Sites" },
  { lat: 48.8566, lng: 2.3522, label: "Paris Festival", type: "Festivals" },
  { lat: 35.6895, lng: 139.6917, label: "Tokyo Folk Arts", type: "Folk Arts" },
  { lat: 40.7128, lng: -74.006, label: "NY Cultural Fest", type: "Festivals" },
];

// Fix default marker icon path when using leaflet with bundlers (Vite-friendly imports)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl,
  iconUrl,
  shadowUrl,
});

const stats = [
  { value: "500+", label: "Heritage Sites" },
  { value: "300+", label: "Cultural Festivals" },
  { value: "200+", label: "Folk Traditions" },
  { value: "120+", label: "Countries" },
];

const CulturalMapSection = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  return (
    <section className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <span className="inline-block px-4 py-1.5 rounded-full bg-golden/10 text-golden font-body text-sm font-medium mb-4">
            Interactive Exploration
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Explore the Cultural <span className="text-golden">World Map</span>
          </h2>
          <p className="font-body text-muted-foreground max-w-xl mx-auto">
            Navigate through continents to discover heritage sites, festivals, and folk traditions. Click any location to reveal its cultural story.
          </p>
        </div>

        {/* Map Container */}
        <div className="max-w-5xl mx-auto bg-card rounded-2xl shadow-lg border border-border/50 overflow-hidden mb-10">
          <div className="relative h-[400px] md:h-[480px]" style={{ background: "linear-gradient(135deg, hsl(40 30% 95%), hsl(35 25% 90%))" }}>
            {/* Toolbar */}
            <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
              {[ZoomIn, Compass, Layers].map((Icon, i) => (
                <button key={i} className="w-9 h-9 rounded-lg bg-card shadow border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="absolute top-4 right-4 z-10">
              <div className="flex items-center gap-2 px-3 py-2 bg-card rounded-lg shadow border border-border/50">
                <Search className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground font-body">Search locations...</span>
              </div>
            </div>

            {/* Real interactive map (react-leaflet) */}
            <div className="absolute inset-0 w-full h-full">
              <MapContainer center={[20, 0]} zoom={2} style={{ width: "100%", height: "100%" }}>
                <TileLayer attribution='&copy; OpenStreetMap contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                {markers.map((m, idx) => (
                  <Marker key={idx} position={[m.lat, m.lng]}>
                    <Popup>
                      <div className="font-semibold">{m.label}</div>
                      <div className="text-sm text-muted-foreground">Category: {m.type}</div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>

            {/* Filter Bar */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-4 py-1.5 rounded-full text-sm font-body font-medium transition-colors ${
                    activeFilter === f
                      ? "bg-golden text-card"
                      : "bg-card text-foreground border border-border/50 hover:bg-secondary"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-card rounded-xl p-5 text-center border border-border/50">
              <div className="font-display text-2xl md:text-3xl font-bold text-golden">{stat.value}</div>
              <div className="font-body text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CulturalMapSection;
