
const express = require("express");

const router = express.Router();

const {
  createPayment,
  createStripeCheckout,
  getPayments,
  getPaymentById,
  updatePayment,
  deletePayment,
} = require("../controllers/paymentController");

// ==========================================
// CRÉER UN PAIEMENT NORMAL
// ==========================================

router.post(
  "/",
  createPayment
);

// ==========================================
// STRIPE CHECKOUT
// IMPORTANT : AVANT /:id
// ==========================================

router.post(
  "/stripe-checkout",
  createStripeCheckout
);

// ==========================================
// RÉCUPÉRER TOUS LES PAIEMENTS
// ==========================================

router.get(
  "/",
  getPayments
);

// ==========================================
// RÉCUPÉRER UN PAIEMENT PAR ID
// ==========================================

router.get(
  "/:id",
  getPaymentById
);

// ==========================================
// MODIFIER UN PAIEMENT
// ==========================================

router.put(
  "/:id",
  updatePayment
);

// ==========================================
// SUPPRIMER UN PAIEMENT
// ==========================================

router.delete(
  "/:id",
  deletePayment
);

module.exports = router;









