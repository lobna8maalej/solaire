import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Layout from "../Layout";
import AdminLayout from "../components/AdminLayout";

// ============================
// PAGES UTILISATEUR
// ============================

import Home from "../pages/Home/Home";
import Products from "../pages/Products/Products";
import Quote from "../pages/Quote/Quote";
import Auth from "../pages/Auth/Auth";
import Contact from "../pages/Contact/Contact";
import Appointment from "../pages/Appointment/Appointment";
import Payment from "../pages/Payment/Payment";
import MyQuotes from "../pages/MyQuotes/MyQuotes";

// ============================
// PAGES ADMIN
// ============================

import Dashboard from "../pages/Dashboard/Dashboard";
import DashboardContacts from "../pages/Dashboard/DashboardContacts";
import DashboardAppointments from "../pages/DashboardAppointments/DashboardAppointments";
import DashboardPayments from "../pages/DashboardPayments/DashboardPayments";

// ============================
// ROUTE PRIVÉE
// ============================

import PrivateRoute from "./PrivateRoute";


export default function AppRoutes() {
  return (
    <Routes>

      {/* =================================
          PAGES UTILISATEUR
          → Layout normal
      ================================= */}

      <Route element={<Layout />}>

        {/* ACCUEIL */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* AUTHENTIFICATION */}
        <Route
          path="/auth"
          element={<Auth />}
        />

        {/* PRODUITS */}
        <Route
          path="/products"
          element={<Products />}
        />

        {/* DEVIS */}
        <Route
          path="/quote"
          element={<Quote />}
        />

        {/* CONTACT */}
        <Route
          path="/contact"
          element={<Contact />}
        />

        {/* RENDEZ-VOUS */}
        <Route
          path="/appointments"
          element={<Appointment />}
        />

        {/* MES DEVIS */}
        <Route
          path="/my-quotes"
          element={
            <PrivateRoute>
              <MyQuotes />
            </PrivateRoute>
          }
        />

        {/* PAIEMENT */}
        <Route
          path="/payment/:quoteId"
          element={
            <PrivateRoute>
              <Payment />
            </PrivateRoute>
          }
        />

      </Route>


      {/* =================================
          PAGES ADMIN
          → AdminLayout
          → PRIVÉES
      ================================= */}

      <Route element={<AdminLayout />}>

        {/* DASHBOARD */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        {/* CONTACTS */}
        <Route
          path="/dashboard-contacts"
          element={
            <PrivateRoute>
              <DashboardContacts />
            </PrivateRoute>
          }
        />

        {/* RENDEZ-VOUS */}
        <Route
          path="/dashboard-appointments"
          element={
            <PrivateRoute>
              <DashboardAppointments />
            </PrivateRoute>
          }
        />

        {/* PAIEMENTS */}
        <Route
          path="/dashboard-payments"
          element={
            <PrivateRoute>
              <DashboardPayments />
            </PrivateRoute>
          }
        />

      </Route>


      {/* =================================
          URL INCONNUE
      ================================= */}

      <Route
        path="*"
        element={
          <Navigate
            to="/"
            replace
          />
        }
      />

    </Routes>
  );
}
