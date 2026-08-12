const Appointment = require("../models/Appointment");
const sendEmail = require("../utils/sendEmail");

// Créer un rendez-vous
exports.createAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.create(req.body);

    // Envoi de l'e-mail de confirmation
    await sendEmail(
      appointment.email,
      "Confirmation de votre rendez-vous",
      "Votre rendez-vous a été enregistré avec succès.",
      `
        <h2>Bonjour ${appointment.customerName},</h2>

        <p>Votre rendez-vous a bien été enregistré.</p>

        <p><strong>Date :</strong> ${new Date(
          appointment.appointmentDate
        ).toLocaleDateString("fr-FR")}</p>

        <p><strong>Adresse :</strong> ${appointment.address}</p>

        <p><strong>Statut :</strong> ${appointment.status}</p>

        <br>

        <p>Merci de votre confiance.</p>

        <p>L'équipe <strong>Solar Platform</strong></p>
      `
    );

    res.status(201).json({
      success: true,
      message: "Rendez-vous créé et e-mail envoyé.",
      data: appointment,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Récupérer tous les rendez-vous
exports.getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: appointments.length,
      data: appointments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Récupérer un rendez-vous par ID
exports.getAppointmentById = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Rendez-vous introuvable",
      });
    }

    res.status(200).json({
      success: true,
      data: appointment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Modifier un rendez-vous
exports.updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Rendez-vous introuvable",
      });
    }

    res.status(200).json({
      success: true,
      data: appointment,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Supprimer un rendez-vous
exports.deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Rendez-vous introuvable",
      });
    }

    res.status(200).json({
      success: true,
      message: "Rendez-vous supprimé avec succès",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};