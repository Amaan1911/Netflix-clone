import React from 'react';
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from '../context/AuthContext';

const ProtectedRoutes = () => {
    const { username, password } = useAuth();
    const isAuthenticated = username === "Amaan" && password === "Amaan@2003";

    return isAuthenticated ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoutes; 