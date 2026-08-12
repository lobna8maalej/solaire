const express = require("express");

const router = express.Router();

const {
  register,
  login,
  updateUser,
  getUsers,
  deleteUser
} = require("../controllers/authController");


// Créer un compte
router.post("/register", register);


// Connexion
router.post("/login", login);


// Récupérer tous les utilisateurs
router.get("/users", getUsers);


// Modifier un utilisateur
router.put("/:id", updateUser);


// Supprimer un utilisateur
router.delete("/:id", deleteUser);


module.exports = router;