
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./MyQuotes.css";

export default function MyQuotes() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stripeLoading, setStripeLoading] = useState(false);

  const navigate = useNavigate();

  // ==========================================
  // RÉCUPÉRER MES DEVIS
  // ==========================================

  useEffect(() => {
    fetchQuotes();
  }, []);

  const fetchQuotes = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("❌ Vous devez être connecté.");
        navigate("/auth");
        return;
      }

      console.log("📡 Récupération des devis...");

      const response = await axios.get(
        "http://localhost:3000/api/quotes",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("📋 Réponse devis :", response.data);

      const data = Array.isArray(response.data)
        ? response.data
        : response.data.data || [];

      setQuotes(data);

    } catch (error) {
      console.error(
        "❌ Erreur récupération devis :",
        error.response?.data || error.message
      );

      if (error.code === "ERR_NETWORK") {
        alert(
          "❌ Impossible de contacter le serveur.\n\n" +
          "Vérifiez que le backend Node.js est démarré sur le port 3000."
        );
      } else {
        alert(
          error.response?.data?.message ||
          "❌ Impossible de récupérer vos devis."
        );
      }

    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // PAIEMENT STRIPE
  // ==========================================

  const handleStripePayment = async (quote) => {
    try {
      setStripeLoading(true);

      console.log("=================================");
      console.log("💳 DÉBUT PAIEMENT STRIPE");
      console.log("=================================");

      // Vérifier le devis
      if (!quote?._id) {
        alert("❌ Identifiant du devis manquant.");
        return;
      }

      // Vérifier le nom
      if (!quote.customerName) {
        alert("❌ Nom du client manquant.");
        return;
      }

      // Vérifier l'email
      if (!quote.email) {
        alert("❌ Email du client manquant.");
        return;
      }

      // Vérifier le montant
      const amount = Number(quote.budget);

      if (!amount || amount <= 0) {
        alert("❌ Le montant du devis est invalide.");
        return;
      }

      console.log("👤 Client :", quote.customerName);
      console.log("📧 Email :", quote.email);
      console.log("💰 Montant :", amount, "TND");
      console.log("📄 Quote ID :", quote._id);

      // ==========================================
      // APPEL BACKEND
      // ==========================================

      console.log(
        "📡 POST http://localhost:3000/api/payments/stripe-checkout"
      );

      const response = await axios.post(
        "http://localhost:3000/api/payments/stripe-checkout",
        {
          customerName: quote.customerName,
          email: quote.email,
          amount: amount,
          quoteId: quote._id,
          description:
            `Paiement du devis Solar Energy - ${quote._id}`,
        }
      );

      console.log("=================================");
      console.log("✅ RÉPONSE BACKEND");
      console.log("=================================");
      console.log(response.data);

      // ==========================================
      // VÉRIFIER URL STRIPE
      // ==========================================

      if (
        response.data?.success &&
        response.data?.url
      ) {
        console.log(
          "💳 URL Stripe reçue :",
          response.data.url
        );

        console.log(
          "🔄 Redirection vers Stripe..."
        );

        window.location.href =
          response.data.url;

        return;
      }

      // ==========================================
      // URL STRIPE ABSENTE
      // ==========================================

      console.error(
        "❌ URL Stripe absente :",
        response.data
      );

      alert(
        response.data?.message ||
        "❌ Impossible de créer la session Stripe."
      );

    } catch (error) {
      console.error("=================================");
      console.error("❌ ERREUR PAIEMENT STRIPE");
      console.error("=================================");

      console.error(
        "Message :",
        error.message
      );

      console.error(
        "Réponse serveur :",
        error.response?.data
      );

      console.error(
        "Status :",
        error.response?.status
      );

      if (error.code === "ERR_NETWORK") {
        alert(
          "❌ Le serveur backend n'est pas accessible.\n\n" +
          "Vérifiez que Node.js est démarré sur le port 3000."
        );
      } else {
        alert(
          error.response?.data?.message ||
          "❌ Impossible d'ouvrir le paiement Stripe."
        );
      }

    } finally {
      setStripeLoading(false);
    }
  };

  // ==========================================
  // CHARGEMENT
  // ==========================================

  if (loading) {
    return (
      <div className="my-quotes">
        <p>
          ⏳ Chargement de vos devis...
        </p>
      </div>
    );
  }

  // ==========================================
  // AFFICHAGE
  // ==========================================

  return (
    <div className="my-quotes">

      <h1>
        📋 Mes demandes de devis
      </h1>

      {quotes.length === 0 ? (
        <p>
          Aucun devis trouvé.
        </p>
      ) : (

        quotes.map((quote) => (

          <div
            className="quote-card"
            key={quote._id}
          >

            <h2>
              ☀️ Demande de devis
            </h2>

            {/* CLIENT */}

            <p>
              <strong>
                👤 Nom :
              </strong>{" "}
              {quote.customerName || "Non renseigné"}
            </p>

            <p>
              <strong>
                📧 Email :
              </strong>{" "}
              {quote.email || "Non renseigné"}
            </p>

            <p>
              <strong>
                📞 Téléphone :
              </strong>{" "}
              {quote.phone || "Non renseigné"}
            </p>

            <p>
              <strong>
                📍 Adresse :
              </strong>{" "}
              {quote.address || "Non renseignée"}
            </p>

            {/* INSTALLATION */}

            <p>
              <strong>
                🏠 Installation :
              </strong>{" "}
              {quote.serviceType || "Non renseignée"}
            </p>

            <p>
              <strong>
                ⚡ Consommation :
              </strong>{" "}
              {quote.estimatedConsumption || 0} kWh
            </p>

            {/* MONTANT */}

            <p>
              <strong>
                💰 Montant :
              </strong>{" "}
              {quote.budget
                ? `${quote.budget} DT`
                : "Non renseigné"}
            </p>

            {/* MESSAGE */}

            <p>
              <strong>
                💬 Message :
              </strong>{" "}
              {quote.message || "Aucun message"}
            </p>

            {/* STATUT */}

            <p>
              <strong>
                📊 Statut :
              </strong>{" "}
              {quote.status || "Pending"}
            </p>

            {/* ==========================================
                APPROUVÉ
            ========================================== */}

            {quote.status === "Approved" && (

              <div className="payment-section">

                <p className="payment-info">
                  🟢 Votre demande de devis
                  a été acceptée.
                </p>

                <p>
                  💰 Montant à payer :{" "}
                  <strong>
                    {quote.budget
                      ? `${quote.budget} DT`
                      : "Montant à confirmer"}
                  </strong>
                </p>

                {quote.budget ? (

                  <button
                    type="button"
                    className="payment-button"
                    onClick={() =>
                      handleStripePayment(quote)
                    }
                    disabled={stripeLoading}
                  >

                    {stripeLoading
                      ? "⏳ Redirection vers Stripe..."
                      : "💳 Payer maintenant avec Stripe"}

                  </button>

                ) : (

                  <p>
                    ⚠️ Le montant du devis
                    n'est pas encore défini.
                  </p>

                )}

              </div>

            )}

            {/* ==========================================
                PENDING
            ========================================== */}

            {quote.status === "Pending" && (

              <p className="pending-message">
                🟠 Votre demande est en attente
                de validation par
                l'administration.
              </p>

            )}

            {/* ==========================================
                REJECTED
            ========================================== */}

            {quote.status === "Rejected" && (

              <p className="rejected-message">
                🔴 Votre demande de devis
                a été refusée.
              </p>

            )}

            {/* ==========================================
                REVIEWED
            ========================================== */}

            {quote.status === "Reviewed" && (

              <p className="reviewed-message">
                🔵 Votre demande a été
                consultée par
                l'administration.
              </p>

            )}

          </div>

        ))

      )}

    </div>
  );
}



