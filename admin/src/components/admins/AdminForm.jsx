import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const AdminForm = ({ admin, onSubmit, isEditing = false }) => {
  const [formData, setFormData] = React.useState({
    name: admin?.name || "",
    email: admin?.email || "",
    role: admin?.role || "Admin",
    password: "",
    permissions: admin?.permissions ? admin.permissions.join(", ") : "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRoleChange = (value) => {
    setFormData((prev) => ({ ...prev, role: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const permissionsArray = formData.permissions.split(",").map(p => p.trim()).filter(p => p);
    onSubmit({ ...formData, permissions: permissionsArray });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="form-group">
          <Label htmlFor="name">Nombre Completo</Label>
          <Input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Ej: Juan Pérez"
            required
          />
        </div>
        
        <div className="form-group">
          <Label htmlFor="email">Correo Electrónico</Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Ej: admin@ejemplo.com"
            required
          />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="form-group">
          <Label htmlFor="role">Rol de Administrador</Label>
          <Select
            value={formData.role}
            onValueChange={handleRoleChange}
          >
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar rol" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Super Admin">Super Admin</SelectItem>
              <SelectItem value="Admin de Contenido">Admin de Contenido</SelectItem>
              <SelectItem value="Admin Técnico">Admin Técnico</SelectItem>
              <SelectItem value="Admin de Usuarios">Admin de Usuarios</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="form-group">
          <Label htmlFor="password">
            {isEditing ? "Nueva contraseña (opcional)" : "Contraseña"}
          </Label>
          <Input
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder={isEditing ? "Dejar en blanco para no cambiar" : "••••••••"}
            required={!isEditing}
          />
        </div>
      </div>

      <div className="form-group">
        <Label htmlFor="permissions">Permisos (separados por coma)</Label>
        <Textarea
          id="permissions"
          name="permissions"
          value={formData.permissions}
          onChange={handleChange}
          placeholder="Ej: Gestión Usuarios, Gestión Quizzes, Ver Reportes"
          rows={3}
        />
        <p className="text-xs text-muted-foreground mt-1">
          Define los permisos específicos para este administrador.
        </p>
      </div>
      
      <Button type="submit" className="w-full py-3 text-base">
        {isEditing ? "Actualizar Administrador" : "Crear Administrador"}
      </Button>
    </form>
  );
};

export default AdminForm;