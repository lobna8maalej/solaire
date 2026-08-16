
const Payment = require("../models/Payment");
const sendEmail = require("../utils/sendEmail");
const Stripe = require("stripe");

const stripe = Stripe(
  process.env.STRIPE_SECRET_KEY
);

// ==========================================
// CRÉER UN PAIEMENT NORMAL
// ==========================================

exports.createPayment = async (req, res) => {

  try {

    const payment =
      await Payment.create(req.body);

    if (payment.email) {

      await sendEmail({

        to: payment.email,

        subject:
          "Confirmation de votre paiement - Solar Energy",

        html: `
          <h2>☀️ Solar Energy</h2>

          <h3>Paiement enregistré</h3>

          <p>
            Bonjour
            <strong>
              ${payment.customerName || "Client"}
            </strong>,
          </p>

          <p>
            Nous avons bien enregistré votre paiement.
          </p>

          <ul>

            <li>
              <strong>Montant :</strong>
              ${payment.amount}
              ${payment.currency || "TND"}
            </li>

            <li>
              <strong>Méthode :</strong>
              ${payment.paymentMethod}
            </li>

            <li>
              <strong>Statut :</strong>
              ${payment.status}
            </li>

            <li>
              <strong>Transaction :</strong>
              ${payment.transactionId || "Non renseignée"}
            </li>

          </ul>

          <p>
            Merci pour votre confiance.
          </p>

          <strong>
            ☀️ Solar Energy
          </strong>
        `,
      });

    }

    res.status(201).json({

      success: true,

      message:
        "Paiement créé avec succès",

      data: payment,

    });

  } catch (error) {

    console.error(
      "❌ Erreur création paiement :",
      error
    );

    res.status(400).json({

      success: false,

      message: error.message,

    });

  }

};


// ==========================================
// STRIPE CHECKOUT
// ==========================================

exports.createStripeCheckout = async (req, res) => {
  try {
    const {
      customerName,
      email,
      amount,
      description,
      quoteId,
    } = req.body;

    // ==========================================
    // VÉRIFICATIONS
    // ==========================================

    if (!customerName || !email || !amount || !quoteId) {
      return res.status(400).json({
        success: false,
        message:
          "Nom, email, montant et devis sont obligatoires.",
      });
    }

    const numericAmount = Number(amount);

    if (
      Number.isNaN(numericAmount) ||
      numericAmount <= 0
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Le montant doit être supérieur à 0.",
      });
    }

    // ==========================================
    // CRÉER LE PAIEMENT DANS MONGODB
    // ==========================================

    const payment = await Payment.create({
      customerName,
      email,
      amount: numericAmount,
      currency: "TND",
      paymentMethod: "Stripe",
      status: "Pending",
      quoteId,
      description:
        description ||
        `Paiement du devis ${quoteId}`,
    });

    console.log(
      "💾 Paiement créé dans MongoDB :",
      payment._id
    );

    // ==========================================
    // CRÉER SESSION STRIPE
    // ==========================================

    const session =
      await stripe.checkout.sessions.create({

        mode: "payment",

        payment_method_types: [
          "card",
        ],

        customer_email: email,

        line_items: [
          {
            price_data: {

              /*
               * Stripe ne gère pas TND dans ton
               * intégration actuelle.
               *
               * Pour un test Stripe :
               * on convertit provisoirement
               * les DT en EUR.
               */

              currency: "eur",

              product_data: {
                name:
                  "Installation solaire - Solar Energy",

                description:
                  description ||
                  "Paiement installation solaire",
              },

              unit_amount:
                Math.round(
                  numericAmount * 100
                ),
            },

            quantity: 1,
          },
        ],

        // ==========================================
        // SUCCÈS
        // ==========================================

        success_url:
          "http://localhost:5173/payment-success?session_id={CHECKOUT_SESSION_ID}",

        // ==========================================
        // ANNULATION
        // ==========================================

        cancel_url:
          "http://localhost:5173/payment-cancel",

        // ==========================================
        // METADATA
        // ==========================================

        metadata: {

          paymentId:
            String(payment._id),

          quoteId:
            String(quoteId),

          customerName:
            String(customerName),

          email:
            String(email),
        },
      });

    // ==========================================
    // SAUVEGARDER SESSION STRIPE
    // ==========================================

    payment.stripeSessionId =
      session.id;

    await payment.save();

    console.log(
      "💳 Session Stripe créée :",
      session.id
    );

    // ==========================================
    // RÉPONSE
    // ==========================================

    return res.status(200).json({

      success: true,

      message:
        "Session Stripe créée avec succès.",

      sessionId:
        session.id,

      url:
        session.url,

      paymentId:
        payment._id,

    });

  } catch (error) {

    console.error(
      "❌ ERREUR STRIPE CHECKOUT :",
      error
    );

    return res.status(500).json({

      success: false,

      message:
        error.message,

    });
  }
};

