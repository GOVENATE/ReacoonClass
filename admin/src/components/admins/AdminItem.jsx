import React from "react";
import { ShieldCheck, Pencil, Trash, KeyRound } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const AdminItem = ({ admin, onEdit, onDelete, index }) => {
  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <motion.div
      className="bg-card rounded-xl border p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <div>
        <div className="flex items-center gap-4 mb-4">
          <Avatar className="h-16 w-16 border-2 border-primary">
            <AvatarImage src={admin.avatar} alt={admin.name} />
            <AvatarFallback className="text-2xl bg-primary/10 text-primary">
              {getInitials(admin.name)}
            </AvatarFallback>
          </Avatar>
          <div>
            <h3 className="text-xl font-semibold text-foreground">{admin.name}</h3>
            <p className="text-sm text-primary font-medium flex items-center">
              <ShieldCheck className="h-4 w-4 mr-1" />
              {admin.role}
            </p>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mb-1">
          <span className="font-medium text-foreground">Email:</span> {admin.email}
        </p>
        <p className="text-sm text-muted-foreground mb-4">
          <span className="font-medium text-foreground">Último login:</span> {admin.lastLogin}
        </p>

        {admin.permissions && admin.permissions.length > 0 && (
          <div className="mb-4">
            <h4 className="text-sm font-semibold text-foreground mb-1">Permisos:</h4>
            <div className="flex flex-wrap gap-2">
              {admin.permissions.map((permission, i) => (
                <span
                  key={i}
                  className="bg-primary/10 text-primary text-xs font-medium px-2.5 py-1 rounded-full flex items-center"
                >
                  <KeyRound className="h-3 w-3 mr-1.5" />
                  {permission}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
      
      <div className="flex items-center gap-2 mt-auto pt-4 border-t border-border">
        <Button
          variant="outline"
          size="sm"
          className="flex-1"
          onClick={() => onEdit(admin)}
        >
          <Pencil className="mr-2 h-4 w-4" />
          Editar
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="text-destructive hover:bg-destructive/10 hover:text-destructive"
          onClick={() => onDelete(admin)}
        >
          <Trash className="h-4 w-4" />
        </Button>
      </div>
    </motion.div>
  );
};

export default AdminItem;