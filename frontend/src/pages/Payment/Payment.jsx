
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "./Payment.css";

export default function Payment() {

  const { quoteId } = useParams();

  const navigate = useNavigate();

  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paymentLoading, setPaymentLoading] = useState(false);

  // ==========================================
  // RÉCUPÉRER LE DEVIS
  // ==========================================

  useEffect(() => {
    fetchQuote();
  }, [quoteId]);

  const fetchQuote = async () => {

    try {

      const token = localStorage.getItem("token");

      if (!token) {

        alert("❌ Vous devez être connecté.");

        navigate("/auth");

        return;
      }

      console.log("🔑 Token trouvé");

      console.log(
        "📋 Récupération du devis :",
        quoteId
      );

      const response = await axios.get(
        `http://localhost:3000/api/quotes/${quoteId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log(
        "📋 Réponse API devis :",
        response.data
      );

      const quoteData =
        response.data.data ||
        response.data.quote ||
        response.data;

      if (!quoteData) {

        throw new Error(
          "Devis introuvable."
        );

      }

      console.log(
        "✅ Devis récupéré :",
        quoteData
      );

      setQuote(quoteData);

    } catch (error) {

      console.error(
        "❌ Erreur récupération devis :",
        error.response?.data ||
        error.message
      );

      alert(
        error.response?.data?.message ||
        "❌ Impossible de récupérer le devis."
      );

    } finally {

      setLoading(false);

    }
  };

  // ==========================================
  // PAIEMENT STRIPE
  // ==========================================

  const handleStripePayment = async () => {

    try {

      if (!quote) {

        alert(
          "❌ Devis introuvable."
        );

        return;
      }

      // ==========================================
      // VÉRIFIER LE STATUT DU DEVIS
      // ==========================================

      if (quote.status !== "Approved") {

        alert(
          "⚠️ Ce devis n'est pas encore accepté."
        );

        return;
      }

      // ==========================================
      // DONNÉES DU DEVIS
      // ==========================================

      const customerName =
        quote.customerName;

      const email =
        quote.email;

      const amount =
        Number(quote.budget);

      // ==========================================
      // DEBUG
      // ==========================================

      console.log(
        "================================="
      );

      console.log(
        "💳 PRÉPARATION PAIEMENT STRIPE"
      );

      console.log(
        "👤 Nom :",
        customerName
      );

      console.log(
        "📧 Email :",
        email
      );

      console.log(
        "💰 Montant :",
        amount
      );

      console.log(
        "📄 Quote ID :",
        quoteId
      );

      console.log(
        "================================="
      );

      // ==========================================
      // VALIDATION
      // ==========================================

      if (!customerName) {

        alert(
          "❌ Le nom du client est obligatoire."
        );

        return;
      }

      if (!email) {

        alert(
          "❌ L'email du client est obligatoire."
        );

        return;
      }

      if (
        Number.isNaN(amount) ||
        amount <= 0
      ) {

        alert(
          "❌ Le montant du devis est invalide."
        );

        return;
      }

      // ==========================================
      // LOADING
      // ==========================================

      setPaymentLoading(true);

      // ==========================================
      // TOKEN
      // ==========================================

      const token =
        localStorage.getItem("token");

      // ==========================================
      // CRÉER LA SESSION STRIPE
      // ==========================================

      const response = await axios.post(

        "http://localhost:3000/api/payments/create-checkout-session",

        {

          customerName:
            customerName,

          email:
            email,

          amount:
            amount,

          quoteId:
            quoteId,

          description:
            `Paiement du devis ${quoteId}`,

        },

        {

          headers: {

            Authorization:
              `Bearer ${token}`,

            "Content-Type":
              "application/json",

          },

        }

      );

      // ==========================================
      // RÉPONSE BACKEND
      // ==========================================

      console.log(
        "💳 Réponse Stripe :",
        response.data
      );

      // ==========================================
      // REDIRECTION STRIPE
      // ==========================================

      if (
        response.data.success &&
        response.data.url
      ) {

        console.log(
          "✅ Redirection vers Stripe..."
        );

        window.location.href =
          response.data.url;

        return;
      }

      // ==========================================
      // PAS D'URL
      // ==========================================

      alert(
        "❌ Stripe n'a pas retourné d'URL de paiement."
      );

    } catch (error) {

      console.error(
        "❌ ERREUR STRIPE :",
        error.response?.data ||
        error.message
      );

      alert(

        error.response?.data?.message ||

        "❌ Impossible d'ouvrir Stripe."

      );

    } finally {

      setPaymentLoading(false);

    }
  };

  // ==========================================
  // CHARGEMENT
  // ==========================================

  if (loading) {

    return (

      <div className="payment-page">

        <div className="payment-form">

          <h2>
            ⏳ Chargement du devis...
          </h2>

        </div>

      </div>

    );

  }

  // ==========================================
  // DEVIS INTROUVABLE
  // ==========================================

  if (!quote) {

    return (

      <div className="payment-page">

        <div className="payment-form">

          <h2>
            ❌ Devis introuvable
          </h2>

          <button
            type="button"
            onClick={() =>
              navigate("/my-quotes")
            }
          >
            📋 Retour à mes devis
          </button>

        </div>

      </div>

    );

  }

  // ==========================================
  // AFFICHAGE
  // ==========================================

  return (

    <div className="payment-page">

      <div className="payment-form">

        <h1>
          💳 Paiement - Solar Energy
        </h1>

        <p>
          Effectuez le paiement de votre
          installation solaire.
        </p>

        <hr />

        {/* CLIENT */}

        <p>

          👤{" "}

          <strong>
            Nom :
          </strong>{" "}

          {quote.customerName ||
            "Non renseigné"}

        </p>

        {/* EMAIL */}

        <p>

          📧{" "}

          <strong>
            Email :
          </strong>{" "}

          {quote.email ||
            "Non renseigné"}

        </p>

        {/* MONTANT */}

        <p>

          💰{" "}

          <strong>
            Montant :
          </strong>{" "}

          {quote.budget
            ? `${quote.budget} DT`
            : "Non renseigné"}

        </p>

        {/* STATUT */}

        <p>

          📊{" "}

          <strong>
            Statut :
          </strong>{" "}

          {quote.status}

        </p>

        {/* INSTALLATION */}

        <p>

          🏠{" "}

          <strong>
            Installation :
          </strong>{" "}

          {quote.serviceType ||
            "Non renseignée"}

        </p>

        {/* CONSOMMATION */}

        <p>

          ⚡{" "}

          <strong>
            Consommation :
          </strong>{" "}

          {quote.estimatedConsumption
            ? `${quote.estimatedConsumption} kWh`
            : "Non renseignée"}

        </p>

        <hr />

        {/* ======================================
            PAIEMENT
        ====================================== */}

        {quote.status === "Approved" ? (

          <button
            type="button"
            onClick={handleStripePayment}
            disabled={paymentLoading}
          >

            {paymentLoading

              ? "⏳ Ouverture de Stripe..."

              : "💳 Payer avec Stripe"

            }

          </button>

        ) : (

          <div>

            <p>
              ⚠️ Votre devis doit être accepté
              avant de pouvoir effectuer le paiement.
            </p>

          </div>

        )}

      </div>

    </div>

  );

}




