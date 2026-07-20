import React from "react";
import { Routes, Route } from "react-router-dom";
import "tailwindcss";
import LoginPage from "./Features/Login/LoginPage";
import DashboardHome from "./Common/Layout/DashboardHome";
import ProtectedRoute from "./Common/Layout//ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/dashboard" element={  
            <ProtectedRoute>
            <DashboardHome />
          </ProtectedRoute>} />
    </Routes>
  );
}

export default App;

