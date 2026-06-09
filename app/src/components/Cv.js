import React from 'react';
import { motion } from 'framer-motion';
import { SiHtml5, SiCss3, SiJavascript, SiReact, SiMysql, SiFirebase } from 'react-icons/si';
import { FaGithub, FaInstagram, FaNodeJs } from 'react-icons/fa';

// Variants para animación de página
const pageVariants = {
  initial: { opacity: 0, x: 50 },
  in: { opacity: 1, x: 0 },
  out: { opacity: 0, x: -50 }
};

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.6
};

const Cv = () => (
  <motion.section
    className="max-w-5xl mx-auto mt-12 p-8 bg-white rounded-3xl shadow-xl transition-transform transform hover:-translate-y-2 duration-500"
    initial="initial"
    animate="in"
    exit="out"
    variants={pageVariants}
    transition={pageTransition}
  >
    <div className="flex flex-col md:flex-row items-center md:items-start space-y-8 md:space-y-0 md:space-x-12">
      {/* Foto con fondo ovalado */}
      <div className="flex-shrink-0 relative w-48 h-64 group">
        <div className="absolute -inset-2 bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 rounded-full transform rotate-12 transition-transform duration-700 group-hover:rotate-0 group-hover:scale-105"></div>
        <img
          src="https://storage.googleapis.com/mis-imagenes-web/martin/yo.jpg"
          alt="Kevin Alonso Lozano"
          className="relative w-full h-full object-cover rounded-full border-4 border-white shadow-lg transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Contenido principal */}
      <div className="flex-1 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-500 p-6 rounded-2xl shadow-lg text-white transition-shadow duration-500 hover:shadow-2xl">
        <h1 className="text-4xl font-extrabold mb-2 transition-colors duration-300 hover:text-yellow-300">Kevin Alonso Lozano 👋</h1>
        <p className="mb-4 transition-opacity duration-500 hover:opacity-80">
          Estudiante de Ingeniería de Software (5to semestre). Apasionado por el desarrollo web y la tecnología.
        </p>

        <h2 className="text-2xl font-semibold mb-2">Experiencia y Proyectos</h2>
        <ul className="list-disc list-inside mb-4 space-y-1">
          <li>
            <a href="https://ventamak.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-yellow-200 transition-colors duration-300">
              Ventamak.com
            </a>{' '}
            — Desarrollo front-end y mantenimiento.
          </li>
          <li>
            <a href="https://govenate.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-yellow-200 transition-colors duration-300">
              Govenate.com
            </a>{' '}
            — Implementación de funcionalidades y optimización.
          </li>
          <li>
            <strong>RacoonClass</strong> — Plataforma educativa gamificada creada por mí.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mb-2">Tecnologías</h2>
        <div className="flex flex-wrap items-center space-x-4 mb-6">
          {[
            { icon: <SiHtml5 size={36}/>, name: 'HTML5' },
            { icon: <SiCss3 size={36}/>, name: 'CSS3' },
            { icon: <SiJavascript size={36}/>, name: 'JavaScript' },
            { icon: <SiReact size={36}/>, name: 'React' },
            { icon: <SiMysql size={36}/>, name: 'MySQL' },
            { icon: <SiFirebase size={36}/>, name: 'Firebase' },
            { icon: <FaNodeJs size={36}/>, name: 'Node.js' }
          ].map((tech, i) => (
            <div key={i} className="transition-transform transform hover:scale-125 duration-300">
              {tech.icon}
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-semibold mb-2">Conectemos</h2>
        <div className="flex space-x-6">
          <a href="https://github.com/LordGovenate" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-200 transition-colors duration-300 scale-100 hover:scale-110">
            <FaGithub size={28} />
          </a>
          <a href="https://www.instagram.com/pato_govenate/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-200 transition-colors duration-300 scale-100 hover:scale-110">
            <FaInstagram size={28} />
          </a>
        </div>
      </div>
    </div>
  </motion.section>
);

export default Cv;
