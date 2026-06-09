
import React, { useState } from "react";
import { motion } from "framer-motion";
import Breadcrumb from "@/components/layout/Breadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { useNavigate } from "react-router-dom";

const NewQuiz = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    timeLimit: "",
    attempts: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // En una aplicación real, aquí se enviarían los datos al servidor
    toast({
      title: "Quiz guardado",
      description: "El quiz ha sido creado correctamente.",
    });
    
    // Redirigir a la página de quizzes
    navigate("/quizzes");
  };

  return (
    <div className="p-6">
      <Breadcrumb />
      <motion.h1
        className="text-3xl font-bold mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Crear nuevo quiz
      </motion.h1>

      <motion.div
        className="bg-card rounded-lg border shadow-sm p-6 max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <h2 className="text-xl font-bold mb-6">Detalles del quiz</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="form-group">
            <Label htmlFor="title">Título</Label>
            <Input
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Ejemplo: Quiz de matemáticas"
              required
            />
          </div>
          
          <div className="form-group">
            <Label htmlFor="description">Descripción</Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Breve descripción del quiz"
              required
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="form-group">
              <Label htmlFor="timeLimit">Tiempo límite (min)</Label>
              <Input
                id="timeLimit"
                name="timeLimit"
                type="number"
                value={formData.timeLimit}
                onChange={handleChange}
                placeholder="Opcional"
              />
            </div>
            
            <div className="form-group">
              <Label htmlFor="attempts">Intentos permitidos</Label>
              <Input
                id="attempts"
                name="attempts"
                type="number"
                value={formData.attempts}
                onChange={handleChange}
                placeholder="Ejemplo: 1"
              />
            </div>
          </div>
          
          <div className="pt-4">
            <Button type="submit">
              Guardar y continuar
            </Button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default NewQuiz;
