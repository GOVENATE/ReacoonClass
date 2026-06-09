import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { LogIn } from "lucide-react";
import { login } from "@/services/AuthService"; // <-- Importa login

const Login = ({ onLoginSuccess }) => {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await login(email, password);               // Autentica en Firebase
      toast({
        title: "Inicio de Sesión Exitoso",
        description: "¡Bienvenido de nuevo!",
      });
      onLoginSuccess();                            // Actualiza isAuthenticated
      navigate("/");                               // Redirige al home
    } catch (err) {
      setError("Correo o contraseña incorrectos.");
      toast({
        title: "Error al iniciar sesión",
        description: err.message,
        variant: "destructive",
      });
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-primary/10 via-background to-secondary/10 p-4">
      <motion.div
        initial={{ opacity: 0, y: -50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md p-8 space-y-8 bg-card rounded-xl shadow-2xl"
      >
        <div className="text-center">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 260, damping: 20 }}
            className="inline-block p-3 bg-primary/10 rounded-full mb-4"
          >
            <img alt="Logo" className="h-12 w-12" src="https://images.unsplash.com/photo-1684935075842-df64ea181d7f" />
          </motion.div>
          <h1 className="text-3xl font-bold text-foreground">RacoonClass</h1>
          <p className="text-muted-foreground mt-2">Ingresa tus credenciales</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label htmlFor="email">Correo</Label>
            <Input
              id="email"
              type="email"
              placeholder="tú@ejemplo.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="py-3 px-4 text-base"
            />
          </div>
          <div>
            <Label htmlFor="password">Contraseña</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              className="py-3 px-4 text-base"
            />
          </div>

          {error && (
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm font-medium text-destructive text-center"
            >
              {error}
            </motion.p>
          )}

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button type="submit" className="w-full py-3 text-base font-semibold">
              <LogIn className="mr-2 h-5 w-5" />
              Entrar
            </Button>
          </motion.div>
        </form>

        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} RacoonClass
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
