
import React from "react";
import { motion } from "framer-motion";

const ReportCard = ({ title, value, description, icon, delay = 0 }) => {
  return (
    <motion.div
      className="card-stat"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="card-stat-icon">{icon}</div>
      <div className="space-y-1">
        <p className="text-sm text-muted-foreground">{title}</p>
        <h3 className="text-2xl font-bold">{value}</h3>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
    </motion.div>
  );
};

export default ReportCard;
