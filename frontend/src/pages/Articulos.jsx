
import { useEffect, useState } from 'react';

function Articulos() {
  const [articulos, setArticulos] = useState([]);
  const [fabricantes, setFabricantes] = useState([]);

  const [nombre, setNombre] = useState('');
  const [modelo, setModelo] = useState('');
  const [precio, setPrecio] = useState('');
  const [fabricante_id, setFabricanteId] = useState('');

  const [mensaje, setMensaje] = useState('');
  const [editando, setEditando] = useState(null);

  // ESTADOS DEL BUSCADOR
  const [busqueda, setBusqueda] = useState('');
  const [busquedaAplicada, setBusquedaAplicada] = useState('');

  // CONSULTAR ARTÍCULOS
  const obtenerArticulos = async () => {
    try {
      const respuesta = await fetch(
        'https://tecnophone-m4v7.onrender.com/api/articulos'
      );

      if (!respuesta.ok) {
        throw new Error('Error al consultar artículos');
      }

      const datos = await respuesta.json();
      setArticulos(datos);

    } catch (error) {
      console.error(error);
      setMensaje('Error al consultar artículos');
    }
  };

  // CARGAR ARTÍCULOS Y FABRICANTES
  useEffect(() => {
    let activo = true;

    const cargarDatos = async () => {
      try {
        const [respuestaArticulos, respuestaFabricantes] =
          await Promise.all([
            fetch('https://tecnophone-m4v7.onrender.com/api/articulos'),
            fetch('https://tecnophone-m4v7.onrender.com/api/fabricantes')
          ]);

        if (!respuestaArticulos.ok || !respuestaFabricantes.ok) {
          throw new Error('Error al consultar los datos');
        }

        const datosArticulos = await respuestaArticulos.json();
        const datosFabricantes = await respuestaFabricantes.json();

        if (activo) {
          setArticulos(datosArticulos);
          setFabricantes(datosFabricantes);
        }

      } catch (error) {
        console.error('Error al cargar datos:', error);

        if (activo) {
          setMensaje('Error al consultar los datos');
        }
      }
    };

    cargarDatos();

    return () => {
      activo = false;
    };
  }, []);

  // BUSCAR POR ID O NOMBRE
  const buscarArticulo = () => {
    setBusquedaAplicada(busqueda.trim().toLowerCase());
  };

  // MOSTRAR TODOS
  const mostrarTodos = () => {
    setBusqueda('');
    setBusquedaAplicada('');
  };

  // ELIMINAR ARTÍCULO
  const eliminarArticulo = async (id) => {
    const confirmar = window.confirm(
      '¿Deseas eliminar este artículo?'
    );

    if (!confirmar) return;

    try {
      const respuesta = await fetch(
        `https://tecnophone-m4v7.onrender.com/api/articulos/${id}`,
        {
          method: 'DELETE'
        }
      );

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          resultado.mensaje || 'Error al eliminar artículo'
        );
      }

      setMensaje(
        resultado.mensaje || 'Artículo eliminado correctamente'
      );

      await obtenerArticulos();

    } catch (error) {
      setMensaje(error.message);
    }
  };

  // EDITAR ARTÍCULO
  const editarArticulo = (articulo) => {
    setEditando(articulo.id);
    setNombre(articulo.nombre);
    setModelo(articulo.modelo);
    setPrecio(articulo.precio);
    setFabricanteId(articulo.fabricante_id);
  };

  // CANCELAR EDICIÓN
  const cancelarEdicion = () => {
    setEditando(null);
    setNombre('');
    setModelo('');
    setPrecio('');
    setFabricanteId('');
  };

  // REGISTRAR Y ACTUALIZAR ARTÍCULO
  const registrarArticulo = async (e) => {
    e.preventDefault();

    try {
      const respuesta = await fetch(
        editando
          ? `https://tecnophone-m4v7.onrender.com/api/articulos/${editando}`
          : 'https://tecnophone-m4v7.onrender.com/api/articulos',
        {
          method: editando ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            nombre,
            modelo,
            precio: Number(precio),
            fabricante_id: Number(fabricante_id)
          })
        }
      );

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          resultado.mensaje || 'Error al registrar artículo'
        );
      }

      setMensaje(
        resultado.mensaje || 'Operación realizada correctamente'
      );

      cancelarEdicion();
      await obtenerArticulos();

    } catch (error) {
      setMensaje(error.message);
    }
  };

  // FILTRAR POR ID O NOMBRE
  const articulosFiltrados = articulos.filter((articulo) => {
    const id = String(articulo.id).toLowerCase();
    const nombreArticulo = String(articulo.nombre).toLowerCase();
    const textoBusqueda = busquedaAplicada;

    return (
      id.includes(textoBusqueda) ||
      nombreArticulo.includes(textoBusqueda)
    );
  });

  return (
    <section id="articulos">

      <h2>CRUD ARTÍCULOS</h2>

      {/* FORMULARIO */}
      <form onSubmit={registrarArticulo}>

        <input
          type="text"
          placeholder="Nombre del artículo"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Modelo"
          value={modelo}
          onChange={(e) => setModelo(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Precio"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
          min="0.01"
          step="0.01"
          required
        />

        <select
          value={fabricante_id}
          onChange={(e) => setFabricanteId(e.target.value)}
          required
        >
          <option value="">Selecciona un fabricante</option>

          {fabricantes.map((fabricante) => (
            <option
              key={fabricante.id}
              value={fabricante.id}
            >
              {fabricante.nombre}
            </option>
          ))}
        </select>

        <button type="submit">
          {editando ? 'Guardar cambios' : 'Registrar artículo'}
        </button>

        {editando && (
          <button
            type="button"
            onClick={cancelarEdicion}
          >
            Cancelar edición
          </button>
        )}

      </form>

      {mensaje && <p>{mensaje}</p>}

      <h3>Artículos registrados</h3>

      {/* BUSCADOR POR ID O NOMBRE */}
      <div className="buscador-articulos">

        <input
          type="text"
          placeholder="Escribe el ID o nombre del artículo..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              buscarArticulo();
            }
          }}
        />

        <button
          type="button"
          onClick={buscarArticulo}
        >
          Buscar
        </button>

        <button
          type="button"
          onClick={mostrarTodos}
        >
          Mostrar todos
        </button>

      </div>

      {/* TABLA */}
      <table border="1">

        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Modelo</th>
            <th>Precio</th>
            <th>Fabricante</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>

          {articulosFiltrados.length > 0 ? (
            articulosFiltrados.map((articulo) => (

              <tr key={articulo.id}>
                <td>{articulo.id}</td>
                <td>{articulo.nombre}</td>
                <td>{articulo.modelo}</td>
                <td>${articulo.precio}</td>

                <td>
                  {fabricantes.find(
                    (f) =>
                      Number(f.id) === Number(articulo.fabricante_id)
                  )?.nombre || 'Sin fabricante'}
                </td>

                <td>
                  <button
                    type="button"
                    onClick={() => editarArticulo(articulo)}
                  >
                    Editar
                  </button>

                  <button
                    type="button"
                    onClick={() => eliminarArticulo(articulo.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>

            ))
          ) : (
            <tr>
              <td colSpan="6">
                No se encontraron artículos.
              </td>
            </tr>
          )}

        </tbody>

      </table>

    </section>
  );
}

export default Articulos;
