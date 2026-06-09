// DuoNavbar.js
import React from 'react';
import { Link } from 'react-router-dom';

const DuoNavbar = () => {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo – al hacer clic regresa al inicio */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0">
              <span className="text-2xl font-bold text-violet-500 cursor-pointer">
                RacoonClass
              </span>
            </Link>
          </div>
          
          {/* Menú de navegación */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-4">
              <Link
                to="/"
                className="text-black hover:text-purple-500 px-3 py-2 text-sm font-medium">
                Inicio
              </Link>
              <Link to="/subjects"
                className="text-black hover:text-purple-500 px-3 py-2 text-sm font-medium">
                Materias
              </Link>
              <Link to="/Donaciones"
                className="text-black hover:text-purple-500 px-3 py-2 text-sm font-medium">
                Donaciones
              </Link>
            </div>
          </div>
          
          {/* Botón de inicio de sesión */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => window.location.href = "https://app.govenate.com"}
              className="bg-violet-500 hover:bg-violet-600 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors">
              Iniciar sesión
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default DuoNavbar;
