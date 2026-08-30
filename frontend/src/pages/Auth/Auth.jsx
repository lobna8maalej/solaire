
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


        setMode("login");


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

    </div>

  );

}

