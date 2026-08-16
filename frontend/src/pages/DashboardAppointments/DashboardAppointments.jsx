
import { useEffect, useState } from "react";
import axios from "axios";
import "./DashboardAppointments.css";

export default function DashboardAppointments() {

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  // ==========================================
  // RÉCUPÉRER LES RENDEZ-VOUS
  // ==========================================

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {

    try {

      setLoading(true);

      // ==========================================
      // RÉCUPÉRER LE TOKEN ADMIN
      // ==========================================

      const token = localStorage.getItem("token");

      if (!token) {

        console.error(
          "❌ Aucun token trouvé"
        );

        return;
      }

      // ==========================================
      // GET RENDEZ-VOUS
      // ==========================================

      const response = await axios.get(
        "http://localhost:3000/api/appointments",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log(
        "📅 API RENDEZ-VOUS :",
        response.data
      );

      // ==========================================
      // RÉCUPÉRER LES DONNÉES
      // ==========================================

      let appointmentsData = [];

      if (Array.isArray(response.data)) {

        appointmentsData = response.data;

      } else if (
        Array.isArray(response.data.data)
      ) {

        appointmentsData = response.data.data;

      } else if (
        Array.isArray(response.data.appointments)
      ) {

        appointmentsData =
          response.data.appointments;

      } else if (
        response.data.data &&
        Array.isArray(
          response.data.data.appointments
        )
      ) {

        appointmentsData =
          response.data.data.appointments;

      }

      console.log(
        "📅 RENDEZ-VOUS RÉCUPÉRÉS :",
        appointmentsData
      );

      console.log(
        "📊 NOMBRE DE RENDEZ-VOUS :",
        appointmentsData.length
      );

      setAppointments(
        appointmentsData
      );

    } catch (error) {

      console.error(
        "❌ ERREUR RÉCUPÉRATION RENDEZ-VOUS :",
        error.response?.data ||
        error.message
      );

      setAppointments([]);

    } finally {

      setLoading(false);

    }

  };

  // ==========================================
  // AFFICHAGE DU STATUT
  // ==========================================

  const getAppointmentStatusLabel = (
    status
  ) => {

    switch (status) {

      case "Pending":
        return "🟠 En attente";

      case "Confirmed":
        return "🟢 Confirmé";

      case "Rejected":
        return "🔴 Refusé";

      case "Cancelled":
        return "⚫ Annulé";

      default:
        return "🟠 En attente";

    }

  };

  // ==========================================
  // AFFICHAGE
  // ==========================================

  return (

    <div className="dashboard-appointments">

      {/* ======================================
          TITRE
      ====================================== */}

      <h1>
        📅 Rendez-vous
      </h1>


      {/* ======================================
          CHARGEMENT
      ====================================== */}

      {loading ? (

        <p>
          ⏳ Chargement des rendez-vous...
        </p>

      ) : appointments.length === 0 ? (

        <p>
          Aucun rendez-vous pour le moment.
        </p>

      ) : (

        <div className="appointments-list">

          {appointments.map(
            (appointment) => (

              <div
                className="appointment-card"
                key={appointment._id}
              >

                {/* =========================
                    NOM
                ========================= */}

                <h3>
                  👤{" "}
                  {appointment.customerName ||
                    appointment.name ||
                    "Client inconnu"}
                </h3>


                {/* =========================
                    EMAIL
                ========================= */}

                <p>
                  📧{" "}
                  <strong>
                    Email :
                  </strong>{" "}

                  {appointment.email ||
                    "Non renseigné"}
                </p>


                {/* =========================
                    TÉLÉPHONE
                ========================= */}

                <p>
                  📞{" "}
                  <strong>
                    Téléphone :
                  </strong>{" "}

                  {appointment.phone ||
                    "Non renseigné"}
                </p>


                {/* =========================
                    DATE
                ========================= */}

                <p>
                  📅{" "}
                  <strong>
                    Date souhaitée :
                  </strong>{" "}

                  {appointment.appointmentDate
                    ? new Date(
                        appointment.appointmentDate
                      ).toLocaleDateString(
                        "fr-FR"
                      )
                    : "Date inconnue"}
                </p>


                {/* =========================
                    ADRESSE
                ========================= */}

                <p>
                  📍{" "}
                  <strong>
                    Adresse :
                  </strong>{" "}

                  {appointment.address ||
                    "Non renseignée"}
                </p>


                {/* =========================
                    MESSAGE
                ========================= */}

                <p>
                  💬{" "}
                  <strong>
                    Message :
                  </strong>{" "}

                  {appointment.message ||
                    "Aucun message"}
                </p>


                {/* =========================
                    STATUT
                ========================= */}

                <span
                  className={`appointment-status ${
                    appointment.status
                      ? appointment.status.toLowerCase()
                      : "pending"
                  }`}
                >

                  {getAppointmentStatusLabel(
                    appointment.status
                  )}

                </span>

              </div>

            )
          )}

        </div>

      )}

    </div>

  );

}

