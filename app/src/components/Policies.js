import React from 'react';
import { motion } from 'framer-motion';

// Animaciones para cada sección
const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 120 } }
};

const Policies = () => (
  <motion.section
    className="max-w-4xl mx-auto mt-16 bg-white rounded-2xl shadow-lg overflow-hidden"
    initial="hidden"
    animate="visible"
    variants={sectionVariants}
  >
    {/* Header */}
    <motion.div
      className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white text-center"
      variants={itemVariants}
    >
      <h1 className="text-4xl font-extrabold mb-2">Políticas de RacoonClass</h1>
      <p className="text-indigo-100">Tu confianza y seguridad son nuestra prioridad</p>
    </motion.div>

    {/* Content */}
    <div className="p-8 space-y-8 text-gray-700">
      {/* Privacidad */}
      <motion.div variants={itemVariants}>
        <h2 className="text-2xl font-semibold mb-3 text-gray-900">Política de Privacidad</h2>
        <p className="mb-2">
          Recopilamos solo la información necesaria para brindarte una experiencia personalizada y segura. Los datos de usuarios
          son cifrados y no serán compartidos con terceros sin tu consentimiento explícito.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>Datos personales mínimos: nombre, correo y progreso de curso.</li>
          <li>Cifrado en tránsito y reposo con TLS y AES-256.</li>
          <li>Acceso restringido y monitoreado internamente.</li>
        </ul>
      </motion.div>

      {/* Términos */}
      <motion.div variants={itemVariants}>
        <h2 className="text-2xl font-semibold mb-3 text-gray-900">Términos de Uso</h2>
        <p className="mb-2">Al usar RacoonClass, aceptas los siguientes términos:</p>
        <ol className="list-decimal list-inside space-y-1">
          <li>Uso educativo y no comercial sin distribución no autorizada.</li>
          <li>No publicar contenido ofensivo o ilícito.</li>
          <li>Prohibida la ingeniería inversa de la plataforma.</li>
        </ol>
      </motion.div>

      {/* Cookies */}
      <motion.div variants={itemVariants}>
        <h2 className="text-2xl font-semibold mb-3 text-gray-900">Política de Cookies</h2>
        <p>
          Utilizamos cookies para mejorar la navegación y personalizar contenidos. Puedes gestionar o desactivar cookies desde tu
          navegador, aunque esto podría afectar algunas funcionalidades.
        </p>
      </motion.div>
    </div>
  </motion.section>
);

export default Policies;
