import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Register from "../pages/Register";
import Categories from "../pages/Categories";
import Dashboard from "../pages/Dashboard";
import Movies from "../pages/Movies";
import { useStore } from "../store/useStore";

const ProtectedRoute = ({ children, condition, redirectTo }) => {
  return condition ? children : <Navigate to={redirectTo} replace />;
};

const AppRoutes = () => {
  const user = useStore((state) => state.user);
  const categories = useStore((state) => state.categories);

  const isRegistered = user.name && user.username && user.email && user.mobile;
  const hasMinCategories = categories.length >= 3;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Register />} />
        
        <Route 
          path="/categories" 
          element={
            <ProtectedRoute condition={isRegistered} redirectTo="/">
              <Categories />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute condition={isRegistered && hasMinCategories} redirectTo="/categories">
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/movies" 
          element={
            <ProtectedRoute condition={isRegistered && hasMinCategories} redirectTo="/categories">
              <Movies />
            </ProtectedRoute>
          } 
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;