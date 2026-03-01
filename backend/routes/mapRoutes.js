const express = require("express");
const router = express.Router();
const { getMapData, getMarkerDetail } = require("../controllers/mapController");

router.get("/data", getMapData);
router.get("/marker/:id", getMarkerDetail);

module.exports = router;