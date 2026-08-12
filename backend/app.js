const express = require("express");
const cors = require("cors");

const app = express();

// Routes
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


// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Route de test
app.get("/", (req, res) => {
  res.json({
    message: "Solar API is running..."
  });
});


// API Routes
app.use("/api/appointments", appointmentRoutes);
app.use("/api/batteries", batteryRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/inverters", inverterRoutes);
app.use("/api/panels", panelRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/quotes", quoteRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/users",authRoutes );


module.exports = app;