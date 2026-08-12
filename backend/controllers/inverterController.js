const Inverter = require("../models/Inverter");

// Créer un onduleur
exports.createInverter = async (req, res) => {
  try {
    const inverter = await Inverter.create(req.body);

    res.status(201).json({
      success: true,
      data: inverter,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


 exports. getInverters = async (req, res) => {

  try {

    const inverters = await Inverter.find();

    res.json(inverters);

  } catch(error){

    res.status(500).json({
      message:error.message
    });

  }

};


// Récupérer un onduleur par ID
exports.getInverterById = async (req, res) => {
  try {
    const inverter = await Inverter.findById(req.params.id);

    if (!inverter) {
      return res.status(404).json({
        success: false,
        message: "Onduleur introuvable",
      });
    }

    res.status(200).json({
      success: true,
      data: inverter,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// Modifier un onduleur
exports.updateInverter = async (req, res) => {
  try {
    const inverter = await Inverter.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!inverter) {
      return res.status(404).json({
        success: false,
        message: "Onduleur introuvable",
      });
    }

    res.status(200).json({
      success: true,
      data: inverter,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


// Supprimer un onduleur
exports.deleteInverter = async (req, res) => {
  try {
    const inverter = await Inverter.findByIdAndDelete(req.params.id);

    if (!inverter) {
      return res.status(404).json({
        success: false,
        message: "Onduleur introuvable",
      });
    }

    res.status(200).json({
      success: true,
      message: "Onduleur supprimé avec succès",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};