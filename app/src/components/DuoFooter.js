// DuoFooter.js
import React from 'react';
import { Link } from 'react-router-dom';
// Importamos los íconos de GitHub e Instagram desde react-icons
import { FaGithub, FaInstagram } from 'react-icons/fa';

/**
 * Componente DuoFooter
 * Renderiza el pie de página con enlaces de navegación y redes sociales.
 */
const DuoFooter = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Grid de 4 columnas: RacoonClass, Producto, Soporte, Redes Sociales */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          
          {/* Sección RacoonClass con enlaces internos */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">RacoonClass</h3>
            <ul className="space-y-2">
              {/* Enlace a la sección "Acerca de" */}
              <li>
                <Link
                  to="/about"
                  onClick={() => window.scrollTo(0, 0)}
                  className="hover:text-white"
                >
                  Acerca de
                </Link>
              </li>
              {/* Enlace al CV personal */}
              <li>
                <Link
                  to="/cv"
                  onClick={() => window.scrollTo(0, 0)}
                  className="hover:text-white"
                >
                  Acerca de mí
                </Link>
              </li>
            </ul>
          </div>

          {/* Sección Producto con enlace a Schools */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Producto</h3>
            <ul className="space-y-2">
              {/* Enlace al apartado de escuelas */}
              <li>
                <Link
                  to="/schools"
                  onClick={() => window.scrollTo(0, 0)}
                  className="hover:text-white"
                >
                  Para escuelas
                </Link>
              </li>
            </ul>
          </div>

          {/* Sección Soporte con enlace a ContactSection */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Soporte</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/contact"
                  onClick={() => window.scrollTo(0, 0)}
                  className="hover:text-white"
                >
                  Contacto
                </Link>
              </li>
              <li>
                <Link
                  to="/Policies"
                  onClick={() => window.scrollTo(0, 0)}
                  className="hover:text-white"
                >
                  Políticas
                </Link>
              </li>
            </ul>
          </div>

          {/* Sección de redes sociales */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Síguenos</h3>
            <div className="flex space-x-4">
              {/* Ícono y enlace a GitHub */}
              <a
                href="https://github.com/LordGovenate"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white"
                aria-label="GitHub"
              >
                <FaGithub size={24} />
              </a>
              {/* Ícono y enlace a Instagram */}
              <a
                href="https://www.instagram.com/pato_govenate/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white"
                aria-label="Instagram"
              >
                <FaInstagram size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Línea divisoria y texto de derechos */}
        <div className="mt-12 border-t border-gray-800 pt-8 text-sm text-center">
          <p>© 2025 RacoonClass. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default DuoFooter;