import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

export default function Layout() {
  const location = useLocation();

  // ==========================================
  // PAGES SANS NAVBAR
  // ==========================================

  const hideNavbar =
    location.pathname === "/" ||
    location.pathname === "/auth" ||
    location.pathname === "/products" ||
    location.pathname === "/quote" ||
    location.pathname === "/contact" ||
    location.pathname === "/appointments" ||
    location.pathname === "/my-quotes";

  // ==========================================
  // PAGES SANS FOOTER
  // ==========================================

  const hideFooter =
    location.pathname === "/auth";

  return (
    <>
      {/* ==========================================
          NAVBAR
      ========================================== */}

      {!hideNavbar && <Navbar />}

      {/* ==========================================
          CONTENU DE LA PAGE
      ========================================== */}

      <main>
        <Outlet />
      </main>

      {/* ==========================================
          FOOTER
      ========================================== */}

      {!hideFooter && <Footer />}
    </>
  );
}
