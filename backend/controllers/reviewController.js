const Review = require("../models/Review");
const sendEmail = require("../utils/sendEmail");

// Créer un avis
exports.createReview = async (req, res) => {
  try {
    const review = await Review.create(req.body);

    // Envoi d'un e-mail de confirmation
    if (review.email) {
      await sendEmail({
        to: review.email,
        subject: "Merci pour votre avis",
        html: `
          <h2>Merci pour votre avis !</h2>

          <p>Bonjour <strong>${review.fullName || review.name || "Client"}</strong>,</p>

          <p>Nous avons bien reçu votre avis et nous vous remercions d'avoir partagé votre expérience.</p>

          <h3>Votre avis :</h3>

          <ul>
            <li><strong>Nom :</strong> ${review.fullName || review.name}</li>
            <li><strong>Email :</strong> ${review.email}</li>
            <li><strong>Note :</strong> ${review.rating || "Non renseignée"} ⭐</li>
            <li><strong>Commentaire :</strong> ${review.comment || review.message || "Aucun commentaire"}</li>
          </ul>

          <p>Votre retour nous aide à améliorer continuellement nos services.</p>

          <br>

          <p>Cordialement,</p>
          <p><strong>Travel Booking Platform</strong></p>
        `,
      });
    }

    res.status(201).json({
      success: true,
      data: review,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Récupérer tous les avis
exports.getReviews = async (req, res) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: reviews.length,
      data: reviews,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Récupérer un avis par ID
exports.getReviewById = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Avis introuvable",
      });
    }

    res.status(200).json({
      success: true,
      data: review,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Modifier un avis
exports.updateReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Avis introuvable",
      });
    }

    res.status(200).json({
      success: true,
      data: review,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Supprimer un avis
exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Avis introuvable",
      });
    }

    res.status(200).json({
      success: true,
      message: "Avis supprimé avec succès",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};