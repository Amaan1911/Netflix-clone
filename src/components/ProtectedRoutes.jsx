import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoutes = () => {
  const { isAuthenticated, loadingAuth } = useAuth();
  const location = useLocation();

  // While Firebase is figuring out the session, show nothing (or a spinner)
  if (loadingAuth) return null;

  if (!isAuthenticated) {
    // preserve where the user was trying to go
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
};

export default ProtectedRoutes;
