import { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";

export default function Dashboard() {
  const [quotes, setQuotes] = useState([]);

  const [stats, setStats] = useState({
    users: 0,
    panels: 0,
    batteries: 0,
    inverters: 0,
    appointments: 0,
    quotes: 0,
    payments: 0,
    contacts: 0,
    reviews: 0,
  });

  const [loading, setLoading] = useState(true);
  const [quotesLoading, setQuotesLoading] = useState(true);

  const [error, setError] = useState("");
  const [quotesError, setQuotesError] = useState("");

  // ==================================================
  // CHARGEMENT INITIAL
  // ==================================================

  useEffect(() => {
    fetchDashboard();
    fetchQuotes();
  }, []);

  // ==================================================
  // RÉCUPÉRER LES STATISTIQUES
  // ==================================================

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      console.log("🔐 TOKEN :", token);

      if (!token) {
        setError(
          "❌ Token manquant. Veuillez vous connecter."
        );
        return;
      }

      const response = await axios.get(
        "http://localhost:3000/api/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log(
        "📊 DASHBOARD API :",
        response.data
      );

      if (
        response.data &&
        response.data.success &&
        response.data.data
      ) {
        const data = response.data.data;

        setStats({
          users: data.users || 0,
          panels: data.panels || 0,
          batteries: data.batteries || 0,
          inverters: data.inverters || 0,
          appointments: data.appointments || 0,
          quotes: data.quotes || 0,
          payments: data.payments || 0,
          contacts: data.contacts || 0,
          reviews: data.reviews || 0,
        });

        console.log(
          "✅ STATISTIQUES CHARGÉES :",
          data
        );
      } else {
        setError(
          "❌ Format de réponse API incorrect."
        );
      }

    } catch (error) {
      console.error(
        "❌ ERREUR DASHBOARD :",
        error.response?.data ||
          error.message
      );

      if (error.response?.status === 401) {
        setError(
          "❌ Session expirée. Veuillez vous reconnecter."
        );

        localStorage.removeItem("token");
      } else {
        setError(
          error.response?.data?.message ||
            "❌ Impossible de récupérer les statistiques."
        );
      }

    } finally {
      setLoading(false);
    }
  };

  // ==================================================
  // RÉCUPÉRER LES DEVIS
  // ==================================================

  const fetchQuotes = async () => {
    try {
      setQuotesLoading(true);
      setQuotesError("");

      const token = localStorage.getItem("token");

      if (!token) {
        setQuotesError(
          "❌ Token manquant."
        );
        return;
      }

      const response = await axios.get(
        "http://localhost:3000/api/quotes",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log(
        "📄 API DEVIS :",
        response.data
      );

      let quotesData = [];

      // ==============================================
      // FORMAT 1
      // ==============================================

      if (Array.isArray(response.data)) {
        quotesData = response.data;
      }

      // ==============================================
      // FORMAT 2
      // { data: [...] }
      // ==============================================

      else if (
        Array.isArray(response.data.data)
      ) {
        quotesData = response.data.data;
      }

      // ==============================================
      // FORMAT 3
      // { quotes: [...] }
      // ==============================================

      else if (
        Array.isArray(response.data.quotes)
      ) {
        quotesData = response.data.quotes;
      }

      // ==============================================
      // FORMAT 4
      // { data: { quotes: [...] } }
      // ==============================================

      else if (
        response.data.data &&
        Array.isArray(
          response.data.data.quotes
        )
      ) {
        quotesData =
          response.data.data.quotes;
      }

      console.log(
        "📄 DEVIS RÉCUPÉRÉS :",
        quotesData
      );

      console.log(
        "📊 NOMBRE DE DEVIS :",
        quotesData.length
      );

      setQuotes(quotesData);

    } catch (error) {
      console.error(
        "❌ ERREUR RÉCUPÉRATION DEVIS :",
        error.response?.data ||
          error.message
      );

      setQuotes([]);

      setQuotesError(
        error.response?.data?.message ||
          "❌ Impossible de récupérer les demandes de devis."
      );

    } finally {
      setQuotesLoading(false);
    }
  };

  // ==================================================
  // MODIFIER LE STATUT D'UN DEVIS
  // ==================================================

  const updateQuoteStatus = async (
    id,
    status
  ) => {
    try {
      const token =
        localStorage.getItem("token");

      if (!token) {
        alert(
          "❌ Token manquant. Veuillez vous connecter."
        );
        return;
      }

      const response = await axios.put(
        `http://localhost:3000/api/quotes/${id}`,
        {
          status: status,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log(
        "✅ STATUT DEVIS MODIFIÉ :",
        response.data
      );

      // ==============================================
      // MISE À JOUR IMMÉDIATE
      // ==============================================

      setQuotes((prevQuotes) =>
        prevQuotes.map((quote) =>
          quote._id === id
            ? {
                ...quote,
                status: status,
              }
            : quote
        )
      );

      // ==============================================
      // MESSAGE
      // ==============================================

      if (status === "Reviewed") {
        alert(
          "👁️ Demande marquée comme consultée."
        );
      }

      if (status === "Approved") {
        alert(
          "✅ Devis accepté."
        );
      }

      if (status === "Rejected") {
        alert(
          "❌ Devis refusé."
        );
      }

    } catch (error) {
      console.error(
        "❌ ERREUR MODIFICATION DEVIS :",
        error.response?.data ||
          error.message
      );

      alert(
        error.response?.data?.message ||
          "❌ Impossible de modifier le statut du devis."
      );
    }
  };

  // ==================================================
  // LABEL STATUT
  // ==================================================

  const getQuoteStatusLabel = (
    status
  ) => {
    switch (status) {
      case "Pending":
        return "🟠 En attente";

      case "Reviewed":
        return "🔵 Demande consultée";

      case "Approved":
        return "🟢 Acceptée";

      case "Rejected":
        return "🔴 Refusée";

      default:
        return "🟠 En attente";
    }
  };

  // ==================================================
  // AFFICHAGE
  // ==================================================

  return (
    <div className="dashboard">

      <div className="dashboard-content">

        {/* ==================================================
            TITRE
        ================================================== */}

        <h1>
          ☀️ Dashboard Admin
        </h1>

        {/* ==================================================
            ERREUR DASHBOARD
        ================================================== */}

        {!loading && error && (
          <div className="error-message">
            {error}

            <br />

            <button
              type="button"
              onClick={fetchDashboard}
            >
              🔄 Réessayer
            </button>
          </div>
        )}

        {/* ==================================================
            STATISTIQUES
        ================================================== */}

        {loading ? (

          <p className="loading-message">
            ⏳ Chargement des statistiques...
          </p>

        ) : !error ? (

          <div className="stats-container">

            {/* USERS */}

            <div className="stat-card">
              <h3>
                👥 Utilisateurs
              </h3>

              <p>
                {stats.users}
              </p>
            </div>

            {/* PANNEAUX */}

            <div className="stat-card">
              <h3>
                ☀️ Panneaux
              </h3>

              <p>
                {stats.panels}
              </p>
            </div>

            {/* BATTERIES */}

            <div className="stat-card">
              <h3>
                🔋 Batteries
              </h3>

              <p>
                {stats.batteries}
              </p>
            </div>

            {/* ONDULEURS */}

            <div className="stat-card">
              <h3>
                ⚡ Onduleurs
              </h3>

              <p>
                {stats.inverters}
              </p>
            </div>

            {/* RENDEZ-VOUS */}

            <div className="stat-card">
              <h3>
                📅 Rendez-vous
              </h3>

              <p>
                {stats.appointments}
              </p>
            </div>

            {/* DEVIS */}

            <div className="stat-card">
              <h3>
                📄 Demandes de devis
              </h3>

              <p>
                {stats.quotes}
              </p>
            </div>

            {/* PAIEMENTS */}

            <div className="stat-card">
              <h3>
                💳 Paiements
              </h3>

              <p>
                {stats.payments}
              </p>
            </div>

            {/* CONTACTS */}

            <div className="stat-card">
              <h3>
                📩 Contacts
              </h3>

              <p>
                {stats.contacts}
              </p>
            </div>

            {/* AVIS */}

            <div className="stat-card">
              <h3>
                ⭐ Avis
              </h3>

              <p>
                {stats.reviews}
              </p>
            </div>

          </div>

        ) : null}

        {/* ==================================================
            DEMANDES DE DEVIS
        ================================================== */}

        <div className="quotes-section">

          <h2>
            📋 Demandes de devis reçues
          </h2>

          {/* CHARGEMENT */}

          {quotesLoading && (
            <p className="loading-message">
              ⏳ Chargement des demandes de devis...
            </p>
          )}

          {/* ERREUR */}

          {!quotesLoading &&
            quotesError && (
              <div className="error-message">

                {quotesError}

                <br />

                <button
                  type="button"
                  onClick={fetchQuotes}
                >
                  🔄 Réessayer
                </button>

              </div>
            )}

          {/* AUCUN DEVIS */}

          {!quotesLoading &&
            !quotesError &&
            quotes.length === 0 && (

              <p className="empty-message">
                📭 Aucune demande de devis pour le moment.
              </p>

            )}

          {/* LISTE DES DEVIS */}

          {!quotesLoading &&
            !quotesError &&
            quotes.length > 0 && (

              <div className="quotes-list">

                {quotes.map((quote) => (

                  <div
                    className="quote-card"
                    key={quote._id}
                  >

                    {/* NOM */}

                    <h3>
                      👤{" "}
                      {quote.customerName ||
                        quote.name ||
                        "Client inconnu"}
                    </h3>

                    {/* EMAIL */}

                    <p>
                      📧{" "}
                      <strong>
                        Email :
                      </strong>{" "}

                      {quote.email ||
                        "Non renseigné"}
                    </p>

                    {/* TÉLÉPHONE */}

                    <p>
                      📞{" "}
                      <strong>
                        Téléphone :
                      </strong>{" "}

                      {quote.phone ||
                        "Non renseigné"}
                    </p>

                    {/* ADRESSE */}

                    <p>
                      📍{" "}
                      <strong>
                        Adresse :
                      </strong>{" "}

                      {quote.address ||
                        "Non renseignée"}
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

                      {quote.estimatedConsumption !==
                        undefined &&
                      quote.estimatedConsumption !==
                        null &&
                      quote.estimatedConsumption !== ""
                        ? `${quote.estimatedConsumption} kWh`
                        : "Non renseignée"}
                    </p>

                    {/* BUDGET */}

                    <p>
                      💰{" "}
                      <strong>
                        Budget :
                      </strong>{" "}

                      {quote.budget !==
                        undefined &&
                      quote.budget !==
                        null &&
                      quote.budget !== ""
                        ? `${quote.budget} DT`
                        : "Non renseigné"}
                    </p>

                    {/* MESSAGE */}

                    <p>
                      💬{" "}
                      <strong>
                        Message :
                      </strong>{" "}

                      {quote.message ||
                        "Aucun message"}
                    </p>

                    {/* DATE */}

                    <p>
                      📅{" "}
                      <strong>
                        Date :
                      </strong>{" "}

                      {quote.createdAt
                        ? new Date(
                            quote.createdAt
                          ).toLocaleString(
                            "fr-FR"
                          )
                        : "Date inconnue"}
                    </p>

                    {/* STATUT */}

                    <div
                      className={`quote-status ${
                        quote.status
                          ? quote.status.toLowerCase()
                          : "pending"
                      }`}
                    >
                      {getQuoteStatusLabel(
                        quote.status
                      )}
                    </div>

                    {/* ACTIONS */}

                    <div className="quote-actions">

                      {/* PENDING */}

                      {(!quote.status ||
                        quote.status ===
                          "Pending") && (
                        <>

                          <button
                            type="button"
                            className="review-btn"
                            onClick={() =>
                              updateQuoteStatus(
                                quote._id,
                                "Reviewed"
                              )
                            }
                          >
                            👁️ Consultée
                          </button>

                          <button
                            type="button"
                            className="accept-btn"
                            onClick={() =>
                              updateQuoteStatus(
                                quote._id,
                                "Approved"
                              )
                            }
                          >
                            ✅ Accepter
                          </button>

                          <button
                            type="button"
                            className="reject-btn"
                            onClick={() =>
                              updateQuoteStatus(
                                quote._id,
                                "Rejected"
                              )
                            }
                          >
                            ❌ Refuser
                          </button>

                        </>
                      )}

                      {/* REVIEWED */}

                      {quote.status ===
                        "Reviewed" && (
                        <>

                          <button
                            type="button"
                            className="accept-btn"
                            onClick={() =>
                              updateQuoteStatus(
                                quote._id,
                                "Approved"
                              )
                            }
                          >
                            ✅ Accepter
                          </button>

                          <button
                            type="button"
                            className="reject-btn"
                            onClick={() =>
                              updateQuoteStatus(
                                quote._id,
                                "Rejected"
                              )
                            }
                          >
                            ❌ Refuser
                          </button>

                        </>
                      )}

                      {/* APPROVED */}

                      {quote.status ===
                        "Approved" && (
                        <div className="approved-message">

                          🟢 Devis accepté

                          <p>
                            💳 Le client peut maintenant
                            effectuer son paiement.
                          </p>

                        </div>
                      )}

                      {/* REJECTED */}

                      {quote.status ===
                        "Rejected" && (
                        <div className="rejected-message">
                          🔴 Devis refusé
                        </div>
                      )}

                    </div>

                  </div>

                ))}

              </div>

            )}

        </div>

      </div>

    </div>
  );
}