const express = require("express");

const router = express.Router();

const {
  createContact,
  getContacts,
  getContactById,
  updateContact,
  deleteContact,
} = require("../controllers/contactController");

const { verifyToken } = require("../middleware/auth");

// Toutes les routes Contact sont privées
router.use(verifyToken);

// Créer un message
router.post("/", createContact);

// Récupérer tous les messages
router.get("/", getContacts);

// Récupérer un message par ID
router.get("/:id", getContactById);

// Modifier un message
router.put("/:id", updateContact);

// Supprimer un message
router.delete("/:id", deleteContact);

module.exports = router;

