import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Home,
  Users,
  FileText,
  BarChart2,
  Settings,
  Shield,
  LogOut as LogOutIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { logout } from "@/services/AuthService";

const navItems = [
  { name: "Dashboard",       path: "/",               icon: Home },
  { name: "Usuarios",        path: "/usuarios",       icon: Users },
  { name: "Quizzes",         path: "/quizzes",        icon: FileText },
  { name: "Reportes",        path: "/reportes",       icon: BarChart2 },
  { name: "Administradores", path: "/admins",         icon: Shield },
  { name: "Configuración",   path: "/configuracion",  icon: Settings },
];

export default function Sidebar({ onLogout }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await logout();            // cierra sesión en Firebase
    } catch (e) {
      console.error("Error al cerrar sesión:", e);
    }
    onLogout();                  // limpia isAuthenticated en App.jsx
    navigate("/login", { replace: true });
  };

  return (
    <aside className="w-64 bg-card text-card-foreground p-6 flex flex-col border-r">
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="text-2xl font-bold mb-10 text-primary flex items-center"
      >
        <img
          alt="RacoonClass Logo"
          className="h-8 w-8 mr-2"
          src="https://images.unsplash.com/photo-1684935075842-df64ea181d7f"
        />
        RacoonClass
      </motion.div>

      {/* Navegación */}
      <nav className="flex-grow">
        <ul>
          {navItems.map((item, idx) => (
            <motion.li
              key={item.name}
              className="mb-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.1 * idx }}
            >
              <Link
                to={item.path}
                className={`flex items-center p-3 rounded-lg transition-colors ${
                  location.pathname === item.path ||
                  (item.path !== "/" && location.pathname.startsWith(item.path))
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "hover:bg-accent hover:text-accent-foreground"
                }`}
              >
                <item.icon className="mr-3 h-5 w-5" />
                {item.name}
              </Link>
            </motion.li>
          ))}
        </ul>
      </nav>

      {/* Botón de Cerrar Sesión */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: navItems.length * 0.1 }}
        className="mt-auto"
      >
        <button
          onClick={handleSignOut}
          className="w-full flex items-center p-3 rounded-lg transition-colors hover:bg-destructive/10 hover:text-destructive text-muted-foreground"
        >
          <LogOutIcon className="mr-3 h-5 w-5" />
          Cerrar sesión
        </button>
      </motion.div>
    </aside>
  );
}