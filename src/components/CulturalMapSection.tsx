import { Search, ZoomIn, Compass, Layers, MapPin, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Reliable Leaflet icon fix for Vite bundlers — use explicit L.icon() instances
const defaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const API_BASE = "http://localhost:3001";

const fallbackFilters = ["All", "Heritage Sites", "Festivals", "Folk Arts", "Temples", "Museums"];

const fallbackMarkers: MapMarker[] = [
  { lat: 28.6562, lng: 77.241,   label: "Red Fort, Delhi",        type: "Heritage Sites", country: "India" },
  { lat: 27.1751, lng: 78.0421,  label: "Taj Mahal, Agra",        type: "Heritage Sites", country: "India" },
  { lat: 41.8902, lng: 12.4922,  label: "Colosseum, Rome",        type: "Heritage Sites", country: "Italy" },
  { lat: 30.3285, lng: 35.4444,  label: "Petra, Jordan",          type: "Heritage Sites", country: "Jordan" },
  { lat: 40.4319, lng: 116.5704, label: "Great Wall, China",      type: "Heritage Sites", country: "China" },
  { lat: 13.4125, lng: 103.867,  label: "Angkor Wat, Cambodia",   type: "Temples",        country: "Cambodia" },
  { lat: 48.8566, lng: 2.3522,   label: "Fête de la Musique",     type: "Festivals",      country: "France" },
  { lat: -22.9068,lng: -43.1729, label: "Rio Carnival",           type: "Festivals",      country: "Brazil" },
  { lat: 35.6895, lng: 139.6917, label: "Kabuki & Noh, Tokyo",    type: "Folk Arts",      country: "Japan" },
];

const fallbackStats: MapStat[] = [
  { value: "500+", label: "Heritage Sites" },
  { value: "300+", label: "Cultural Festivals" },
  { value: "200+", label: "Folk Traditions" },
  { value: "120+", label: "Countries" },
];

type MapMarker = {
  id?: string;
  lat: number;
  lng: number;
  label: string;
  type: string;
  country?: string;
  description?: string;
  yearBuilt?: string;
};

type MapStat = {
  value: string;
  label: string;
};

// Animated counter component
const AnimatedStat = ({ value, label }: MapStat) => {
  const [display, setDisplay] = useState("0");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const numericMatch = value.match(/^([\d,]+)/);
    if (!numericMatch) {
      setDisplay(value);
      return;
    }
    const target = parseInt(numericMatch[1].replace(/,/g, ""), 10);
    const suffix = value.replace(numericMatch[1], "");
    const duration = 1500;
    const steps = 40;
    const stepTime = duration / steps;
    let current = 0;
    const increment = target / steps;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            const formatted = current >= 1000 ? Math.round(current).toLocaleString() : String(Math.round(current));
            setDisplay(formatted + suffix);
          }, stepTime);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="bg-card rounded-xl p-5 text-center border border-border/50 hover:shadow-md transition-shadow">
      <div className="font-display text-2xl md:text-3xl font-bold text-golden">{display}</div>
      <div className="font-body text-sm text-muted-foreground mt-1">{label}</div>
    </div>
  );
};

// Component to fly map when search results change
const FlyToMarker = ({ marker }: { marker: MapMarker | null }) => {
  const map = useMap();
  useEffect(() => {
    if (marker) {
      map.flyTo([marker.lat, marker.lng], 6, { duration: 1.2 });
    }
  }, [marker, map]);
  return null;
};

