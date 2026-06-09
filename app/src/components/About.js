import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section className="bg-white py-20 px-6 sm:px-8 lg:px-16">
      <div className="max-w-6xl mx-auto">
        {/* Título */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl font-bold text-violet-500 text-center mb-6"
        >
          Sobre RacoonClass
        </motion.h1>

        {/* Descripción principal */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-lg text-gray-700 text-center max-w-3xl mx-auto mb-12"
        >
          RacoonClass es una plataforma educativa interactiva y divertida para niños, 
          donde cada lección es una aventura. Juega, aprende y crece junto al mapache más sabio del bosque.
        </motion.p>

        {/* Misión y Visión */}
        <div className="grid md:grid-cols-2 gap-10">
          {/* Misión */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="bg-violet-50 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow"
          >
            <h2 className="text-2xl font-bold text-violet-600 mb-3">🎯 Misión</h2>
            <p className="text-gray-700 leading-relaxed">
              Motivar a los niños a descubrir el amor por el aprendizaje mediante 
              herramientas educativas gamificadas, accesibles y visualmente encantadoras.
            </p>
          </motion.div>

          {/* Visión */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="bg-green-50 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow"
          >
            <h2 className="text-2xl font-bold text-green-600 mb-3">🚀 Visión</h2>
            <p className="text-gray-700 leading-relaxed">
              Convertirse en la app educativa favorita de niños en Latinoamérica, 
              promoviendo aprendizaje significativo desde casa o la escuela.
            </p>
          </motion.div>
        </div>

        {/* Imagen decorativa animada */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 flex justify-center"
        >
          <img 
            src="https://storage.googleapis.com/mis-imagenes-web/martin/mapache%20app.png" 
            alt="Mapache RacoonClass"
            className="w-64 md:w-80 rounded-3xl shadow-xl hover:scale-105 transition-transform duration-300"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default About;