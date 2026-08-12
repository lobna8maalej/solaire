const express = require("express");

const router = express.Router();

const {
  createQuote,
  getQuotes,
  getQuoteById,
  updateQuote,
  deleteQuote,
} = require("../controllers/quoteController");


// Créer une demande de devis
router.post("/", createQuote);

// Récupérer tous les devis
router.get("/", getQuotes);

// Récupérer un devis par ID
router.get("/:id", getQuoteById);

// Modifier un devis
router.put("/:id", updateQuote);

// Supprimer un devis
router.delete("/:id", deleteQuote);


module.exports = router;