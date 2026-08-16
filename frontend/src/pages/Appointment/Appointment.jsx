import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Appointment.css";

export default function Appointment() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    customerName: "",
    email: "",
    phone: "",
    appointmentDate: "",
    address: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  // ==========================================
  // MODIFIER LE FORMULAIRE
  // ==========================================

  const handleChange = (e) => {

    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

  };

  // ==========================================
  // ENVOYER LE RENDEZ-VOUS
  // ==========================================

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      const response = await axios.post(
        "http://localhost:3000/api/appointments",
        {
          customerName: form.customerName,
          email: form.email,
          phone: form.phone,
          appointmentDate: form.appointmentDate,
          address: form.address,
          message: form.message,
        }
      );

      console.log(
        "✅ Rendez-vous enregistré :",
        response.data
      );

      alert(
        "✅ Votre demande de rendez-vous a été envoyée avec succès !"
      );

      // Vider le formulaire

      setForm({
        customerName: "",
        email: "",
        phone: "",
        appointmentDate: "",
        address: "",
        message: "",
      });

      // Retour vers accueil ou devis

      navigate("/quote");

    } catch (error) {

      console.error(
        "❌ Erreur rendez-vous :",
        error.response?.data ||
        error.message
      );

      alert(
        "❌ Impossible d'envoyer la demande de rendez-vous."
      );

    } finally {

      setLoading(false);

    }

  };

  // ==========================================
  // AFFICHAGE
  // ==========================================

  return (

    <div className="appointment-page">

      <form
        className="appointment-form"
        onSubmit={handleSubmit}
      >

        {/* TITRE */}

        <h1>
          📅 Prendre un rendez-vous
        </h1>

        <p>
          Remplissez le formulaire pour
          programmer un rendez-vous avec
          Solar Energy.
        </p>


        {/* NOM */}

        <label>
          👤 Nom complet
        </label>

        <input
          type="text"
          name="customerName"
          placeholder="Ex : Lobna Maalej"
          value={form.customerName}
          onChange={handleChange}
          required
        />


        {/* EMAIL */}

        <label>
          📧 Email
        </label>

        <input
          type="email"
          name="email"
          placeholder="Ex : lobna@gmail.com"
          value={form.email}
          onChange={handleChange}
          required
        />


        {/* TÉLÉPHONE */}

        <label>
          📞 Téléphone
        </label>

        <input
          type="text"
          name="phone"
          placeholder="Ex : 58229886"
          value={form.phone}
          onChange={handleChange}
          required
        />


        {/* DATE */}

        <label>
          📅 Date souhaitée
        </label>

        <input
          type="date"
          name="appointmentDate"
          value={form.appointmentDate}
          onChange={handleChange}
          min={
            new Date()
              .toISOString()
              .split("T")[0]
          }
          required
        />


        {/* ADRESSE */}

        <label>
          📍 Adresse
        </label>

        <input
          type="text"
          name="address"
          placeholder="Ex : Sfax, Tunisie"
          value={form.address}
          onChange={handleChange}
          required
        />


        {/* MESSAGE */}

        <label>
          💬 Message
        </label>

        <textarea
          name="message"
          placeholder="Ex : Je souhaite prendre un rendez-vous pour discuter de mon installation solaire."
          value={form.message}
          onChange={handleChange}
          rows="6"
        />


        {/* BOUTON */}

        <button
          type="submit"
          disabled={loading}
        >

          {loading
            ? "⏳ Envoi en cours..."
            : "📅 Demander un rendez-vous"}

        </button>

      </form>

    </div>

  );

}