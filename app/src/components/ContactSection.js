import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaEnvelope, FaGithub, FaInstagram } from 'react-icons/fa';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    }
  }
};

const itemFromLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 100 } }
};

const itemFromRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 100 } }
};

const ContactSection = () => (
  <motion.section
    className="relative py-16 bg-gray-50 overflow-hidden"
    initial="hidden"
    animate="visible"
    variants={containerVariants}
  >
    {/* Background Waves */}
    <div className="absolute inset-0">
      <svg className="absolute top-0 left-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
        <path fill="#10B981" fillOpacity="1" d="M0,128L48,117.3C96,107,192,85,288,90.7C384,96,480,128,576,144C672,160,768,160,864,144C960,128,1056,96,1152,96C1248,96,1344,128,1392,144L1440,160L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z" />
      </svg>
    </div>

    <div className="relative z-10 max-w-4xl mx-auto bg-white bg-opacity-50 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden">
      <div className="p-8 md:flex md:items-center">
        {/* Left: Text & Buttons */}
        <motion.div variants={itemFromLeft} className="md:w-1/2">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            ¡Conectemos!
          </h2>
          <p className="text-gray-600 mb-6">
            ¿Tienes un proyecto o pregunta? Escríbeme por WhatsApp o correo y platiquemos.
          </p>
          <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
            {/* WhatsApp Button */}
            <a
              href="https://wa.me/5215612399223"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-3 bg-green-500 text-white font-semibold py-3 px-6 rounded-full shadow-lg hover:bg-green-600 transition"
            >
              <FaWhatsapp size={20} />
              <span>WhatsApp</span>
            </a>
            {/* Email Button */}
            <a
              href="mailto:kalonso856@gmail.com"
              className="flex items-center justify-center space-x-3 bg-indigo-500 text-white font-semibold py-3 px-6 rounded-full shadow-lg hover:bg-indigo-600 transition"
            >
              <FaEnvelope size={20} />
              <span>Email</span>
            </a>
          </div>

          {/* Redes Sociales con iconos */}
          <div className="flex items-center space-x-6 mt-6">
            <a
              href="https://github.com/LordGovenate"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-800 hover:text-gray-600"
              aria-label="GitHub"
            >
              <FaGithub size={28} />
            </a>
            <a
              href="https://www.instagram.com/pato_govenate/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-500 hover:text-pink-300"
              aria-label="Instagram"
            >
              <FaInstagram size={28} />
            </a>
          </div>
        </motion.div>

        {/* Right: Decorative Image Background */}
        <motion.div variants={itemFromRight} className="md:w-1/2 mt-8 md:mt-0 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-3xl opacity-50 transform scale-110"></div>
            <img
              src="https://storage.googleapis.com/mis-imagenes-web/martin/yo.jpg"
              alt="Kevin Alonso Lozano"
              className="relative w-48 h-48 rounded-full object-cover shadow-xl"
            />
          </div>
        </motion.div>
      </div>
    </div>
  </motion.section>
);

export default ContactSection;
