import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    console.log("❌ Aucun token → redirection vers /auth");

    return <Navigate to="/auth" replace />;
  }

  console.log("✅ Token trouvé → accès autorisé");

  return children;
}



