import { Routes, Route, Navigate } from "react-router-dom";

import Home from "../pages/Home/Home";
import Products from "../pages/Products/Products";
import Quote from "../pages/Quote/Quote";
import Auth from "../pages/Auth/Auth";

import Dashboard from "../pages/Dashboard/Dashboard";
import Appointment from "../pages/Appointment/Appointment";


function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    console.log("❌ Aucun token → redirection vers /auth");

    return <Navigate to="/auth" replace />;
  }

  console.log("✅ Token trouvé → accès autorisé");

  return children;
}


export default function AppRoutes() {
  return (
    <Routes>

      {/* Accueil */}
      <Route
        path="/"
        element={<Home />}
      />

      {/* Auth */}
      <Route
        path="/auth"
        element={<Auth />}
      />

      {/* Produits */}
      <Route
        path="/products"
        element={
          <PrivateRoute>
            <Products />
          </PrivateRoute>
        }
      />

      {/* Devis */}
      <Route
        path="/quote"
        element={
          <PrivateRoute>
            <Quote />
          </PrivateRoute>
        }
      />

      {/* Dashboard */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />

      {/* Rendez-vous */}
      <Route
        path="/appointments"
        element={
          <PrivateRoute>
            <Appointment />
          </PrivateRoute>
        }
      />

      {/* URL inconnue */}
      <Route
        path="*"
        element={<Navigate to="/dashboard" replace />}
      />

    </Routes>
  );
}