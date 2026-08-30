
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// ==========================
// Register (Créer un compte)
// ==========================
exports.register = async (req, res) => {

  try {

    const {
      name,
      email,
      password,
      phone
    } = req.body;


    // Vérifier si l'utilisateur existe
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email déjà utilisé"
      });
    }


    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);


    // Créer utilisateur
    const user = await User.create({

      name,
      email,
      password: hashedPassword,
      phone,

      // Tous les utilisateurs inscrits sont des clients
      role: "client"

    });


    res.status(201).json({
      success: true,
      message: "Compte créé avec succès",
      data: user
    });


  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};



// ==========================
// Login (Connexion)
// ==========================
exports.login = async (req, res) => {

  try {

    const {
      email,
      password
    } = req.body;


    // Chercher utilisateur
    const user = await User.findOne({ email });


    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Utilisateur introuvable"
      });
    }


    // Vérifier mot de passe
    const isMatch = await bcrypt.compare(
      password,
      user.password
    );


    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Mot de passe incorrect"
      });
    }


    // Générer token JWT
    const token = jwt.sign(

      {
        id: user._id,
        role: user.role
      },

      process.env.JWT_SECRET,

      {
        expiresIn: "7d"
      }

    );


    res.status(200).json({

      success: true,

      message: "Connexion réussie",

      token,

      user

    });


  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};



// ==========================
// Modifier utilisateur
// ==========================
exports.updateUser = async (req, res) => {

  try {

    const user = await User.findByIdAndUpdate(

      req.params.id,

      req.body,

      {
        new: true,
        runValidators: true
      }

    );


    if (!user) {

      return res.status(404).json({
        success: false,
        message: "Utilisateur introuvable"
      });

    }


    res.status(200).json({

      success: true,

      data: user

    });


  } catch (error) {

    console.error(error);

    res.status(400).json({

      success: false,

      message: error.message

    });

  }

};



// ==========================
// Changer le mot de passe
// ==========================
exports.changePassword = async (req, res) => {

  try {

    const { password } = req.body;


    // Vérifier le nouveau mot de passe
    if (!password) {

      return res.status(400).json({

        success: false,

        message: "Le nouveau mot de passe est obligatoire"

      });

    }


    // Vérifier la longueur
    if (password.length < 6) {

      return res.status(400).json({

        success: false,

        message: "Le mot de passe doit contenir au moins 6 caractères"

      });

    }


    // Chercher l'utilisateur
    const user = await User.findById(req.params.id);


    if (!user) {

      return res.status(404).json({

        success: false,

        message: "Utilisateur introuvable"

      });

    }


    // Hasher le nouveau mot de passe
    const hashedPassword = await bcrypt.hash(
      password,
      10
    );


    // Modifier le mot de passe
    user.password = hashedPassword;


    // Sauvegarder
    await user.save();


    res.status(200).json({

      success: true,

      message: "Mot de passe modifié avec succès"

    });


  } catch (error) {

    console.error(error);

    res.status(500).json({

      success: false,

      message: error.message

    });

  }

};



// ==========================
// Récupérer tous les utilisateurs
// ==========================
exports.getUsers = async (req, res) => {

  try {

    const users = await User.find()

      .select("-password")

      .sort({
        createdAt: -1
      });


    res.status(200).json({

      success: true,

      count: users.length,

      data: users

    });


  } catch (error) {

    console.error(error);

    res.status(500).json({

      success: false,

      message: error.message

    });

  }

};



// ==========================
// Supprimer utilisateur
// ==========================
exports.deleteUser = async (req, res) => {

  try {

    const user = await User.findByIdAndDelete(
      req.params.id
    );


    if (!user) {

      return res.status(404).json({

        success: false,

        message: "Utilisateur introuvable"

      });

    }


    res.status(200).json({

      success: true,

      message: "Utilisateur supprimé avec succès"

    });


  } catch (error) {

    console.error(error);

    res.status(500).json({

      success: false,

      message: error.message

    });

  }

};

