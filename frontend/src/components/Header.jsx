
import { useState } from "react";

export function Header() {
  const [menuAdministracion, setMenuAdministracion] = useState(false);

  return (
    <header className="encabezado-principal">

      <div className="marca">
        <div className="logo-tecnophone">
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="6" y="2" width="12" height="20" rx="2"
              stroke="currentColor" strokeWidth="2" />
            <path d="M10 5h4M10 19h4"
              stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>
        <h1>TecnoPhone</h1>
      </div>

      <nav className="navegacion">
        <a href="#inicio">Inicio</a>
        <a href="#nosotros">Sobre nosotros</a>
        <a href="#mision-vision">Misión y Visión</a>
        <a href="#servicios-productos">Servicios y Productos</a>
        <a href="#clientes-aliados">Clientes y Aliados</a>
        <a href="#galeria">Galería</a>
        <a href="#testimonios">Testimonios</a>
        <a href="#contacto">Contacto</a>
        <a href="#redes-sociales">Redes Sociales</a>
        <a href="#aviso-privacidad">Aviso de Privacidad</a>

        <div className="menu-administracion">
          <button
            type="button"
            onClick={() => setMenuAdministracion(!menuAdministracion)}
            aria-expanded={menuAdministracion}
          >
            Administración ▾
          </button>

          {menuAdministracion && (
            <div className="submenu-administracion">
              <a href="#fabricantes">Fabricantes</a>
              <a href="#articulos">Artículos</a>
            </div>
          )}
        </div>
      </nav>

    </header>
  );
}
