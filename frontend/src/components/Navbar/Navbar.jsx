import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">

      {/* LOGO */}
      <h2>
        ☀️ Solar Energy
      </h2>

      {/* NAVIGATION */}
      <div className="nav-links">

        <Link to="/">
          🏠 Accueil
        </Link>

        <Link to="/products">
          ☀️ Produits
        </Link>

        <Link to="/quote">
          📄 Devis
        </Link>

        <Link to="/my-quotes">
          📋 Mes devis
        </Link>

        <Link to="/contact">
          📩 Contact
        </Link>

        <Link to="/appointments">
          📅 Rendez-vous
        </Link>

      </div>

    </nav>
  );
}