const CulturalMapSection = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [filters, setFilters] = useState<string[]>(fallbackFilters);
  const [markers, setMarkers] = useState<MapMarker[]>(fallbackMarkers);
  const [stats, setStats] = useState<MapStat[]>(fallbackStats);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedMarker, setSelectedMarker] = useState<MapMarker | null>(null);
  const [flyTarget, setFlyTarget] = useState<MapMarker | null>(null);
  const [totalMarkers, setTotalMarkers] = useState(0);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const fetchMapData = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/map/data`);
        if (!response.ok) return;
        const data = await response.json();

        if (Array.isArray(data?.filters) && data.filters.length) setFilters(data.filters);
        if (Array.isArray(data?.markers) && data.markers.length) setMarkers(data.markers);
        if (Array.isArray(data?.stats) && data.stats.length) setStats(data.stats);
        if (typeof data?.totalMarkers === "number") setTotalMarkers(data.totalMarkers);
      } catch (error) {
        console.error("Failed to load map data:", error);
      }
    };
    fetchMapData();
  }, []);

  const visibleMarkers = useMemo(() => {
    let filtered = markers;
    if (activeFilter !== "All") {
      filtered = filtered.filter((m) => m.type === activeFilter);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      filtered = filtered.filter(
        (m) =>
          m.label.toLowerCase().includes(q) ||
          (m.country && m.country.toLowerCase().includes(q)) ||
          (m.description && m.description.toLowerCase().includes(q))
      );
    }
    return filtered;
  }, [activeFilter, markers, searchQuery]);

  const handleSearch = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    // Fly to first result
    if (value.trim()) {
      const q = value.trim().toLowerCase();
      const match = markers.find(
        (m) =>
          m.label.toLowerCase().includes(q) ||
          (m.country && m.country.toLowerCase().includes(q))
      );
      if (match) setFlyTarget(match);
    }
  }, [markers]);

  const handleMarkerClick = (marker: MapMarker) => {
    setSelectedMarker(marker);
  };

  return (
    <section id="map" className="py-20 bg-secondary/20">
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
          {totalMarkers > 0 && (
            <p className="font-body text-xs text-muted-foreground/60 mt-2">
              {totalMarkers} locations tracked worldwide
            </p>
          )}
        </div>

        {/* Map Container */}
        <div className="max-w-5xl mx-auto bg-card rounded-2xl shadow-lg border border-border/50 overflow-hidden mb-10">
          <div className="relative h-[400px] md:h-[480px]" style={{ background: "linear-gradient(135deg, hsl(40 30% 95%), hsl(35 25% 90%))" }}>
            {/* Toolbar */}
            <div className="absolute top-4 left-4 flex flex-col gap-2 z-[500]">
              {[ZoomIn, Compass, Layers].map((Icon, i) => (
                <button key={i} className="w-9 h-9 rounded-lg bg-card shadow border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="absolute top-4 right-4 z-[500]">
              {searchOpen ? (
                <div className="flex items-center gap-2 px-3 py-2 bg-card rounded-lg shadow border border-border/50 w-64">
                  <Search className="w-4 h-4 text-muted-foreground shrink-0" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Search locations..."
                    value={searchQuery}
                    onChange={handleSearch}
                    autoFocus
                    className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  />
                  <button onClick={() => { setSearchOpen(false); setSearchQuery(""); }} className="text-muted-foreground hover:text-foreground">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => { setSearchOpen(true); setTimeout(() => searchInputRef.current?.focus(), 100); }}
                  className="flex items-center gap-2 px-3 py-2 bg-card rounded-lg shadow border border-border/50 hover:bg-secondary transition-colors"
                >
                  <Search className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground font-body">Search locations...</span>
                </button>
              )}
              {/* Search results count */}
              {searchQuery.trim() && (
                <div className="mt-1 px-3 py-1 bg-card/90 rounded text-xs text-muted-foreground shadow">
                  {visibleMarkers.length} result{visibleMarkers.length !== 1 ? "s" : ""} found
                </div>
              )}
            </div>

            {/* Real interactive map (react-leaflet) */}
            <div className="absolute inset-0 w-full h-full">
              <MapContainer center={[20, 0]} zoom={2} style={{ width: "100%", height: "100%" }} zoomControl={false}>
                <TileLayer attribution='&copy; OpenStreetMap contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <FlyToMarker marker={flyTarget} />
                {visibleMarkers.map((m, idx) => (
                  <Marker
                    key={m.id || `${m.label}-${idx}`}
                    position={[m.lat, m.lng]}
                    icon={defaultIcon}
                    eventHandlers={{ click: () => handleMarkerClick(m) }}
                  >
                    <Popup maxWidth={280}>
                      <div className="space-y-1">
                        <div className="font-semibold text-base">{m.label}</div>
                        {m.country && <div className="text-xs text-gray-500">{m.country}</div>}
                        <div className="text-xs font-medium text-blue-600">{m.type}</div>
                        {m.description && (
                          <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                            {m.description.length > 120 ? m.description.slice(0, 120) + "..." : m.description}
                          </p>
                        )}
                        {m.yearBuilt && <div className="text-xs text-gray-400 mt-1">Est. {m.yearBuilt}</div>}
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>

            {/* Selected marker detail panel */}
            {selectedMarker && (
              <div className="absolute bottom-16 right-4 z-[500] w-72 bg-card rounded-xl shadow-xl border border-border/50 p-4 animate-in slide-in-from-right-5">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-golden shrink-0" />
                    <h4 className="font-display font-bold text-sm">{selectedMarker.label}</h4>
                  </div>
                  <button onClick={() => setSelectedMarker(null)} className="text-muted-foreground hover:text-foreground">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                {selectedMarker.country && (
                  <span className="inline-block px-2 py-0.5 rounded-full bg-golden/10 text-golden text-xs font-medium mb-2">
                    {selectedMarker.country}
                  </span>
                )}
                <span className="inline-block ml-1 px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-xs font-medium mb-2">
                  {selectedMarker.type}
                </span>
                {selectedMarker.description && (
                  <p className="text-xs text-muted-foreground leading-relaxed mt-1">{selectedMarker.description}</p>
                )}
                {selectedMarker.yearBuilt && (
                  <p className="text-xs text-muted-foreground/70 mt-2">Established: {selectedMarker.yearBuilt}</p>
                )}
              </div>
            )}

            {/* Filter Bar */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-[500] flex-wrap justify-center">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-4 py-1.5 rounded-full text-sm font-body font-medium transition-all duration-200 ${
                    activeFilter === f
                      ? "bg-golden text-card shadow-md scale-105"
                      : "bg-card text-foreground border border-border/50 hover:bg-secondary hover:scale-[1.02]"
                  }`}
                >
                  {f}
                  {activeFilter === f && f !== "All" && (
                    <span className="ml-1.5 text-xs opacity-80">
                      ({visibleMarkers.length})
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {stats.map((stat) => (
            <AnimatedStat key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CulturalMapSection;
