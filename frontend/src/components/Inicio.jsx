
function Inicio() {
  return (
    <section id="inicio" className="presentacion">
      <div className="presentacion-contenido">
        <span className="etiqueta">
          TU TIENDA DE TECNOLOGÍA
        </span>

        <h1>Encuentra tu próximo smartphone</h1>

        <p>
          Descubre celulares de las mejores marcas.
          Conoce sus características y encuentra
          el dispositivo ideal para ti.
        </p>

        <a href="#articulos" className="boton-explorar">
          Explorar teléfonos
        </a>
      </div>

      <div className="presentacion-visual">
        <div className="circulo-visual">
          <span>TECNO</span>
          <strong>PHONE</strong>
          <p>Innovación en tus manos</p>
        </div>
      </div>
    </section>
  );
}

export default Inicio;
