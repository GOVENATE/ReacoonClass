import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import Sidebar from "@/components/layout/Sidebar";
import Dashboard from "@/pages/Dashboard";
import Users from "@/pages/Users";
import Quizzes from "@/pages/Quizzes";
import Reports from "@/pages/Reports";
import Admins from "@/pages/Admins";
import NewQuiz from "@/pages/NewQuiz";
import Settings from "@/pages/Settings";
import Login from "@/pages/Login";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Al montar, comprobamos si hay sesión activa en localStorage
  useEffect(() => {
    const logged = localStorage.getItem("isAuthenticated") === "true";
    setIsAuthenticated(logged);
    // simulamos un pequeño delay para el loader
    setTimeout(() => setIsLoading(false), 300);
  }, []);

  // Se llama desde <Login /> cuando el login fue exitoso
  const handleLoginSuccess = () => {
    localStorage.setItem("isAuthenticated", "true");
    setIsAuthenticated(true);
  };

  // Se pasa a <Sidebar /> y limpia el estado
  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    setIsAuthenticated(false);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="text-center"
        >
          <h1 className="text-3xl font-bold mb-4">RacoonClass</h1>
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="mt-3 text-muted-foreground">Cargando...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <Router>
      <AnimatePresence mode="wait">
        {!isAuthenticated ? (
          <Routes key="authRoutes">
            <Route
              path="/login"
              element={<Login onLoginSuccess={handleLoginSuccess} />}
            />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        ) : (
          <div className="flex h-screen bg-background" key="appLayout">
            <Sidebar onLogout={handleLogout} />
            <main className="flex-1 overflow-auto">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/usuarios" element={<Users />} />
                <Route path="/quizzes" element={<Quizzes />} />
                <Route path="/quizzes/nuevo" element={<NewQuiz />} />
                <Route path="/reportes" element={<Reports />} />
                <Route path="/admins" element={<Admins />} />
                <Route path="/configuracion" element={<Settings />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
          </div>
        )}
      </AnimatePresence>
    </Router>
  );
}
