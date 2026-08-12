
import { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";
export default function Dashboard() {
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

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      // Récupérer le token obtenu lors du login
      const token = localStorage.getItem("token");

      if (!token) {
        console.log("Token manquant");
        return;
      }

      // Appel de l'API Dashboard
      const response = await axios.get(
        "http://localhost:3000/api/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Données Dashboard :", response.data);

      // Le backend retourne les statistiques dans "data"
      setStats(response.data.data);

    } catch (error) {
      console.error(
        "Erreur récupération dashboard :",
        error.response?.data || error.message
      );

      // Si le token est invalide ou expiré
      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        window.location.href = "/";
      }
    }
  };

  return (
    <div className="dashboard">

      <h1>📊 Dashboard</h1>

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

    </div>
  );
}

