import React from "react";

// Recibe props: data = [{ label: "Usuarios", value: 8 }, { label: "Actividades", value: 3 }]
export default function SimpleBarChart({ data }) {
  const max = Math.max(...data.map(d => d.value), 1); // Para evitar divisiones por cero

  return (
    <div className="w-full flex items-end gap-8 chart-container">
      {data.map((item, i) => (
        <div key={i} className="flex flex-col items-center flex-1">
          <div
            className="chart-bar"
            style={{
              height: `${(item.value / max) * 200}px`, // Altura proporcional (máx 200px)
              backgroundColor: "hsl(var(--primary))",
            }}
            title={item.value}
          />
          <span className="chart-label">{item.label}</span>
          <span className="text-xs text-primary font-bold mt-1">{item.value}</span>
        </div>
      ))}
    </div>
  );
}