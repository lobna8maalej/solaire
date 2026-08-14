import { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";

export default function Dashboard() {

  // =========================================
  // STATISTIQUES
  // =========================================

  const [stats, setStats] = useState({
    users: 0,
    contacts: 0,
    appointments: 0,
    quotes: 0,
    panels: 0,
    batteries: 0,
    inverters: 0,
    payments: 0,
    reviews: 0,
  });


  // =========================================
  // RENDEZ-VOUS
  // =========================================

  const [appointments, setAppointments] = useState([]);


  // =========================================
  // CONTACTS
  // =========================================

  const [contacts, setContacts] = useState([]);


  const [loadingContacts, setLoadingContacts] = useState(true);


  // =========================================
  // CHARGEMENT
  // =========================================

  useEffect(() => {

    fetchDashboard();

    fetchAppointments();

    fetchContacts();

  }, []);


  // =========================================
  // STATISTIQUES DASHBOARD
  // =========================================

  const fetchDashboard = async () => {

    try {

      const token = localStorage.getItem("token");

      if (!token) {
        console.log("❌ Token manquant");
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
        "📊 Données Dashboard :",
        response.data
      );


      setStats(response.data.data);


    } catch (error) {

      console.error(
        "❌ Erreur récupération dashboard :",
        error.response?.data || error.message
      );


      if (error.response?.status === 401) {

        localStorage.removeItem("token");

        window.location.href = "/auth";

      }

    }

  };


  // =========================================
  // RENDEZ-VOUS
  // =========================================

  const fetchAppointments = async () => {

    try {

      const token = localStorage.getItem("token");


      if (!token) {
        console.log("❌ Token manquant");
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


      console.log(
        "📅 Rendez-vous :",
        response.data
      );


      // Backend peut retourner :
      // [...]
      // { appointments: [...] }
      // { data: [...] }

      if (Array.isArray(response.data)) {

        setAppointments(response.data);

      }

      else if (
        Array.isArray(response.data.appointments)
      ) {

        setAppointments(
          response.data.appointments
        );

      }

      else if (
        Array.isArray(response.data.data)
      ) {

        setAppointments(
          response.data.data
        );

      }

      else {

        setAppointments([]);

      }


    } catch (error) {

      console.error(
        "❌ Erreur récupération rendez-vous :",
        error.response?.data || error.message
      );

    }

  };


  // =========================================
  // CONTACTS
  // =========================================

  const fetchContacts = async () => {

    try {

      const token = localStorage.getItem("token");


      console.log(
        "TOKEN DU LOGIN :",
        token
      );


      if (!token) {

        console.log(
          "❌ Token manquant"
        );

        setLoadingContacts(false);

        return;

      }


      const response = await axios.get(
        "http://localhost:3000/api/contacts",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );


      console.log(
        "📩 REPONSE CONTACTS :",
        response.data
      );


      // Ton backend retourne :
      //
      // {
      //   success: true,
      //   count: 6,
      //   data: [...]
      // }


      if (Array.isArray(response.data.data)) {

        setContacts(
          response.data.data
        );

      }

      else {

        setContacts([]);

      }


    } catch (error) {

      console.error(
        "❌ Erreur contacts :",
        error.response?.data || error.message
      );


      if (error.response?.status === 401) {

        localStorage.removeItem("token");

        window.location.href = "/auth";

      }

    } finally {

      setLoadingContacts(false);

    }

  };


  // =========================================
  // AFFICHAGE
  // =========================================

  return (

    <div className="dashboard">


      {/* =====================================
          TITRE
      ===================================== */}

      <h1>
        📊 Dashboard
      </h1>


      {/* =====================================
          STATISTIQUES
      ===================================== */}

      <div className="dashboard-stats">


        <div className="stat-card">
          <h3>👥 Utilisateurs</h3>
          <p>{stats.users}</p>
        </div>


        <div className="stat-card">
          <h3>📩 Contacts</h3>
          <p>{stats.contacts}</p>
        </div>


        <div className="stat-card">
          <h3>📅 Rendez-vous</h3>
          <p>{stats.appointments}</p>
        </div>


        <div className="stat-card">
          <h3>📋 Devis</h3>
          <p>{stats.quotes}</p>
        </div>


        <div className="stat-card">
          <h3>☀️ Panneaux</h3>
          <p>{stats.panels}</p>
        </div>


        <div className="stat-card">
          <h3>🔋 Batteries</h3>
          <p>{stats.batteries}</p>
        </div>


        <div className="stat-card">
          <h3>⚡ Onduleurs</h3>
          <p>{stats.inverters}</p>
        </div>


        <div className="stat-card">
          <h3>💳 Paiements</h3>
          <p>{stats.payments}</p>
        </div>


        <div className="stat-card">
          <h3>⭐ Avis</h3>
          <p>{stats.reviews}</p>
        </div>


      </div>



      {/* =====================================
          RENDEZ-VOUS
      ===================================== */}

      <div className="appointments-section">

        <h2>
          📅 Rendez-vous
        </h2>


        {appointments.length === 0 ? (

          <p>
            Aucun rendez-vous trouvé.
          </p>

        ) : (

          <div className="appointments-list">

            {appointments.map((item) => (

              <div
                className="appointment-card"
                key={item._id}
              >

                <h3>
                  {item.customerName}
                </h3>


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
                      ).toLocaleDateString("fr-FR")

                    : "Date non disponible"

                  }

                </p>


                <p>
                  📍 {item.address}
                </p>


                <p>
                  💬 {item.message}
                </p>


                <p>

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



      {/* =====================================
          CONTACTS
      ===================================== */}

      <div className="contacts-section">

        <h2>
          📩 Messages de contact
        </h2>


        {loadingContacts ? (

          <p>
            Chargement des contacts...
          </p>

        ) : contacts.length === 0 ? (

          <p>
            Aucun message reçu.
          </p>

        ) : (

          <div className="contacts-list">

            {contacts.map((contact) => (

              <div
                className="contact-card"
                key={contact._id}
              >


                <h3>
                  👤{" "}

                  {
                    contact.fullName ||
                    contact.name ||
                    "Client"
                  }

                </h3>


                <p>

                  <strong>
                    📧 Email :
                  </strong>{" "}

                  {contact.email ||
                    "Non renseigné"}

                </p>


                <p>

                  <strong>
                    📱 Téléphone :
                  </strong>{" "}

                  {contact.phone ||
                    "Non renseigné"}

                </p>


                <p>

                  <strong>
                    📌 Sujet :
                  </strong>{" "}

                  {contact.subject ||
                    "Non renseigné"}

                </p>


                <p>

                  <strong>
                    💬 Message :
                  </strong>

                </p>


                <p className="contact-message">

                  {contact.message ||
                    "Aucun message"}

                </p>


                <p>

                  <strong>
                    📊 Statut :
                  </strong>{" "}

                  {contact.status ||
                    "Non défini"}

                </p>


                <p>

                  <strong>
                    📅 Date :
                  </strong>{" "}

                  {contact.createdAt

                    ? new Date(
                        contact.createdAt
                      ).toLocaleDateString("fr-FR")

                    : "Non disponible"

                  }

                </p>


              </div>

            ))}

          </div>

        )}

      </div>


    </div>

  );

}

