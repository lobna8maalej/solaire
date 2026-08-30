
import { Outlet, useLocation } from "react-router-dom";
import Footer from "./components/Footer/Footer";

export default function Layout() {

  const location = useLocation();

  // ==========================================
  // AUTHENTIFICATION
  // → Pas de Footer
  // ==========================================

  const hideFooter =
    location.pathname === "/auth";

  return (
    <>
      {/* ==========================================
          CONTENU DE LA PAGE
      ========================================== */}

      <main>
        <Outlet />
      </main>

      {/* ==========================================
          FOOTER
          → Affiché sur toutes les pages
          → Sauf /auth
      ========================================== */}

      {!hideFooter && <Footer />}
    </>
  );
}

