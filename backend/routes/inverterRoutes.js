const express = require("express");

const router = express.Router();

const inverterController = require("../controllers/inverterController");


// Créer un onduleur
router.post("/", inverterController.createInverter);


// Récupérer tous les onduleurs
router.get("/", inverterController.getInverters);


// Récupérer un onduleur par ID
router.get("/:id", inverterController.getInverterById);


// Modifier un onduleur
router.put("/:id", inverterController.updateInverter);


// Supprimer un onduleur
router.delete("/:id", inverterController.deleteInverter);


module.exports = router;