import { Link } from "react-router-dom";
import "./AdminNavbar.css";

export default function AdminNavbar() {
  return (
    <nav className="admin-navbar">

      <div className="admin-logo">
        ☀️ Solar Energy
      </div>

      <div className="admin-links">

        <Link to="/dashboard">
          📊 Dashboard
        </Link>

        <Link to="/dashboard-contacts">
          📩 Contacts
        </Link>

        <Link to="/dashboard-appointments">
          📅 Rendez-vous
        </Link>

        <Link to="/dashboard-payments">
          💳 Paiements
        </Link>

      </div>

    </nav>
  );
}