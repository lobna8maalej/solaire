const express = require("express");

const router = express.Router();

const {
  createPayment,
  getPayments,
  getPaymentById,
  updatePayment,
  deletePayment,
} = require("../controllers/paymentController");


// Créer un paiement
router.post("/", createPayment);

// Récupérer tous les paiements
router.get("/", getPayments);

// Récupérer un paiement par ID
router.get("/:id", getPaymentById);

// Modifier un paiement
router.put("/:id", updatePayment);

// Supprimer un paiement
router.delete("/:id", deletePayment);


module.exports = router;