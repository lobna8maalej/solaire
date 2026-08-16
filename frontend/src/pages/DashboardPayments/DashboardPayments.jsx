import { useEffect, useState } from "react";
import axios from "axios";
import "./DashboardPayments.css";

export default function DashboardPayments() {

  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);


  // ==========================================
  // RÉCUPÉRER LES PAIEMENTS
  // ==========================================

  useEffect(() => {

    fetchPayments();

  }, []);


  const fetchPayments = async () => {

    try {

      setLoading(true);

      const response = await axios.get(
        "http://localhost:3000/api/payments"
      );

      console.log(
        "💳 Paiements reçus :",
        response.data
      );

      if (Array.isArray(response.data)) {

        setPayments(response.data);

      } else if (
        Array.isArray(response.data.data)
      ) {

        setPayments(response.data.data);

      } else {

        setPayments([]);

      }

    } catch (error) {

      console.error(
        "❌ Erreur paiements :",
        error.response?.data ||
        error.message
      );

      setPayments([]);

    } finally {

      setLoading(false);

    }

  };


  // ==========================================
  // MODIFIER LE STATUT
  // ==========================================

  const updateStatus = async (
    paymentId,
    newStatus
  ) => {

    try {

      const response = await axios.put(

        `http://localhost:3000/api/payments/${paymentId}`,

        {
          status: newStatus,
        }

      );

      console.log(
        "✅ Paiement modifié :",
        response.data
      );

      alert(
        `✅ Paiement ${newStatus}`
      );

      fetchPayments();

    } catch (error) {

      console.error(
        "❌ Erreur modification :",
        error.response?.data ||
        error.message
      );

      alert(
        "❌ Impossible de modifier le paiement."
      );

    }

  };


  // ==========================================
  // SUPPRIMER
  // ==========================================

  const deletePayment = async (
    paymentId
  ) => {

    const confirmation =
      window.confirm(
        "Voulez-vous vraiment supprimer ce paiement ?"
      );

    if (!confirmation) {
      return;
    }

    try {

      await axios.delete(
        `http://localhost:3000/api/payments/${paymentId}`
      );

      alert(
        "✅ Paiement supprimé avec succès."
      );

      fetchPayments();

    } catch (error) {

      console.error(
        "❌ Erreur suppression :",
        error.response?.data ||
        error.message
      );

      alert(
        "❌ Impossible de supprimer le paiement."
      );

    }

  };


  // ==========================================
  // AFFICHAGE
  // ==========================================

  return (

    <div className="dashboard-payments">

      <h1>
        💳 Paiements reçus
      </h1>


      {/* COMPTEUR */}

      {!loading && (

        <div className="payments-counter">

          <strong>
            {payments.length}
          </strong>

          {" "}

          paiement
          {payments.length > 1 ? "s" : ""}

        </div>

      )}


      {/* CHARGEMENT */}

      {loading ? (

        <p>
          ⏳ Chargement des paiements...
        </p>

      ) : payments.length === 0 ? (

        <p>
          Aucun paiement reçu.
        </p>

      ) : (

        <div className="payments-list">

          {payments.map(
            (payment) => (

              <div
                className="payment-card"
                key={payment._id}
              >

                {/* CLIENT */}

                <h2>

                  👤{" "}

                  {payment.customerName ||
                    "Client"}

                </h2>


                {/* EMAIL */}

                <p>

                  <strong>
                    📧 Email :
                  </strong>

                  {" "}

                  {payment.email ||
                    "Non renseigné"}

                </p>


                {/* MONTANT */}

                <p>

                  <strong>
                    💰 Montant :
                  </strong>

                  {" "}

                  {payment.amount}

                  {" "}

                  {payment.currency ||
                    "TND"}

                </p>


                {/* MÉTHODE */}

                <p>

                  <strong>
                    💳 Méthode :
                  </strong>

                  {" "}

                  {payment.paymentMethod}

                </p>


                {/* TRANSACTION */}

                <p>

                  <strong>
                    🔢 Transaction :
                  </strong>

                  {" "}

                  {payment.transactionId ||
                    "Non renseignée"}

                </p>


                {/* DESCRIPTION */}

                <p>

                  <strong>
                    📝 Description :
                  </strong>

                </p>

                <p className="payment-description">

                  {payment.description ||
                    "Aucune description"}

                </p>


                {/* STATUT */}

                <p>

                  <strong>
                    📊 Statut :
                  </strong>

                  {" "}

                  {payment.status === "Paid" && (
                    <span className="status-paid">
                      🟢 Payé
                    </span>
                  )}

                  {payment.status === "Pending" && (
                    <span className="status-pending">
                      🟠 En attente
                    </span>
                  )}

                  {payment.status === "Failed" && (
                    <span className="status-failed">
                      🔴 Échec
                    </span>
                  )}

                  {payment.status === "Refunded" && (
                    <span className="status-refunded">
                      🔵 Remboursé
                    </span>
                  )}

                </p>


                {/* DATE */}

                <p>

                  <strong>
                    📅 Date :
                  </strong>

                  {" "}

                  {payment.createdAt
                    ? new Date(
                        payment.createdAt
                      ).toLocaleString(
                        "fr-FR"
                      )
                    : "Non disponible"}

                </p>


                {/* ACTIONS */}

                <div className="payment-actions">


                  {payment.status !== "Paid" && (

                    <button
                      className="accept-btn"
                      onClick={() =>
                        updateStatus(
                          payment._id,
                          "Paid"
                        )
                      }
                    >

                      ✅ Confirmer paiement

                    </button>

                  )}


                  {payment.status !== "Failed" && (

                    <button
                      className="refuse-btn"
                      onClick={() =>
                        updateStatus(
                          payment._id,
                          "Failed"
                        )
                      }
                    >

                      ❌ Refuser

                    </button>

                  )}


                  <button
                    className="delete-btn"
                    onClick={() =>
                      deletePayment(
                        payment._id
                      )
                    }
                  >

                    🗑️ Supprimer

                  </button>


                </div>

              </div>

            )
          )}

        </div>

      )}

    </div>

  );

}