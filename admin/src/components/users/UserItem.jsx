
import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Eye, Pencil, Trash } from "lucide-react";
import { motion } from "framer-motion";

const UserItem = ({ user, onView, onEdit, onDelete, index }) => {
  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <motion.tr
      className="table-row"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <td className="table-cell">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src={user.avatar} />
            <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
          </Avatar>
          <span className="font-medium">{user.name}</span>
        </div>
      </td>
      <td className="table-cell">{user.email}</td>
      <td className="table-cell">{user.role}</td>
      <td className="table-cell">{user.lastActive}</td>
      <td className="table-cell">{user.points} XP</td>
      <td className="table-cell">
        <div className="action-buttons">
          <button onClick={() => onView(user)} className="action-button">
            <Eye className="h-4 w-4" />
          </button>
          <button onClick={() => onEdit(user)} className="action-button">
            <Pencil className="h-4 w-4" />
          </button>
          <button onClick={() => onDelete(user)} className="action-button text-destructive">
            <Trash className="h-4 w-4" />
          </button>
        </div>
      </td>
    </motion.tr>
  );
};

export default UserItem;
