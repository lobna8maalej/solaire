import { useEffect, useState } from "react";
import axios from "axios";
import "./Appointment.css";

export default function Appointment() {

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    fetchAppointments();
  }, []);


  const fetchAppointments = async () => {

    try {

      const token = localStorage.getItem("token");

      if (!token) {
        console.log("❌ Token manquant");
        setLoading(false);
        return;
      }


      const response = await axios.get(
        "http://localhost:3000/api/appointments",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );


      console.log("📅 API APPOINTMENTS :", response.data);


      // =========================
      // CAS 1 : tableau direct
      // =========================

      if (Array.isArray(response.data)) {

        setAppointments(response.data);

      }


      // =========================
      // CAS 2 : { appointments: [] }
      // =========================

      else if (Array.isArray(response.data.appointments)) {

        setAppointments(response.data.appointments);

      }


      // =========================
      // CAS 3 : { data: [] }
      // =========================

      else if (Array.isArray(response.data.data)) {

        setAppointments(response.data.data);

      }


      // =========================
      // AUTRE CAS
      // =========================

      else {

        console.log("⚠️ Format API inconnu :", response.data);

        setAppointments([]);

      }


    } catch (error) {

      console.error(
        "❌ Erreur récupération rendez-vous :",
        error.response?.data || error.message
      );


      // Token expiré / invalide

      if (error.response?.status === 401) {

        localStorage.removeItem("token");

        window.location.href = "/auth";

      }

    } finally {

      setLoading(false);

    }

  };


  return (

    <div className="appointment-page">

      <h1>
        📅 Liste des rendez-vous
      </h1>


      {loading ? (

        <p>
          Chargement des rendez-vous...
        </p>

      ) : appointments.length === 0 ? (

        <p>
          Aucun rendez-vous trouvé
        </p>

      ) : (

        <div className="appointments-list">

          {appointments.map((item) => (

            <div
              className="appointment-card"
              key={item._id}
            >

              <h2>
                {item.customerName}
              </h2>


              <p>
                📧 {item.email}
              </p>


              <p>
                📞 {item.phone}
              </p>


              <p>
                📅{" "}

                {item.appointmentDate
                  ? new Date(
                      item.appointmentDate
                    ).toLocaleDateString()
                  : "Date non disponible"
                }

              </p>


              <p>
                📍 {item.address}
              </p>


              <p>
                💬 {item.message}
              </p>


              <p className="appointment-status">

                <strong>
                  Statut :
                </strong>{" "}

                {item.status || "Pending"}

              </p>

            </div>

          ))}

        </div>

      )}

    </div>

  );

}