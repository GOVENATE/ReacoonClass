import React, { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Search, ShieldCheck } from "lucide-react";
import Breadcrumb from "@/components/layout/Breadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { useToast } from "@/components/ui/use-toast";
import AdminItem from "@/components/admins/AdminItem";
import AdminForm from "@/components/admins/AdminForm";

const Admins = () => {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedAdmin, setSelectedAdmin] = useState(null);

  const [admins, setAdmins] = useState([
    {
      id: 1,
      name: "Carlos Administrador",
      email: "carlos.admin@racoonclass.com",
      role: "Super Admin",
      lastLogin: "Hace 2 horas",
      permissions: ["Gestión Total", "Supervisión"],
    },
    {
      id: 2,
      name: "Laura Gestora",
      email: "laura.gestor@racoonclass.com",
      role: "Admin de Contenido",
      lastLogin: "Ayer",
      permissions: ["Gestión Quizzes", "Gestión Usuarios"],
    },
    {
      id: 3,
      name: "Pedro Soporte",
      email: "pedro.soporte@racoonclass.com",
      role: "Admin Técnico",
      lastLogin: "Hace 5 días",
      permissions: ["Soporte Técnico", "Configuraciones"],
    },
  ]);

  const filteredAdmins = admins.filter(
    (admin) =>
      admin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      admin.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      admin.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddAdmin = (adminData) => {
    const newAdmin = {
      id: admins.length + 1,
      ...adminData,
      lastLogin: "Recién creado",
    };
    
    setAdmins([...admins, newAdmin]);
    setIsAddDialogOpen(false);
    
    toast({
      title: "Administrador Creado",
      description: `El administrador "${adminData.name}" ha sido añadido.`,
    });
  };

  const handleEditAdmin = (adminData) => {
    const updatedAdmins = admins.map((admin) =>
      admin.id === selectedAdmin.id ? { ...admin, ...adminData } : admin
    );
    
    setAdmins(updatedAdmins);
    setIsEditDialogOpen(false);
    
    toast({
      title: "Administrador Actualizado",
      description: `Los datos de "${adminData.name}" han sido actualizados.`,
    });
  };

  const handleDeleteAdmin = () => {
    const updatedAdmins = admins.filter((admin) => admin.id !== selectedAdmin.id);
    
    setAdmins(updatedAdmins);
    setIsDeleteDialogOpen(false);
    
    toast({
      title: "Administrador Eliminado",
      description: `"${selectedAdmin.name}" ha sido eliminado.`,
      variant: "destructive",
    });
  };

  return (
    <div className="p-6">
      <Breadcrumb />
      <div className="flex justify-between items-center mb-6">
        <motion.h1
          className="text-3xl font-bold flex items-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <ShieldCheck className="mr-3 h-8 w-8 text-primary" />
          Gestión de Administradores
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Button onClick={() => setIsAddDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Crear Administrador
          </Button>
        </motion.div>
      </div>

      <motion.div
        className="mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar administrador por nombre, email o rol..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {filteredAdmins.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAdmins.map((admin, index) => (
              <AdminItem
                key={admin.id}
                admin={admin}
                index={index}
                onEdit={(adminToEdit) => {
                  setSelectedAdmin(adminToEdit);
                  setIsEditDialogOpen(true);
                }}
                onDelete={(adminToDelete) => {
                  setSelectedAdmin(adminToDelete);
                  setIsDeleteDialogOpen(true);
                }}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-10 bg-card rounded-lg border shadow-sm">
            <ShieldCheck className="mx-auto h-16 w-16 text-muted-foreground/50 mb-4" />
            <p className="text-xl text-muted-foreground">No se encontraron administradores.</p>
            <p className="text-sm text-muted-foreground">Intenta con otra búsqueda o crea un nuevo administrador.</p>
          </div>
        )}
      </motion.div>

      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Crear Nuevo Administrador</DialogTitle>
          </DialogHeader>
          <AdminForm onSubmit={handleAddAdmin} />
        </DialogContent>
      </Dialog>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar Administrador</DialogTitle>
          </DialogHeader>
          {selectedAdmin && (
            <AdminForm admin={selectedAdmin} onSubmit={handleEditAdmin} isEditing={true} />
          )}
        </DialogContent>
      </Dialog>

      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. Se eliminará permanentemente al administrador
              {selectedAdmin && ` "${selectedAdmin.name}"`} y todos sus privilegios.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteAdmin} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Admins;