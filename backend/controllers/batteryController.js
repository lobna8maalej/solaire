const Battery = require("../models/Battery");


// Créer une batterie
exports.createBattery = async (req, res) => {
  try {

    const battery = await Battery.create(req.body);

    res.status(201).json({
      success: true,
      data: battery,
    });

  } catch (error) {

    res.status(400).json({
      success: false,
      message: error.message,
    });

  }
};



// Récupérer toutes les batteries
exports.getBatteries = async (req, res) => {

  try {

    const batteries = await Battery.find();

    res.status(200).json(batteries);

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};



// Récupérer une batterie par ID
exports.getBatteryById = async (req, res) => {

  try {

    const battery = await Battery.findById(req.params.id);


    if (!battery) {

      return res.status(404).json({
        success: false,
        message: "Batterie introuvable",
      });

    }


    res.status(200).json({
      success: true,
      data: battery,
    });


  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};



// Modifier une batterie
exports.updateBattery = async (req, res) => {

  try {

    const battery = await Battery.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );


    if (!battery) {

      return res.status(404).json({
        success: false,
        message: "Batterie introuvable",
      });

    }


    res.status(200).json({
      success: true,
      data: battery,
    });


  } catch (error) {

    res.status(400).json({
      success: false,
      message: error.message,
    });

  }

};



// Supprimer une batterie
exports.deleteBattery = async (req, res) => {

  try {

    const battery = await Battery.findByIdAndDelete(req.params.id);


    if (!battery) {

      return res.status(404).json({
        success: false,
        message: "Batterie introuvable",
      });

    }


    res.status(200).json({
      success: true,
      message: "Batterie supprimée avec succès",
    });


  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};