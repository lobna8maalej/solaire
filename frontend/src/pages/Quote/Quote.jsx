
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Quote.css";

export default function Quote() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    customerName: "",
    email: "",
    phone: "",
    address: "",
    serviceType: "",
    estimatedConsumption: "",
    budget: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  // ==========================================
  // MODIFIER LES CHAMPS
  // ==========================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ==========================================
  // ENVOYER LE DEVIS
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      // ==========================================
      // VÉRIFICATION DES DONNÉES
      // ==========================================

      if (
        !form.customerName ||
        !form.email ||
        !form.phone ||
        !form.address ||
        !form.serviceType ||
        !form.estimatedConsumption
      ) {
        alert(
          "❌ Veuillez remplir tous les champs obligatoires."
        );

        return;
      }

      // ==========================================
      // DONNÉES À ENVOYER
      // ==========================================

      const quoteData = {
        customerName: form.customerName,
        email: form.email,
        phone: form.phone,
        address: form.address,
        serviceType: form.serviceType,

        estimatedConsumption: Number(
          form.estimatedConsumption
        ),

        budget:
          form.budget !== ""
            ? Number(form.budget)
            : undefined,

        message: form.message,
      };

      console.log(
        "📄 Données du devis :",
        quoteData
      );

      // ==========================================
      // ENVOYER À L'API
      // SANS TOKEN
      // ==========================================

      const response = await axios.post(
        "http://localhost:3000/api/quotes",
        quoteData
      );

      console.log(
        "✅ Devis créé :",
        response.data
      );

      // ==========================================
      // SUCCÈS
      // ==========================================

      alert(
        "✅ Votre demande de devis a été envoyée avec succès !"
      );

      // ==========================================
      // VIDER LE FORMULAIRE
      // ==========================================

      setForm({
        customerName: "",
        email: "",
        phone: "",
        address: "",
        serviceType: "",
        estimatedConsumption: "",
        budget: "",
        message: "",
      });

      // ==========================================
      // RESTER SUR LA PAGE
      // ==========================================

    } catch (error) {
      console.error(
        "❌ ERREUR CRÉATION DEVIS :",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
        "❌ Impossible d'envoyer la demande de devis."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // MES DEVIS
  // ==========================================

  const handleMyQuotes = () => {
    navigate("/my-quotes");
  };

  // ==========================================
  // CONTACT
  // ==========================================

  const handleContact = () => {
    navigate("/contact");
  };

  // ==========================================
  // RENDEZ-VOUS
  // ==========================================

  const handleAppointment = () => {
    navigate("/appointments");
  };

  // ==========================================
  // AFFICHAGE
  // ==========================================

  return (
    <div className="quote-page">

      <form
        className="quote-form"
        onSubmit={handleSubmit}
      >

        <h1>
          📄 Demander un devis
        </h1>

        <p>
          Remplissez le formulaire pour
          recevoir une estimation de votre
          installation solaire.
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

        {/* TYPE INSTALLATION */}

        <label>
          🏠 Type d'installation
        </label>

        <select
          name="serviceType"
          value={form.serviceType}
          onChange={handleChange}
          required
        >
          <option value="">
            -- Choisir une installation --
          </option>

          <option value="Residential">
            🏠 Installation résidentielle
          </option>

          <option value="Commercial">
            🏢 Installation commerciale
          </option>

          <option value="Industrial">
            🏭 Installation industrielle
          </option>

          <option value="Hybrid">
            🔋 Système hybride avec batterie
          </option>

          <option value="Maintenance">
            🔧 Maintenance
          </option>
        </select>

        {/* CONSOMMATION */}

        <label>
          ⚡ Consommation estimée (kWh)
        </label>

        <input
          type="number"
          name="estimatedConsumption"
          placeholder="Ex : 500"
          value={form.estimatedConsumption}
          onChange={handleChange}
          min="0"
          required
        />

        {/* BUDGET */}

        <label>
          💰 Budget estimé (DT)
        </label>

        <input
          type="number"
          name="budget"
          placeholder="Ex : 15000"
          value={form.budget}
          onChange={handleChange}
          min="0"
        />

        {/* MESSAGE */}

        <label>
          💬 Message
        </label>

        <textarea
          name="message"
          placeholder="Décrivez votre projet solaire..."
          value={form.message}
          onChange={handleChange}
          rows="6"
        />

        {/* ENVOYER */}

        <button
          type="submit"
          disabled={loading}
        >
          {loading
            ? "⏳ Envoi en cours..."
            : "📄 Demander un devis"}
        </button>

        {/* ACTIONS */}

        <div className="quote-actions">

          <button
            type="button"
            onClick={handleContact}
          >
            📩 Contacter Solar Energy
          </button>

          <button
            type="button"
            onClick={handleAppointment}
          >
            📅 Prendre un rendez-vous
          </button>

          <button
            type="button"
            onClick={handleMyQuotes}
          >
            📋 Voir mes devis
          </button>

        </div>

      </form>

    </div>
  );
}


