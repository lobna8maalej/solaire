const express = require("express");

const router = express.Router();

const {
  createAppointment,
  getAppointments,
  getAppointmentById,
  updateAppointment,
  deleteAppointment,
} = require("../controllers/appointmentController");


// Créer un rendez-vous
router.post("/", createAppointment);

// Récupérer tous les rendez-vous
router.get("/", getAppointments);

// Récupérer un rendez-vous par ID
router.get("/:id", getAppointmentById);

// Modifier un rendez-vous
router.put("/:id", updateAppointment);

// Supprimer un rendez-vous
router.delete("/:id", deleteAppointment);


module.exports = router;