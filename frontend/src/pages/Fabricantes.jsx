
import { useEffect, useState } from 'react';

function Fabricantes() {
  const [fabricantes, setFabricantes] = useState([]);

  const [nombre, setNombre] = useState('');
  const [pais, setPais] = useState('');
  const [descripcion, setDescripcion] = useState('');

  const [mensaje, setMensaje] = useState('');
  const [editando, setEditando] = useState(null);

  // ESTADOS DEL BUSCADOR
  const [busqueda, setBusqueda] = useState('');
  const [busquedaAplicada, setBusquedaAplicada] = useState('');

  // CONSULTAR FABRICANTES
  const obtenerFabricantes = async () => {
    try {
      const respuesta = await fetch(
        'https://tecnophone-m4v7.onrender.com/api/fabricantes'
      );

      if (!respuesta.ok) {
        throw new Error('Error al consultar fabricantes');
      }

      const datos = await respuesta.json();
      setFabricantes(datos);

    } catch (error) {
      console.error(error);
      setMensaje('Error al consultar fabricantes');
    }
  };

  // CARGAR FABRICANTES
  useEffect(() => {
    obtenerFabricantes();
  }, []);

  // BUSCAR POR ID O NOMBRE
  const buscarFabricante = () => {
    setBusquedaAplicada(busqueda.trim().toLowerCase());
  };

  // MOSTRAR TODOS
  const mostrarTodos = () => {
    setBusqueda('');
    setBusquedaAplicada('');
  };

  // REGISTRAR FABRICANTE
  const registrarFabricante = async (e) => {
    e.preventDefault();

    try {
      const respuesta = await fetch(
        'https://tecnophone-m4v7.onrender.com/api/fabricantes',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            nombre,
            pais,
            descripcion
          })
        }
      );

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          resultado.mensaje || 'Error al registrar'
        );
      }

      setMensaje(
        resultado.mensaje || 'Fabricante registrado correctamente'
      );

      cancelarEdicion();
      await obtenerFabricantes();

    } catch (error) {
      setMensaje(error.message);
    }
  };

  // MODIFICAR FABRICANTE
  const modificarFabricante = async (e) => {
    e.preventDefault();

    try {
      const respuesta = await fetch(
        `https://tecnophone-m4v7.onrender.com/api/fabricantes/${editando}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            nombre,
            pais,
            descripcion
          })
        }
      );

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          resultado.mensaje || 'Error al modificar'
        );
      }

      setMensaje(
        resultado.mensaje || 'Fabricante modificado correctamente'
      );

      cancelarEdicion();
      await obtenerFabricantes();

    } catch (error) {
      setMensaje(error.message);
    }
  };

  // CANCELAR EDICIÓN
  const cancelarEdicion = () => {
    setEditando(null);
    setNombre('');
    setPais('');
    setDescripcion('');
  };

  // ELIMINAR FABRICANTE
  const eliminarFabricante = async (id) => {
    if (!window.confirm('¿Deseas eliminar este fabricante?')) {
      return;
    }

    try {
      const respuesta = await fetch(
        `https://tecnophone-m4v7.onrender.com/api/fabricantes/${id}`,
        {
          method: 'DELETE'
        }
      );

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          resultado.mensaje || 'Error al eliminar'
        );
      }

      setMensaje(
        resultado.mensaje || 'Fabricante eliminado correctamente'
      );

      await obtenerFabricantes();

    } catch (error) {
      setMensaje(error.message);
    }
  };

  // FILTRAR POR ID O NOMBRE
  const fabricantesFiltrados = fabricantes.filter((fabricante) => {
    const id = String(fabricante.id).toLowerCase();
    const nombreFabricante = String(fabricante.nombre).toLowerCase();

    return (
      id.includes(busquedaAplicada) ||
      nombreFabricante.includes(busquedaAplicada)
    );
  });

  return (
    <section id="fabricantes">

      <h2>CRUD FABRICANTES</h2>

      {/* FORMULARIO */}
      <form
        onSubmit={
          editando
            ? modificarFabricante
            : registrarFabricante
        }
      >

        <input
          type="text"
          placeholder="Nombre del fabricante"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="País"
          value={pais}
          onChange={(e) => setPais(e.target.value)}
        />

        <textarea
          placeholder="Descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
        />

        <button type="submit">
          {editando
            ? 'Guardar cambios'
            : 'Registrar fabricante'}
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

      <h3>Fabricantes registrados</h3>

      {/* BUSCADOR */}
      <div className="buscador-articulos">

        <input
          type="text"
          placeholder="Buscar por ID o nombre del fabricante..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              buscarFabricante();
            }
          }}
        />

        <button
          type="button"
          onClick={buscarFabricante}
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
            <th>País</th>
            <th>Descripción</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>

          {fabricantesFiltrados.length > 0 ? (
            fabricantesFiltrados.map((fabricante) => (

              <tr key={fabricante.id}>
                <td>{fabricante.id}</td>
                <td>{fabricante.nombre}</td>
                <td>{fabricante.pais}</td>
                <td>{fabricante.descripcion}</td>

                <td>
                  <button
                    type="button"
                    onClick={() => {
                      setEditando(fabricante.id);
                      setNombre(fabricante.nombre);
                      setPais(fabricante.pais || '');
                      setDescripcion(
                        fabricante.descripcion || ''
                      );
                    }}
                  >
                    Editar
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      eliminarFabricante(fabricante.id)
                    }
                  >
                    Eliminar
                  </button>
                </td>
              </tr>

            ))
          ) : (
            <tr>
              <td colSpan="5">
                No se encontraron fabricantes.
              </td>
            </tr>
          )}

        </tbody>

      </table>

    </section>
  );
}

export default Fabricantes;
