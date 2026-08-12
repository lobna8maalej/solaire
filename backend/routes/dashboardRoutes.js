const express = require("express");
const router = express.Router();
const { getDashboardStats } = require("../controllers/dashboardController");
const { verifyToken } = require("../middleware/auth");

// Récupérer les statistiques du dashboard (private route)
router.get("/", verifyToken, getDashboardStats);

module.exports = router;
