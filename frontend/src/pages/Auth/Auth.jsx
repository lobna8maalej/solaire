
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

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let res;

      // ==========================
      // LOGIN
      // ==========================
      if (mode === "login") {
        res = await axios.post(
          "http://localhost:3000/api/users/login",
          {
            email: form.email,
            password: form.password,
          }
        );

        console.log("RÉPONSE LOGIN :", res.data);

        // ==========================
        // RÉCUPÉRER LE TOKEN
        // ==========================
        if (!res.data.token) {
          console.error("❌ Aucun token reçu du serveur");

          alert("Connexion impossible : aucun token reçu.");

          return;
        }

        // ==========================
        // ENREGISTRER LE TOKEN
        // ==========================
        localStorage.setItem(
          "token",
          res.data.token
        );

        console.log(
          "✅ TOKEN ENREGISTRÉ :",
          localStorage.getItem("token")
        );

        // ==========================
        // CONNEXION RÉUSSIE
        // ==========================
        alert("Connexion réussie !");

        // ==========================
        // REDIRECTION DASHBOARD
        // ==========================
        navigate("/dashboard");
      }

      // ==========================
      // REGISTER
      // ==========================
      else {
        res = await axios.post(
          "http://localhost:3000/api/users/register",
          {
            name: form.name,
            email: form.email,
            password: form.password,
            role: "customer",
          }
        );

        console.log("RÉPONSE REGISTER :", res.data);

        // ==========================
        // INSCRIPTION RÉUSSIE
        // ==========================
        alert(
          "Inscription réussie ! Connectez-vous maintenant."
        );

        // ==========================
        // RETOUR AU LOGIN
        // ==========================
        setMode("login");

        // Vider le formulaire
        setForm({
          name: "",
          email: form.email,
          password: "",
        });
      }

    } catch (error) {
      console.error(
        "❌ ERREUR AUTH :",
        error.response?.data || error.message
      );

      alert(
        mode === "login"
          ? "Email ou mot de passe incorrect"
          : "Erreur lors de l'inscription"
      );
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-box">

        <h2>
          {mode === "login"
            ? "Connexion"
            : "Inscription"}
        </h2>

        <form onSubmit={handleSubmit}>

          {mode === "register" && (
            <input
              type="text"
              name="name"
              placeholder="Nom"
              value={form.name}
              onChange={handleChange}
              required
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Mot de passe"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button type="submit">
            {mode === "login"
              ? "Se connecter"
              : "S'inscrire"}
          </button>

        </form>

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
            : "J'ai déjà un compte"}
        </button>

      </div>

    </div>
  );
}


