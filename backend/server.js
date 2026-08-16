require("dotenv").config();

const mongoose = require("mongoose");
const app = require("./app");

// ==========================================
// PORT
// ==========================================

const PORT = process.env.PORT || 3000;

// ==========================================
// CONNEXION MONGODB
// ==========================================

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connecté");

    // ==========================================
    // DÉMARRER LE SERVEUR
    // ==========================================

    app.listen(PORT, () => {
      console.log(
        `🚀 Serveur lancé sur http://localhost:${PORT}`
      );
    });
  })
  .catch((error) => {
    console.error(
      "❌ Erreur MongoDB :",
      error.message
    );

    process.exit(1);
  });

