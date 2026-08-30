
import {
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Layout from "../Layout";
import AdminLayout from "../components/AdminLayout";

// ============================
// PAGES CLIENT
// ============================

import Home from "../pages/Home/Home";
import Products from "../pages/Products/Products";
import Quote from "../pages/Quote/Quote";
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

      {/* ==========================================
          PAGES CLIENT
      ========================================== */}

      <Route element={<Layout />}>

        {/* ==========================================
            ACCUEIL
            PUBLIC
        ========================================== */}

        <Route
          path="/"
          element={<Home />}
        />


        {/* ==========================================
            PRODUITS
            PRIVÉ
        ========================================== */}

        <Route
          path="/products"
          element={
            <PrivateRoute>
              <Products />
            </PrivateRoute>
          }
        />


        {/* ==========================================
            DEVIS
            PRIVÉ
        ========================================== */}

        <Route
          path="/quote"
          element={
            <PrivateRoute>
              <Quote />
            </PrivateRoute>
          }
        />


        {/* ==========================================
            CONTACT
            PRIVÉ
        ========================================== */}

        <Route
          path="/contact"
          element={
            <PrivateRoute>
              <Contact />
            </PrivateRoute>
          }
        />


        {/* ==========================================
            RENDEZ-VOUS
            PRIVÉ
        ========================================== */}

        <Route
          path="/appointments"
          element={
            <PrivateRoute>
              <Appointment />
            </PrivateRoute>
          }
        />


        {/* ==========================================
            MES DEVIS
            PRIVÉ
        ========================================== */}

        <Route
          path="/my-quotes"
          element={
            <PrivateRoute>
              <MyQuotes />
            </PrivateRoute>
          }
        />


        {/* ==========================================
            PAIEMENT
            PRIVÉ
        ========================================== */}

        <Route
          path="/payment/:quoteId"
          element={
            <PrivateRoute>
              <Payment />
            </PrivateRoute>
          }
        />

      </Route>


      {/* ==========================================
          ESPACE ADMIN
          PRIVÉ
      ========================================== */}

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


      {/* ==========================================
          URL INCONNUE
      ========================================== */}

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
