import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const Breadcrumb = () => {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  const breadcrumbMap = {
    "": "Panel",
    "usuarios": "Usuarios",
    "quizzes": "Quizzes",
    "reportes": "Reportes",
    "admins": "Administradores",
    "configuracion": "Configuración",
    "nuevo-quiz": "Nuevo quiz",
    "editar-quiz": "Editar quiz",
    "perfil": "Perfil"
  };

  return (
    <nav className="breadcrumb">
      <Link to="/" className="breadcrumb-item">
        Panel
      </Link>
      {pathnames.map((value, index) => {
        const last = index === pathnames.length - 1;
        const to = `/${pathnames.slice(0, index + 1).join("/")}`;
        const displayName = breadcrumbMap[value] || value.charAt(0).toUpperCase() + value.slice(1).replace(/-/g, ' ');

        return (
          <React.Fragment key={to}>
            <ChevronRight className="h-4 w-4 breadcrumb-separator" />
            {last ? (
              <span className="font-medium text-foreground">{displayName}</span>
            ) : (
              <Link to={to} className="breadcrumb-item">
                {displayName}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default Breadcrumb;