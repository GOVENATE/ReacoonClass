import React, { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase"; // Ajusta la ruta si tu firebase.js está en otra carpeta

import { motion } from "framer-motion";
import { Users, FileText } from "lucide-react";
import Breadcrumb from "@/components/layout/Breadcrumb";
import StatCard from "@/components/dashboard/StatCard";
import ActivityItem from "@/components/dashboard/ActivityItem";
import SimpleBarChart from "@/components/dashboard/SimpleBarChart"; // NUEVO

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Users en tiempo real
  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "users"),
      (snapshot) => {
        setUsers(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  // Activities en tiempo real
  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "activities"),
      (snapshot) => {
        setActivities(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  if (loading) return <div className="text-center py-8">Cargando datos...</div>;
  if (error) return <div className="text-center text-red-600 py-8">Error: {error.message}</div>;

  // Estadísticas
  const stats = [
    {
      title: "Usuarios",
      value: users.length,
      description: "Registrados",
      icon: <Users className="h-5 w-5" />,
    },
    {
      title: "Actividades",
      value: activities.length,
      description: "Materias",
      icon: <FileText className="h-5 w-5" />,
    },
  ];

  // Lista de actividades
  const activitiesList = activities.map((act) => ({
    name: act.id,
    status: act.description || "Sin descripción",
    time: "", // Agrega aquí un campo de fecha si tienes uno
  }));

  // Datos para la gráfica
  const chartData = [
    { label: "Usuarios", value: users.length },
    { label: "Actividades", value: activities.length },
  ];

  return (
    <div className="p-6">
      <Breadcrumb />
      <motion.h1
        className="text-3xl font-bold mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Resumen general
      </motion.h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {stats.map((stat, index) => (
          <StatCard
            key={index}
            icon={stat.icon}
            title={stat.title}
            value={stat.value}
            description={stat.description}
            delay={index * 0.1}
          />
        ))}
      </div>

      <motion.h2
        className="text-xl font-bold mb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        Actividad reciente
      </motion.h2>

      <motion.div
        className="bg-card rounded-lg border shadow-sm mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        {activitiesList.map((activity, index) => (
          <ActivityItem
            key={index}
            name={activity.name}
            status={activity.status}
            time={activity.time}
            index={index}
          />
        ))}
      </motion.div>

      {/* NUEVA GRÁFICA DE ESTADÍSTICAS */}
      <motion.h2
        className="text-xl font-bold mb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        Estadísticas generales
      </motion.h2>

      <motion.div
        className="bg-card rounded-lg border shadow-sm p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <SimpleBarChart data={chartData} />
      </motion.div>
    </div>
  );
}
