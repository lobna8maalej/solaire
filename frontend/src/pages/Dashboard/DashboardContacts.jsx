import { useEffect, useState } from "react";
import axios from "axios";
import "./DashboardContacts.css";

export default function DashboardContacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      setLoading(true);

      // ==========================================
      // TOKEN
      // ==========================================

      const token = localStorage.getItem("token");

      console.log("🔐 TOKEN DU LOGIN :", token);

      if (!token) {
        console.error("❌ Aucun token trouvé");

        setContacts([]);
        setLoading(false);

        return;
      }

      // ==========================================
      // API CONTACTS
      // ==========================================

      const res = await axios.get(
        "http://localhost:3000/api/contacts",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log(
        "📩 RÉPONSE COMPLÈTE CONTACTS :",
        res.data
      );

      // ==========================================
      // RÉCUPÉRER LE TABLEAU
      // ==========================================

      let contactsData = [];

      // Cas :
      // [ {...}, {...} ]

      if (Array.isArray(res.data)) {
        contactsData = res.data;
      }

      // Cas :
      // { data: [...] }

      else if (
        Array.isArray(res.data.data)
      ) {
        contactsData = res.data.data;
      }

      // Cas :
      // { contacts: [...] }

      else if (
        Array.isArray(res.data.contacts)
      ) {
        contactsData = res.data.contacts;
      }

      // Cas :
      // { data: { contacts: [...] } }

      else if (
        res.data.data &&
        Array.isArray(
          res.data.data.contacts
        )
      ) {
        contactsData =
          res.data.data.contacts;
      }

      console.log(
        "📩 CONTACTS RÉCUPÉRÉS :",
        contactsData
      );

      console.log(
        "📊 NOMBRE RÉEL DE CONTACTS :",
        contactsData.length
      );

      // ==========================================
      // METTRE À JOUR LE STATE
      // ==========================================

      setContacts(contactsData);

    } catch (error) {
      console.error(
        "❌ ERREUR CONTACTS :",
        error.response?.data ||
          error.message
      );

      setContacts([]);

      // ==========================================
      // ERREUR AUTHENTIFICATION
      // ==========================================

      if (
        error.response?.status === 401
      ) {
        alert(
          "Session expirée. Veuillez vous reconnecter."
        );

        localStorage.removeItem(
          "token"
        );

        window.location.href =
          "/auth";
      }

    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // AFFICHAGE
  // ==========================================

  return (
    <div className="dashboard-contacts">

      <h2>
        📩 Messages de contact
      </h2>

      {/* COMPTEUR */}

      {!loading && (
        <div className="contacts-counter">
          <strong>
            {contacts.length}
          </strong>{" "}
          message
          {contacts.length > 1
            ? "s"
            : ""}
        </div>
      )}

      {/* CHARGEMENT */}

      {loading ? (
        <p>
          ⏳ Chargement des messages...
        </p>

      ) : contacts.length === 0 ? (

        <p>
          Aucun message reçu.
        </p>

      ) : (

        <div className="contacts-list">

          {contacts.map(
            (contact) => (

              <div
                className="contact-card"
                key={contact._id}
              >

                {/* NOM */}

                <h3>
                  👤{" "}
                  {contact.fullName ||
                    contact.name ||
                    "Client"}
                </h3>

                {/* EMAIL */}

                <p>
                  <strong>
                    📧 Email :
                  </strong>{" "}
                  {contact.email ||
                    "Non renseigné"}
                </p>

                {/* TÉLÉPHONE */}

                <p>
                  <strong>
                    📱 Téléphone :
                  </strong>{" "}
                  {contact.phone ||
                    "Non renseigné"}
                </p>

                {/* SUJET */}

                <p>
                  <strong>
                    📌 Sujet :
                  </strong>{" "}
                  {contact.subject ||
                    "Non renseigné"}
                </p>

                {/* MESSAGE */}

                <p>
                  <strong>
                    💬 Message :
                  </strong>
                </p>

                <p className="contact-message">
                  {contact.message ||
                    "Aucun message"}
                </p>

                {/* STATUT */}

                <p>
                  <strong>
                    📊 Statut :
                  </strong>{" "}
                  {contact.status ||
                    "Non défini"}
                </p>

                {/* DATE */}

                <p>
                  <strong>
                    📅 Date :
                  </strong>{" "}

                  {contact.createdAt
                    ? new Date(
                        contact.createdAt
                      ).toLocaleString(
                        "fr-FR"
                      )
                    : "Non disponible"}
                </p>

              </div>

            )
          )}

        </div>

      )}

    </div>
  );
}