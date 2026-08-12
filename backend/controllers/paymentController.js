const Payment = require("../models/Payment");
const sendEmail = require("../utils/sendEmail");

// Créer un paiement
exports.createPayment = async (req, res) => {
  try {
    const payment = await Payment.create(req.body);

    // Envoi d'un e-mail
    if (payment.email) {
      await sendEmail({
        to: payment.email,
        subject: "Confirmation de votre paiement",
        html: `
          <h2>Paiement confirmé</h2>

          <p>Bonjour <strong>${payment.fullName || payment.name || "Client"}</strong>,</p>

          <p>Nous avons bien reçu votre paiement.</p>

          <h3>Détails du paiement :</h3>

          <ul>
            <li><strong>Montant :</strong> ${payment.amount} ${payment.currency || "TND"}</li>
            <li><strong>Méthode :</strong> ${payment.paymentMethod}</li>
            <li><strong>Statut :</strong> ${payment.status}</li>
            <li><strong>Date :</strong> ${new Date().toLocaleString()}</li>
          </ul>

          <p>Merci pour votre confiance.</p>

          <p><strong>Travel Booking Platform</strong></p>
        `,
      });
    }

    res.status(201).json({
      success: true,
      data: payment,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Récupérer tous les paiements
exports.getPayments = async (req, res) => {
  try {
    const payments = await Payment.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: payments.length,
      data: payments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Récupérer un paiement par ID
exports.getPaymentById = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id);

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Paiement introuvable",
      });
    }

    res.status(200).json({
      success: true,
      data: payment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Modifier un paiement
exports.updatePayment = async (req, res) => {
  try {
    const payment = await Payment.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Paiement introuvable",
      });
    }

    res.status(200).json({
      success: true,
      data: payment,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Supprimer un paiement
exports.deletePayment = async (req, res) => {
  try {
    const payment = await Payment.findByIdAndDelete(req.params.id);

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Paiement introuvable",
      });
    }

    res.status(200).json({
      success: true,
      message: "Paiement supprimé avec succès",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};