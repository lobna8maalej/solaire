const Quote = require("../models/Quote");
const sendEmail = require("../utils/sendEmail");


// Créer une demande de devis
exports.createQuote = async (req, res) => {

  try {

    const quote = await Quote.create(req.body);


    // Email confirmation client
    if (quote.email) {

      await sendEmail({

        to: quote.email,

        subject: "Confirmation de votre demande de devis solaire",

        html: `

        <h2>☀️ Solar Energy</h2>

        <p>
        Bonjour <strong>${quote.customerName}</strong>,
        </p>


        <p>
        Nous avons bien reçu votre demande de devis solaire.
        </p>


        <h3>Récapitulatif :</h3>


        <ul>

        <li>
        Nom : ${quote.customerName}
        </li>


        <li>
        Email : ${quote.email}
        </li>


        <li>
        Téléphone : ${quote.phone}
        </li>


        <li>
        Adresse : ${quote.address}
        </li>


        <li>
        Type installation : ${quote.serviceType}
        </li>


        <li>
        Consommation estimée : ${quote.estimatedConsumption} kWh
        </li>


        <li>
        Budget : ${quote.budget || "Non renseigné"} DT
        </li>


        <li>
        Message : ${quote.message}
        </li>


        </ul>


        <p>
        Notre équipe vous contactera prochainement.
        </p>


        <p>
        Cordialement,<br/>
        Solar Energy
        </p>

        `

      });

    }



    res.status(201).json({

      success:true,

      data:quote

    });



  } catch(error){


    console.log(error);


    res.status(400).json({

      success:false,

      message:error.message

    });


  }

};

// Récupérer tous les devis
exports.getQuotes = async (req, res) => {
  try {
    const quotes = await Quote.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: quotes.length,
      data: quotes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Récupérer un devis par ID
exports.getQuoteById = async (req, res) => {
  try {
    const quote = await Quote.findById(req.params.id);

    if (!quote) {
      return res.status(404).json({
        success: false,
        message: "Devis introuvable",
      });
    }

    res.status(200).json({
      success: true,
      data: quote,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Modifier un devis
exports.updateQuote = async (req, res) => {
  try {
    const quote = await Quote.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!quote) {
      return res.status(404).json({
        success: false,
        message: "Devis introuvable",
      });
    }

    res.status(200).json({
      success: true,
      data: quote,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Supprimer un devis
exports.deleteQuote = async (req, res) => {
  try {
    const quote = await Quote.findByIdAndDelete(req.params.id);

    if (!quote) {
      return res.status(404).json({
        success: false,
        message: "Devis introuvable",
      });
    }

    res.status(200).json({
      success: true,
      message: "Devis supprimé avec succès",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};