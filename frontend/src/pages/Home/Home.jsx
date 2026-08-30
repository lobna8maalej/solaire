
import Auth from "../Auth/Auth.jsx";
import "./Home.css";
import Testimonials from "../../components/Testimonials/Testimonials.jsx";

export default function Home() {
  return (
    <div className="home">

      {/* ================================
          CONNEXION
      ================================= */}

      <Auth />

      {/* ================================
          AVIS CLIENTS
      ================================= */}

      <Testimonials />

    </div>
  );
}


