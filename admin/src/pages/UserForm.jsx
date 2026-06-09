import React, { useState, useEffect } from "react";

export default function UserForm({ mode, user, onSubmit, onClose }) {
  const [form, setForm] = useState({
    id: "",
    name: "",
    email: "",
    role: "Usuario",
    points: 0,
  });

  useEffect(() => {
    if (user) setForm(user);
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/30 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg w-[350px] shadow-xl">
        <h2 className="text-lg font-bold mb-4">
          {mode === "add" ? "Agregar usuario" : "Editar usuario"}
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            className="border p-2 rounded"
            placeholder="Nombre"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            className="border p-2 rounded"
            placeholder="Email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            type="email"
          />
          <select
            className="border p-2 rounded"
            name="role"
            value={form.role}
            onChange={handleChange}
          >
            <option value="Usuario">Usuario</option>
            <option value="Admin">Admin</option>
          </select>
          <input
            className="border p-2 rounded"
            placeholder="Puntos (XP)"
            name="points"
            value={form.points}
            onChange={handleChange}
            type="number"
            min={0}
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-200 px-3 py-1 rounded"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="bg-primary text-white px-3 py-1 rounded"
            >
              {mode === "add" ? "Agregar" : "Guardar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}