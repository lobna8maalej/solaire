const express = require("express");

const router = express.Router();

const batteryController = require("../controllers/batteryController");


// Créer une batterie
router.post("/", batteryController.createBattery);


// Récupérer toutes les batteries
router.get("/", batteryController.getBatteries);


// Récupérer une batterie par ID
router.get("/:id", batteryController.getBatteryById);


// Modifier une batterie
router.put("/:id", batteryController.updateBattery);


// Supprimer une batterie
router.delete("/:id", batteryController.deleteBattery);


module.exports = router;