
import React from "react";
import { motion } from "framer-motion";

const ActivityItem = ({ name, status, time, index }) => {
  return (
    <motion.div
      className="activity-item"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
    >
      <div className="activity-name">{name}</div>
      <div className="activity-status">{status}</div>
      <div className="activity-time">{time}</div>
    </motion.div>
  );
};

export default ActivityItem;
