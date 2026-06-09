// Subjects.js
import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { FaCalculator, FaMicroscope, FaLandmark, FaBook, FaUsers, FaGlobe } from 'react-icons/fa';

const subjectData = [
  {
    key: 'ciencias',
    title: 'Ciencias Naturales',
    icon: <FaMicroscope size={32} className="text-white" />,
    info: 'Aprende partes del cuerpo, componentes y mejora tu análisis.',
    bg: 'bg-gradient-to-br from-green-600 to-green-400',
  },
  {
    key: 'civica',
    title: 'Formación Cívica',
    icon: <FaUsers size={32} className="text-white" />,
    info: 'Derechos y deberes ciudadanos con actividades interactivas.',
    bg: 'bg-gradient-to-br from-purple-600 to-purple-400',
  },
  {
    key: 'geografia',
    title: 'Geografía',
    icon: <FaGlobe size={32} className="text-white" />,
    info: 'Mapas dinámicos, estudio de regiones y análisis climático.',
    bg: 'bg-gradient-to-br from-indigo-600 to-indigo-400',
  },
  {
    key: 'historia',
    title: 'Historia',
    icon: <FaLandmark size={32} className="text-white" />,
    info: 'Líneas de tiempo y relatos de eventos clave.',
    bg: 'bg-gradient-to-br from-yellow-600 to-yellow-400',
  },
  {
    key: 'matematicas',
    title: 'Matemáticas',
    icon: <FaCalculator size={32} className="text-white" />,
    info: 'Sumas, restas, multiplicaciones y cálculo con ejercicios interactivos.',
    bg: 'bg-gradient-to-br from-blue-600 to-blue-400',
  },
  {
    key: 'espanol',
    title: 'Español',
    icon: <FaBook size={32} className="text-white" />,
    info: 'Lectura, escritura y análisis de literatura.',
    bg: 'bg-gradient-to-br from-red-600 to-red-400',
  },
];

export default function Subjects() {
  const { pathname } = useLocation();
  
  // scroll to top on mount / route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-4xl font-extrabold text-center text-gray-900 mb-10">
          Materias diseñadas para niños de primaria
        </h1>
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
          {subjectData.map((subj) => (
            <div
              key={subj.key}
              className={`${subj.bg} p-6 rounded-2xl shadow-lg transform hover:scale-105 transition`}
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="p-3 bg-white bg-opacity-20 rounded-lg">
                  {subj.icon}
                </div>
                <h2 className="text-2xl font-semibold text-white">
                  {subj.title}
                </h2>
              </div>
              <p className="text-white">
                {subj.info}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
