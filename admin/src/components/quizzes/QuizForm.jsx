
import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const QuizForm = ({ quiz, onSubmit, isEditing = false }) => {
  const [formData, setFormData] = React.useState({
    title: quiz?.title || "",
    description: quiz?.description || "",
    timeLimit: quiz?.timeLimit || "",
    attempts: quiz?.attempts || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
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
      
      <Button type="submit" className="w-full">
        {isEditing ? "Actualizar y continuar" : "Guardar y continuar"}
      </Button>
    </form>
  );
};

export default QuizForm;
