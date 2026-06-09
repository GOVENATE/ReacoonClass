
import React from "react";
import { motion } from "framer-motion";

const BarChart = ({ data }) => {
  const maxValue = Math.max(...data.map((item) => item.value));

  return (
    <div className="chart-container">
      <div className="flex h-full items-end justify-between">
        {data.map((item, index) => (
          <div key={index} className="flex flex-col items-center">
            <motion.div
              className="chart-bar"
              initial={{ height: 0 }}
              animate={{ height: `${(item.value / maxValue) * 100}%` }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
            />
            <div className="chart-label">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BarChart;
