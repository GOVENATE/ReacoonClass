import React from 'react';
import { motion } from 'framer-motion';
import { FaChalkboardTeacher, FaUsers, FaChartLine, FaShieldAlt } from 'react-icons/fa';

// Variants para animación de página
const pageVariants = {
  initial: { opacity: 0, y: 50 },
  in:      { opacity: 1, y: 0 },
  out:     { opacity: 0, y: -50 }
};

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.6
};

const Schools = () => (
  <motion.section
    className="relative max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-lg mt-12 overflow-hidden"
    initial="initial"
    animate="in"
    exit="out"
    variants={pageVariants}
    transition={pageTransition}
  >
    {/* Fondo Blob */}
    <div className="absolute -top-8 -right-8 w-64 h-64 bg-indigo-100 rounded-full opacity-30" />
    <div className="absolute -bottom-8 -left-8 w-72 h-72 bg-pink-100 rounded-full opacity-30" />

    <h1 className="text-3xl font-bold text-center text-gray-800 mb-6 relative z-10">
      RacoonClass para Primaria
    </h1>
    <p className="text-center text-gray-600 mb-8 relative z-10">
      La mejor plataforma para escuelas primarias: educativa, intuitiva y segura.
    </p>

    <div className="grid gap-6 grid-cols-1 md:grid-cols-2 relative z-10">
      {/* Contenido interactivo */}
      <div className="flex items-start space-x-4 p-4 hover:bg-gray-50 rounded-lg transition">
        <FaChalkboardTeacher className="text-indigo-500 mt-1" size={28} />
        <div>
          <h3 className="font-semibold text-gray-800">Contenido interactivo</h3>
          <p className="text-gray-600">
            Lecciones y ejercicios gamificados que mantienen a los niños motivados.
          </p>
        </div>
      </div>

      {/* Seguimiento de progreso */}
      <div className="flex items-start space-x-4 p-4 hover:bg-gray-50 rounded-lg transition">
        <FaChartLine className="text-green-500 mt-1" size={28} />
        <div>
          <h3 className="font-semibold text-gray-800">Seguimiento de progreso</h3>
          <p className="text-gray-600">
            Panel para maestros con métricas en tiempo real del avance de cada alumno.
          </p>
        </div>
      </div>

      {/* Adaptabilidad */}
      <div className="flex items-start space-x-4 p-4 hover:bg-gray-50 rounded-lg transition">
        <FaUsers className="text-pink-500 mt-1" size={28} />
        <div>
          <h3 className="font-semibold text-gray-800">Adaptabilidad</h3>
          <p className="text-gray-600">
            Ajusta la dificultad automáticamente según el rendimiento de cada niño.
          </p>
        </div>
      </div>

      {/* Seguridad */}
      <div className="flex items-start space-x-4 p-4 hover:bg-gray-50 rounded-lg transition">
        <FaShieldAlt className="text-blue-500 mt-1" size={28} />
        <div>
          <h3 className="font-semibold text-gray-800">Seguridad y privacidad</h3>
          <p className="text-gray-600">
            Protección de datos y control parental integrados de serie.
          </p>
        </div>
      </div>
    </div>
  </motion.section>
);

export default Schools;
