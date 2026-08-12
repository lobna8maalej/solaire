const express = require("express");

const router = express.Router();

const {
  createReview,
  getReviews,
  getReviewById,
  updateReview,
  deleteReview,
} = require("../controllers/reviewController");


// Créer un avis
router.post("/", createReview);

// Récupérer tous les avis
router.get("/", getReviews);

// Récupérer un avis par ID
router.get("/:id", getReviewById);

// Modifier un avis
router.put("/:id", updateReview);

// Supprimer un avis
router.delete("/:id", deleteReview);


module.exports = router;