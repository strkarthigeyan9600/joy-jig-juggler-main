const asyncHandler = require("../utils/asyncHandler");
const { mapFilters, mapMarkers, mapStats } = require("../data/culturalData");

/**
 * GET /api/map/data?filter=Heritage Sites&search=india
 * Returns markers (optionally filtered/searched), filters list, and stats.
 */
const getMapData = asyncHandler(async (req, res) => {
  const { filter, search } = req.query;

  let filtered = mapMarkers;

  // Apply category filter
  if (filter && filter !== "All") {
    filtered = filtered.filter((m) => m.type === filter);
  }

  // Apply text search (label, country, description)
  if (search && typeof search === "string" && search.trim()) {
    const q = search.trim().toLowerCase();
    filtered = filtered.filter(
      (m) =>
        m.label.toLowerCase().includes(q) ||
        (m.country && m.country.toLowerCase().includes(q)) ||
        (m.description && m.description.toLowerCase().includes(q))
    );
  }

  res.json({
    success: true,
    filters: mapFilters,
    markers: filtered,
    stats: mapStats,
    totalMarkers: mapMarkers.length,
  });
});

/**
 * GET /api/map/marker/:id
 * Returns full detail for a single marker.
 */
const getMarkerDetail = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const marker = mapMarkers.find((m) => m.id === id);

  if (!marker) {
    return res.status(404).json({ error: "Marker not found" });
  }

  res.json({ success: true, marker });
});

module.exports = { getMapData, getMarkerDetail };