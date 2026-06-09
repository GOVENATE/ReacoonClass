import React, { useState } from "react";
import { motion } from "framer-motion";
import { Users, FileText, MousePointerClick } from "lucide-react";
import Breadcrumb from "@/components/layout/Breadcrumb";
import ReportCard from "@/components/reports/ReportCard";
import BarChart from "@/components/dashboard/BarChart";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

const Reports = () => {
  const [activeTab, setActiveTab] = useState("general");
  
  const stats = [
    {
      title: "Intentos totales",
      value: "2,350",
      description: "Intentos de quizzes en el periodo",
      icon: <MousePointerClick className="h-5 w-5" />,
    },
    {
      title: "Quizzes activos",
      value: "12",
      description: "Quizzes disponibles actualmente",
      icon: <FileText className="h-5 w-5" />,
    },
    {
      title: "Usuarios activos",
      value: "320",
      description: "Usuarios con actividad reciente",
      icon: <Users className="h-5 w-5" />,
    },
  ];

  const weekdayChartData = [
    { label: "Lun", value: 45 },
    { label: "Mar", value: 65 },
    { label: "Mié", value: 55 },
    { label: "Jue", value: 75 },
    { label: "Vie", value: 60 },
    { label: "Sáb", value: 40 },
    { label: "Dom", value: 30 },
    { label: "Lun", value: 50 },
    { label: "Mar", value: 60 },
    { label: "Mié", value: 45 },
    { label: "Jue", value: 80 },
    { label: "Vie", value: 65 },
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
        Panel de reportes
      </motion.h1>

      <Tabs defaultValue="general" className="mb-8" onValueChange={(value) => setActiveTab(value)}>
        <TabsList className="tab-list">
          <TabsTrigger value="general" className="tab">
            Visión general
          </TabsTrigger>
          <TabsTrigger value="users" className="tab">
            Por usuario
          </TabsTrigger>
          <TabsTrigger value="quizzes" className="tab">
            Por quiz
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <motion.h2
            className="text-xl font-bold"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            Resumen general
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {stats.map((stat, index) => (
              <ReportCard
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
            className="bg-card rounded-lg border shadow-sm p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <BarChart data={weekdayChartData} />
          </motion.div>
        </TabsContent>

        <TabsContent value="users">
          <div className="bg-card rounded-lg border shadow-sm p-6">
            <p className="text-center text-muted-foreground">
              Seleccione un usuario para ver sus estadísticas detalladas.
            </p>
            {/* Aquí iría la lógica para mostrar  por usuario */}
          </div>
        </TabsContent>

        <TabsContent value="quizzes">
          <div className="bg-card rounded-lg border shadow-sm p-6">
            <p className="text-center text-muted-foreground">
              Seleccione un quiz para ver sus estadísticas detalladas.
            </p>
            {/* Aquí iría la lógica para mostrar reportes por quiz */}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Reports;