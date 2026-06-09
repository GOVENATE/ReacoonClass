// Donaciones.jsx
import React from 'react';

export default function Donaciones() {
  return (
    <section className="py-24 bg-gradient-to-b from-pink-100 to-white text-center">
      <div className="max-w-2xl mx-auto px-6">
        <h1 className="text-5xl font-extrabold text-pink-700 mb-6 drop-shadow-sm leading-tight">
          <span role="img" aria-label="heart">💖</span> ¡Apóyanos con una Donación!
        </h1>

        <p className="text-lg text-gray-700 mb-10">
          Tu donación ayuda a crear contenido educativo, juegos y recursos que mejoran la experiencia de aprendizaje en RacoonClass.
        </p>

        <div className="flex justify-center">
          <a
            href="https://www.paypal.com/donate/?hosted_button_id=2PXS6NZYVMKME"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-transform transform hover:scale-105"
          >
            Donar con PayPal
          </a>
        </div>
      </div>
    </section>
  );
}
