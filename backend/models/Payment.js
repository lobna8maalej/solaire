const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    // ==========================================
    // CLIENT
    // ==========================================

    customerName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    // ==========================================
    // MONTANT
    // ==========================================

    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    currency: {
      type: String,
      default: "TND",
      uppercase: true,
    },

    // ==========================================
    // MÉTHODE DE PAIEMENT
    // ==========================================

    paymentMethod: {
      type: String,
      enum: [
        "Stripe",
        "Cash",
        "Bank Transfer",
      ],
      default: "Stripe",
    },

    // ==========================================
    // TRANSACTION STRIPE
    // ==========================================

    transactionId: {
      type: String,
      default: null,
    },

    stripePaymentIntentId: {
      type: String,
      default: null,
    },

    // ==========================================
    // SESSION STRIPE
    // ==========================================

    stripeSessionId: {
      type: String,
      default: null,
    },

    // ==========================================
    // DEVIS ASSOCIÉ
    // ==========================================

    quoteId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Quote",
      default: null,
    },

    // ==========================================
    // STATUT
    // ==========================================

    status: {
      type: String,
      enum: [
        "Pending",
        "Paid",
        "Failed",
        "Refunded",
      ],
      default: "Pending",
    },

    // ==========================================
    // DESCRIPTION
    // ==========================================

    description: {
      type: String,
      default: "",
    },
  },

  {
    timestamps: true,
  }
);

module.exports =
  mongoose.model("Payment", paymentSchema);