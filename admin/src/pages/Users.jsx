import React, { useState, useEffect } from "react";
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
} from "firebase/firestore";
import { db } from "../firebase"; // Cambia el path si tu archivo está en otra ruta
import { Eye, Edit, Trash } from "lucide-react";
import UserForm from "./UserForm"; // Cambia el path si es necesario

function calcularDiasDesde(dateStr) {
  try {
    const date = new Date(dateStr);
    const diff = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60 * 24));
    return `${diff} días`;
  } catch {
    return "N/A";
  }
}

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [formType, setFormType] = useState("add"); // 'add' o 'edit'
  const [selectedUser, setSelectedUser] = useState(null);

  // Cargar usuarios en tiempo real
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "users"), (snapshot) => {
      setUsers(
        snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
          name: doc.data().displayName || "Sin nombre",
          email: doc.data().email || "",
          role: doc.data().role || "Usuario",
          lastActive: doc.data().lastLogin
            ? calcularDiasDesde(doc.data().lastLogin)
            : "Desconocido",
          points: doc.data().experience || 0,
        }))
      );
      setLoading(false);
    });
    return () => unsub();
  }, []);

  // Agregar usuario
  const handleAddUser = async (userData) => {
    await addDoc(collection(db, "users"), {
      displayName: userData.name,
      email: userData.email,
      role: userData.role,
      lastLogin: new Date().toISOString(),
      experience: userData.points || 0,
    });
    setShowForm(false);
  };

  // Editar usuario
  const handleEditUser = async (userData) => {
    const userRef = doc(db, "users", userData.id);
    await updateDoc(userRef, {
      displayName: userData.name,
      email: userData.email,
      role: userData.role,
      experience: userData.points || 0,
    });
    setShowForm(false);
  };

  // Eliminar usuario
  const handleDeleteUser = async (userId) => {
    if (window.confirm("¿Estás seguro de eliminar este usuario?")) {
      await deleteDoc(doc(db, "users", userId));
    }
  };

  // Búsqueda
  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Gestión de usuarios</h1>
        <button
          className="bg-primary text-white px-4 py-2 rounded-lg shadow hover:bg-primary/90"
          onClick={() => {
            setFormType("add");
            setSelectedUser(null);
            setShowForm(true);
          }}
        >
          + Agregar usuario
        </button>
      </div>

      <input
        type="text"
        placeholder="Buscar usuario"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="mb-4 p-2 w-full rounded border border-gray-200"
      />

      <div className="bg-white rounded-lg shadow border">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="p-4">Usuario</th>
              <th>Email</th>
              <th>Rol</th>
              <th>Último acceso</th>
              <th>Puntos</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td className="p-4" colSpan={6}>
                  Cargando...
                </td>
              </tr>
            ) : filteredUsers.length === 0 ? (
              <tr>
                <td className="p-4" colSpan={6}>
                  No hay usuarios.
                </td>
              </tr>
            ) : (
              filteredUsers.map((user) => (
                <tr key={user.id} className="border-b hover:bg-gray-50">
                  <td className="p-4 font-semibold">
                    <div className="flex items-center gap-3">
                      <span className="bg-gray-100 rounded-full w-10 h-10 flex items-center justify-center text-lg font-bold uppercase">
                        {user.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .substring(0, 2)}
                      </span>
                      <span>{user.name}</span>
                    </div>
                  </td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>{user.lastActive}</td>
                  <td>{user.points.toLocaleString()} XP</td>
                  <td>
                    <div className="flex gap-2">
                      <button
                        title="Ver"
                        className="p-1 hover:text-primary"
                        onClick={() => alert(JSON.stringify(user, null, 2))}
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                      <button
                        title="Editar"
                        className="p-1 hover:text-blue-600"
                        onClick={() => {
                          setFormType("edit");
                          setSelectedUser(user);
                          setShowForm(true);
                        }}
                      >
                        <Edit className="w-5 h-5" />
                      </button>
                      <button
                        title="Eliminar"
                        className="p-1 hover:text-red-600"
                        onClick={() => handleDeleteUser(user.id)}
                      >
                        <Trash className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL para agregar/editar */}
      {showForm && (
        <UserForm
          mode={formType}
          user={selectedUser}
          onSubmit={formType === "add" ? handleAddUser : handleEditUser}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
};

export default Users;