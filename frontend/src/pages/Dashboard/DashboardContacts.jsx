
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
      // ============================
      // Récupérer le token du login
      // ============================
      const token = localStorage.getItem("token");

      console.log("TOKEN DU LOGIN :", token);

      if (!token) {
        alert("Vous devez vous connecter.");
        setLoading(false);
        return;
      }

      // ============================
      // GET /api/contacts
      // avec le token JWT
      // ============================
      const res = await axios.get(
        "http://localhost:3000/api/contacts",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("REPONSE CONTACTS :", res.data);

      // ============================
      // Backend :
      //
      // {
      //   success: true,
      //   count: 6,
      //   data: [...]
      // }
      // ============================
      setContacts(res.data.data || []);

    } catch (error) {
      console.error(
        "Erreur contacts :",
        error.response?.data || error.message
      );

      // ============================
      // Token invalide ou expiré
      // ============================
      if (error.response?.status === 401) {
        alert("Session expirée. Veuillez vous reconnecter.");

        localStorage.removeItem("token");

        // Ton Login est à /
        window.location.href = "/";
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-contacts">

      <h2>📩 Messages de contact</h2>

      {loading ? (
        <p>Chargement...</p>
      ) : contacts.length === 0 ? (
        <p>Aucun message reçu.</p>
      ) : (
        <div className="contacts-list">

          {contacts.map((contact) => (
            <div
              className="contact-card"
              key={contact._id}
            >

              <h3>
                👤 {contact.fullName || contact.name || "Client"}
              </h3>

              <p>
                <strong>📧 Email :</strong>{" "}
                {contact.email || "Non renseigné"}
              </p>

              <p>
                <strong>📱 Téléphone :</strong>{" "}
                {contact.phone || "Non renseigné"}
              </p>

              <p>
                <strong>📌 Sujet :</strong>{" "}
                {contact.subject || "Non renseigné"}
              </p>

              <p>
                <strong>💬 Message :</strong>
              </p>

              <p className="contact-message">
                {contact.message || "Aucun message"}
              </p>

              <p>
                <strong>📊 Statut :</strong>{" "}
                {contact.status || "Non défini"}
              </p>

              <p>
                <strong>📅 Date :</strong>{" "}
                {contact.createdAt
                  ? new Date(contact.createdAt).toLocaleDateString("fr-FR")
                  : "Non disponible"}
              </p>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}





