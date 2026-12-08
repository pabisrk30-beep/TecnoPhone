
function Galeria() {
  return (
    <section id="galeria" className="seccion-informativa">
      <h2>Galería de productos</h2>

      <p>
        Conoce algunos de los teléfonos celulares
        que forman parte de nuestro catálogo TecnoPhone.
      </p>

      <div className="contenedor-galeria">
        <div className="elemento-galeria">
          <img
            src="https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500"
            alt="Teléfono inteligente"
          />
          <h3>Smartphones</h3>
          <p>Innovación y tecnología.</p>
        </div>

        <div className="elemento-galeria">
          <img
            src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
            alt="Teléfono celular moderno"
          />
          <h3>Diseño moderno</h3>
          <p>Diseño y rendimiento.</p>
        </div>

        <div className="elemento-galeria">
          <img
            src="https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500"
            alt="Smartphone de pantalla táctil"
          />
          <h3>Tecnología móvil</h3>
          <p>Opciones para diferentes necesidades.</p>
        </div>
      </div>


<div className="contenedor-video">
  <h3>Conoce más sobre la tecnología móvil</h3>

  <p>
    Descubre la evolución de los teléfonos celulares.
  </p>

  <iframe
    width="100%"
    height="400"
    src="https://www.youtube.com/embed/ls_7VpwBpAY"
    title="Historia de los dispositivos móviles"
    allowFullScreen
  ></iframe>
</div>


<div className="contenedor-mapa">
  <h3>Encuentra nuestra tienda</h3>

  <p>
    Consulta la ubicación de TecnoPhone en el Estado de México.
  </p>

  <iframe
    src="https://www.google.com/maps?q=Estado%20de%20M%C3%A9xico&output=embed"
    width="100%"
    height="400"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    title="Mapa del Estado de México"
  ></iframe>
</div>


    </section>
  );
}

export default Galeria;
