
const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  try {
    // ============================
    // Vérifier le header
    // ============================
    console.log("Authorization :", req.headers.authorization);

    const token = req.headers.authorization?.split(" ")[1];

    console.log("Token reçu :", token);

    // ============================
    // Vérifier si le token existe
    // ============================
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Accès refusé, token manquant",
      });
    }

    // ============================
    // Vérifier JWT_SECRET
    // ============================
    console.log(
      "JWT_SECRET disponible :",
      !!process.env.JWT_SECRET
    );

    // ============================
    // Vérifier le token
    // ============================
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    console.log("Token décodé :", decoded);

    // ============================
    // Stocker les informations
    // ============================
    req.user = decoded;

    next();

  } catch (error) {

    console.log("ERREUR JWT :", error.message);

    return res.status(401).json({
      success: false,
      message: "Token invalide",
    });
  }
};

module.exports = { verifyToken };

