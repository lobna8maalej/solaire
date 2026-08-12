
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");

    alert("Déconnexion réussie !");

    navigate("/login");
  };

  return (
    <nav className="navbar">

      <h2>
        ☀️ Solar Energy
      </h2>

      <div className="nav-links">

        <Link to="/">
          Accueil
        </Link>

        <Link to="/products">
          Produits
        </Link>

        <Link to="/quote">
          Devis
        </Link>

        <button
          type="button"
          className="logout-btn"
          onClick={handleLogout}
        >
          Déconnexion
        </button>

      </div>

    </nav>
  );
}

