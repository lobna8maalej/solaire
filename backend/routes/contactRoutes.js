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


// ==========================================
// 📩 ENVOYER UN MESSAGE
// PUBLIC : PAS DE TOKEN
// ==========================================

router.post("/", createContact);


// ==========================================
// 🔐 ROUTES ADMIN
// TOKEN OBLIGATOIRE
// ==========================================

router.get("/", verifyToken, getContacts);

router.get("/:id", verifyToken, getContactById);

router.put("/:id", verifyToken, updateContact);

router.delete("/:id", verifyToken, deleteContact);


module.exports = router;
