import { useState } from "react";
import axios from "axios";
import "./Contact.css";

export default function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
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
  // ENVOYER LE MESSAGE
  // ==========================================

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (
      !form.name ||
      !form.email ||
      !form.phone ||
      !form.subject ||
      !form.message
    ) {

      alert("⚠️ Veuillez remplir tous les champs.");

      return;
    }

    try {

      setLoading(true);

      const response = await axios.post(
        "http://localhost:3000/api/contacts",
        {
          name: form.name,
          email: form.email,
          phone: form.phone,
          subject: form.subject,
          message: form.message,
        }
      );

      console.log(
        "✅ CONTACT ENREGISTRÉ :",
        response.data
      );

      alert(
        "✅ Votre message a été envoyé avec succès !"
      );

      // Vider le formulaire

      setForm({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });

    } catch (error) {

      console.error(
        "❌ ERREUR CONTACT :",
        error.response?.data || error.message
      );

      alert(
        "❌ Impossible d'envoyer votre message."
      );

    } finally {

      setLoading(false);

    }

  };

  // ==========================================
  // AFFICHAGE
  // ==========================================

  return (

    <div className="contact-page">

      <div className="contact-container">

        <h1>
          📩 Contactez-nous
        </h1>

        <p className="contact-subtitle">
          Une question concernant nos solutions solaires ?
          Envoyez-nous un message.
        </p>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          {/* NOM */}

          <div className="form-group">

            <label>
              👤 Nom complet
            </label>

            <input
              type="text"
              name="name"
              placeholder="Ex : Lobna Maalej"
              value={form.name}
              onChange={handleChange}
              required
            />

          </div>

          {/* EMAIL */}

          <div className="form-group">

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

          </div>

          {/* TELEPHONE */}

          <div className="form-group">

            <label>
              📞 Téléphone
            </label>

            <input
              type="tel"
              name="phone"
              placeholder="Ex : 58229886"
              value={form.phone}
              onChange={handleChange}
              required
            />

          </div>

          {/* SUJET */}

          <div className="form-group">

            <label>
              📌 Sujet
            </label>

            <select
              name="subject"
              value={form.subject}
              onChange={handleChange}
              required
            >

              <option value="">
                -- Choisir un sujet --
              </option>

              <option value="Demande de devis">
                Demande de devis
              </option>

              <option value="Demande d'information">
                Demande d'information
              </option>

              <option value="Support technique">
                Support technique
              </option>

              <option value="Réclamation">
                Réclamation
              </option>

              <option value="Proposition de partenariat">
                Proposition de partenariat
              </option>

              <option value="Autre">
                Autre
              </option>

            </select>

          </div>

          {/* MESSAGE */}

          <div className="form-group">

            <label>
              💬 Votre message
            </label>

            <textarea
              name="message"
              placeholder="Écrivez votre message..."
              value={form.message}
              onChange={handleChange}
              rows="6"
              required
            />

          </div>

          {/* BOUTON */}

          <button
            type="submit"
            disabled={loading}
          >

            {loading
              ? "⏳ Envoi..."
              : "📩 Envoyer le message"}

          </button>

        </form>

      </div>

    </div>

  );

}