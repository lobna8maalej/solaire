const Contact = require("../models/Contact");
const sendEmail = require("../utils/sendEmail");

// Créer un message de contact
exports.createContact = async (req, res) => {
  try {
    const contact = await Contact.create(req.body);

    // Envoi d'un e-mail de confirmation
    if (contact.email) {
      await sendEmail({
        to: contact.email,
        subject: "Nous avons bien reçu votre message",
        html: `
          <h2>Merci de nous avoir contactés !</h2>

          <p>Bonjour <strong>${contact.fullName || contact.name || "Client"}</strong>,</p>

          <p>Nous avons bien reçu votre message et nous vous remercions de nous avoir contactés.</p>

          <h3>Votre message :</h3>

          <ul>
            <li><strong>Nom :</strong> ${contact.fullName || contact.name}</li>
            <li><strong>Email :</strong> ${contact.email}</li>
            <li><strong>Sujet :</strong> ${contact.subject}</li>
            <li><strong>Message :</strong> ${contact.message}</li>
          </ul>

          <p>Notre équipe vous répondra dans les plus brefs délais.</p>

          <br>

          <p>Cordialement,</p>
          <p><strong>Travel Booking Platform</strong></p>
        `,
      });
    }

    res.status(201).json({
      success: true,
      data: contact,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


// Récupérer tous les messages de contact
exports.getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find()
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts,
    });

  } catch (error) {
    console.error("Erreur getContacts :", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



// Récupérer un message par ID
exports.getContactById = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Message introuvable",
      });
    }

    res.status(200).json({
      success: true,
      data: contact,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Modifier un message
exports.updateContact = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Message introuvable",
      });
    }

    res.status(200).json({
      success: true,
      data: contact,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Supprimer un message
exports.deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Message introuvable",
      });
    }

    res.status(200).json({
      success: true,
      message: "Message supprimé avec succès",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};