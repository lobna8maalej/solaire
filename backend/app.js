
const express = require("express");
const cors = require("cors");

const app = express();

// ==========================================
// ROUTES
// ==========================================

const appointmentRoutes = require("./routes/appointmentRoutes");
const batteryRoutes = require("./routes/batteryRoutes");
const contactRoutes = require("./routes/contactRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const inverterRoutes = require("./routes/inverterRoutes");
const panelRoutes = require("./routes/panelRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const quoteRoutes = require("./routes/quoteRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const authRoutes = require("./routes/authRoutes");

// ==========================================
// CORS
// ==========================================

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true,
  })
);

// ==========================================
// STRIPE WEBHOOK
// IMPORTANT : AVANT express.json()
// ==========================================

app.post(
  "/api/payments/webhook",
  express.raw({
    type: "application/json",
  }),
  require("./controllers/paymentController").stripeWebhook
);

// ==========================================
// MIDDLEWARE JSON
// ==========================================

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);

// ==========================================
// TEST API
// ==========================================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "☀️ Solar API is running...",
  });
});

// ==========================================
// ROUTES
// ==========================================

app.use(
  "/api/appointments",
  appointmentRoutes
);

app.use(
  "/api/batteries",
  batteryRoutes
);

app.use(
  "/api/contacts",
  contactRoutes
);

app.use(
  "/api/dashboard",
  dashboardRoutes
);

app.use(
  "/api/inverters",
  inverterRoutes
);

app.use(
  "/api/panels",
  panelRoutes
);

app.use(
  "/api/payments",
  paymentRoutes
);

app.use(
  "/api/quotes",
  quoteRoutes
);

app.use(
  "/api/reviews",
  reviewRoutes
);

app.use(
  "/api/users",
  authRoutes
);

// ==========================================
// ROUTE 404
// ==========================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route introuvable : ${req.method} ${req.originalUrl}`,
  });
});

// ==========================================
// GESTION DES ERREURS
// ==========================================

app.use((err, req, res, next) => {
  console.error("❌ Erreur serveur :", err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Erreur interne du serveur",
  });
});

module.exports = app;


