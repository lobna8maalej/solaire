import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

export default function Auth() {
  const [mode, setMode] = useState("login");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  // ==================================================
  // CHANGEMENT DES CHAMPS
  // ==================================================

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ==================================================
  // CONNEXION / INSCRIPTION
  // ==================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // ==================================================
      // CONNEXION
      // ==================================================

      if (mode === "login") {
        const response = await axios.post(
          "http://localhost:3000/api/users/login",
          {
            email: form.email,
            password: form.password,
          }
        );

        // Vérifier que le token existe
        if (response.data.token) {
          localStorage.setItem(
            "token",
            response.data.token
          );
        }

        console.log(
          "🔐 TOKEN ENREGISTRÉ :",
          response.data.token
        );

        alert("✅ Connexion réussie !");

        // ==============================================
        // REDIRECTION VERS PRODUITS
        // ==============================================

        navigate("/products");
      }

      // ==================================================
      // INSCRIPTION
      // ==================================================

      else {
        await axios.post(
          "http://localhost:3000/api/users/register",
          {
            name: form.name,
            email: form.email,
            password: form.password,
          }
        );

        alert("✅ Compte créé avec succès !");

        // Retour au mode connexion
        setMode("login");

        // Garder l'email
        setForm({
          name: "",
          email: form.email,
          password: "",
        });
      }

    } catch (error) {
      console.error(
        "❌ ERREUR :",
        error.response?.data ||
          error.message
      );

      alert(
        error.response?.data?.message ||
          "❌ Une erreur est survenue."
      );
    }
  };

  // ==================================================
  // AFFICHAGE
  // ==================================================

  return (
    <div className="auth-page">

      {/* ==================================================
          CONNEXION / INSCRIPTION
      ================================================== */}

      <section className="auth-section">

        <div className="auth-card">

          <h2>
            {mode === "login"
              ? "🔐 Connexion"
              : "📝 Créer un compte"}
          </h2>

          <p>
            {mode === "login"
              ? "Connectez-vous à votre espace client."
              : "Créez votre compte Solar Energy."}
          </p>

          <form onSubmit={handleSubmit}>

            {/* NOM */}

            {mode === "register" && (
              <div className="form-group">

                <label>
                  👤 Nom
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Votre nom"
                  value={form.name}
                  onChange={handleChange}
                  required
                />

              </div>
            )}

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

            {/* MOT DE PASSE */}

            <div className="form-group">

              <label>
                🔑 Mot de passe
              </label>

              <input
                type="password"
                name="password"
                placeholder="Votre mot de passe"
                value={form.password}
                onChange={handleChange}
                required
              />

            </div>

            {/* BOUTON */}

            <button
              type="submit"
              className="auth-button"
            >
              {mode === "login"
                ? "🔐 Se connecter"
                : "📝 Créer un compte"}
            </button>

          </form>

          {/* CHANGER LOGIN / INSCRIPTION */}

          <p className="switch-auth">

            {mode === "login"
              ? "Vous n'avez pas encore de compte ?"
              : "Vous avez déjà un compte ?"}

            <button
              type="button"
              onClick={() =>
                setMode(
                  mode === "login"
                    ? "register"
                    : "login"
                )
              }
            >
              {mode === "login"
                ? "Créer un compte"
                : "Se connecter"}
            </button>

          </p>

        </div>

      </section>

      {/* ==================================================
          AVIS CLIENTS
      ================================================== */}

      <section className="reviews-section">

        <h2>
          ⭐ Avis de nos clients
        </h2>

        <p>
          Découvrez l'expérience de nos clients
          avec Solar Energy.
        </p>

        <div className="reviews-container">

          {/* AVIS 1 */}

          <div className="review-card">

            <div className="review-icon">
              👤
            </div>

            <h3>
              Green Energy SARL
            </h3>

            <div className="stars">
              ⭐⭐⭐⭐⭐
            </div>

            <p>
              Service professionnel, équipe
              compétente et installation réalisée
              dans les délais.
            </p>

            <strong>
              Installation solaire résidentielle 5kW
            </strong>

          </div>

          {/* AVIS 2 */}

          <div className="review-card">

            <div className="review-icon">
              👤
            </div>

            <h3>
              Sami Trabelsi
            </h3>

            <div className="stars">
              ⭐⭐⭐⭐⭐
            </div>

            <p>
              Onduleur très fiable et silencieux.
              La production solaire est stable.
            </p>

            <strong>
              SMA Sunny Boy 5.0
            </strong>

          </div>

          {/* AVIS 3 */}

          <div className="review-card">

            <div className="review-icon">
              👤
            </div>

            <h3>
              Ahmed Ben Ali
            </h3>

            <div className="stars">
              ⭐⭐⭐⭐⭐
            </div>

            <p>
              Très bon panneau solaire avec un
              excellent rendement. Installation
              rapide et efficace.
            </p>

            <strong>
              Jinko Solar Tiger Neo 550W
            </strong>

          </div>

        </div>

      </section>

      {/* ==================================================
          FOOTER
      ================================================== */}

      <footer className="footer">

        <h3>
          ☀️ Solar Energy
        </h3>

        <p>
          Solutions solaires modernes en Tunisie
        </p>

        <p>
          © 2026 Solar Energy
        </p>

      </footer>

    </div>
  );
}