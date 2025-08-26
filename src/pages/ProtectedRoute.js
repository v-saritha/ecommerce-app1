import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token"); // check login
  if (!token) {
    return <Navigate to="/auth" />;
  }
  return children;
}
