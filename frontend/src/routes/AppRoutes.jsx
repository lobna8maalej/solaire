
import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "../pages/Dashboard/Dashboard.jsx";
import DashboardContacts from "../pages/Dashboard/DashboardContacts.jsx";

import Home from "../pages/Home/Home.jsx";
import Products from "../pages/Products/Products.jsx";
import Quote from "../pages/Quote/Quote.jsx";
import Appointment from "../pages/Appointment/Appointment.jsx";

import PrivateRoute from "./PrivateRoute.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Home />}
      />
      <Route
        path="/auth"
        element={
          <Navigate to="/" replace />
        }
      />
      <Route
        path="/products"
        element={
          <PrivateRoute>
            <Products />
          </PrivateRoute>
        }
      />
      <Route
        path="/quote"
        element={
          <PrivateRoute>
            <Quote />
          </PrivateRoute>
        }
      />
      <Route
        path="/appointment"
        element={
          <PrivateRoute>
            <Appointment />
          </PrivateRoute>
        }
      />
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />

      <Route
        path="/dashboard/contacts"
        element={
          <PrivateRoute>
            <DashboardContacts />
          </PrivateRoute>
        }
      />
      <Route
        path="*"
        element={
          <Navigate to="/" replace />
        }
      />

    </Routes>
  );
}