// ==========================================
// WEBHOOK STRIPE
// ==========================================

// ==========================================
// WEBHOOK STRIPE
// ==========================================

exports.stripeWebhook = async (req, res) => {
  const signature = req.headers["stripe-signature"];

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (error) {
    console.error(
      "❌ Signature Stripe invalide :",
      error.message
    );

    return res.status(400).send(
      `Webhook Error: ${error.message}`
    );
  }

  console.log(
    "🔔 Événement Stripe :",
    event.type
  );

  // ==========================================
  // PAIEMENT RÉUSSI
  // ==========================================

  if (
    event.type === "checkout.session.completed"
  ) {
    const session = event.data.object;

    console.log(
      "💳 PAIEMENT STRIPE RÉUSSI :",
      session.id
    );

    try {

      // ==========================================
      // RÉCUPÉRER LE PAYMENT ID
      // ==========================================

      const paymentId =
        session.metadata?.paymentId;

      const quoteId =
        session.metadata?.quoteId;

      if (!paymentId) {
        console.error(
          "❌ paymentId absent des metadata Stripe"
        );

        return res.status(200).json({
          received: true,
        });
      }

      // ==========================================
      // RECHERCHER LE PAIEMENT
      // ==========================================

      const payment =
        await Payment.findById(paymentId);

      if (!payment) {

        console.error(
          "❌ Paiement MongoDB introuvable :",
          paymentId
        );

        return res.status(200).json({
          received: true,
        });
      }

      // ==========================================
      // METTRE À JOUR LE PAIEMENT
      // ==========================================

      payment.status = "Paid";

      payment.paymentMethod = "Stripe";

      // ID réel de la transaction/session Stripe
      payment.transactionId = session.id;

      // Conserver aussi la session Stripe
      payment.stripeSessionId = session.id;

      // On garde le montant du devis
      payment.amount =
        Number(payment.amount);

      payment.currency = "EUR";

      // Garder le devis associé
      if (quoteId) {
        payment.quoteId = quoteId;
      }

      await payment.save();

      console.log(
        "================================="
      );

      console.log(
        "✅ PAIEMENT MIS À JOUR"
      );

      console.log(
        "👤 Client :",
        payment.customerName
      );

      console.log(
        "💰 Montant :",
        payment.amount,
        payment.currency
      );

      console.log(
        "💳 Méthode :",
        payment.paymentMethod
      );

      console.log(
        "🔢 Transaction :",
        payment.transactionId
      );

      console.log(
        "📊 Statut :",
        payment.status
      );

      console.log(
        "================================="
      );
    } catch (error) {

      console.error(
        "❌ Erreur enregistrement paiement :",
        error
      );
    }
  }

  // ==========================================
  // RÉPONSE À STRIPE
  // ==========================================

  return res.status(200).json({
    received: true,
  });
};
// ==========================================
// RÉCUPÉRER TOUS LES PAIEMENTS
// ==========================================

exports.getPayments = async (
  req,
  res
) => {

  try {

    const payments =
      await Payment
        .find()
        .sort({
          createdAt: -1,
        });

    res.status(200).json({

      success: true,

      count:
        payments.length,

      data:
        payments,

    });

  } catch (error) {

    console.error(
      "❌ Erreur récupération paiements :",
      error
    );

    res.status(500).json({

      success: false,

      message:
        error.message,

    });

  }

};


// ==========================================
// RÉCUPÉRER UN PAIEMENT
// ==========================================

exports.getPaymentById = async (
  req,
  res
) => {

  try {

    const payment =
      await Payment.findById(
        req.params.id
      );

    if (!payment) {

      return res.status(404).json({

        success: false,

        message:
          "Paiement introuvable",

      });

    }

    res.status(200).json({

      success: true,

      data:
        payment,

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message:
        error.message,

    });

  }

};


// ==========================================
// MODIFIER
// ==========================================

exports.updatePayment = async (
  req,
  res
) => {

  try {

    const payment =
      await Payment.findByIdAndUpdate(

        req.params.id,

        req.body,

        {
          new: true,
          runValidators: true,
        }

      );

    if (!payment) {

      return res.status(404).json({

        success: false,

        message:
          "Paiement introuvable",

      });

    }

    res.status(200).json({

      success: true,

      message:
        "Paiement modifié avec succès",

      data:
        payment,

    });

  } catch (error) {

    res.status(400).json({

      success: false,

      message:
        error.message,

    });

  }

};


// ==========================================
// SUPPRIMER
// ==========================================

exports.deletePayment = async (
  req,
  res
) => {

  try {

    const payment =
      await Payment.findByIdAndDelete(
        req.params.id
      );

    if (!payment) {

      return res.status(404).json({

        success: false,

        message:
          "Paiement introuvable",

      });

    }

    res.status(200).json({

      success: true,

      message:
        "Paiement supprimé avec succès",

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message:
        error.message,

    });

  }

};



