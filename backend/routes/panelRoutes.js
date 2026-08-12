const express = require("express");

const router = express.Router();

const panelController = require("../controllers/panelController");


// Créer un panneau solaire
router.post("/", panelController.createPanel);


// Récupérer tous les panneaux
router.get("/", panelController.getPanels);


// Récupérer un panneau par ID
router.get("/:id", panelController.getPanelById);


// Modifier un panneau
router.put("/:id", panelController.updatePanel);


// Supprimer un panneau
router.delete("/:id", panelController.deletePanel);


module.exports = router;