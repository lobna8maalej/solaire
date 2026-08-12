const Panel = require("../models/Panel");

// Créer un panneau solaire
exports.createPanel = async (req, res) => {
  try {
    const panel = await Panel.create(req.body);

    res.status(201).json({
      success: true,
      data: panel,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


// Récupérer tous les panneaux
exports.getPanels = async (req, res) => {
  try {

    const panels = await Panel.find();

    res.json(panels);

  } catch(error){

    res.status(500).json({
      message:error.message
    });

  }
};


// Récupérer un panneau par ID
exports.getPanelById = async (req, res) => {
  try {
    const panel = await Panel.findById(req.params.id);

    if (!panel) {
      return res.status(404).json({
        success: false,
        message: "Panneau solaire introuvable",
      });
    }

    res.status(200).json({
      success: true,
      data: panel,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// Modifier un panneau
exports.updatePanel = async (req, res) => {
  try {
    const panel = await Panel.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!panel) {
      return res.status(404).json({
        success: false,
        message: "Panneau solaire introuvable",
      });
    }

    res.status(200).json({
      success: true,
      data: panel,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


// Supprimer un panneau
exports.deletePanel = async (req, res) => {
  try {
    const panel = await Panel.findByIdAndDelete(req.params.id);

    if (!panel) {
      return res.status(404).json({
        success: false,
        message: "Panneau solaire introuvable",
      });
    }

    res.status(200).json({
      success: true,
      message: "Panneau supprimé avec succès",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};