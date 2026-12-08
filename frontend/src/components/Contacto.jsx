
import { useState } from 'react';

function Contacto() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [estado, setEstado] = useState('');
  const [enviando, setEnviando] = useState(false);

  const enviarMensaje = async (e) => {
    e.preventDefault();

    setEnviando(true);
    setEstado('');

    const datos = new FormData();
    datos.append('nombre', nombre);
    datos.append('email', correo);
    datos.append('mensaje', mensaje);

    try {
      const respuesta = await fetch(
        'https://formspree.io/f/mwlbenzj',
        {
          method: 'POST',
          body: datos,
          headers: {
            Accept: 'application/json'
          }
        }
      );

      if (respuesta.ok) {
        setEstado('exito');
        setNombre('');
        setCorreo('');
        setMensaje('');
      } else {
        setEstado('error');
      }
    } catch (error) {
      setEstado('error');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section id="contacto" className="seccion-informativa">
      <h2>Contacto</h2>

      <p>
        ¿Tienes dudas sobre nuestros productos?
        Escríbenos y nos pondremos en contacto contigo.
      </p>

      <form onSubmit={enviarMensaje}>
        <input
          type="text"
          name="nombre"
          placeholder="Nombre completo"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Correo electrónico"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          required
        />

        <textarea
          name="mensaje"
          placeholder="Escribe tu mensaje"
          rows="5"
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          required
        ></textarea>

        <button type="submit" disabled={enviando}>
          {enviando ? 'Enviando...' : 'Enviar mensaje'}
        </button>
      </form>

      {estado === 'exito' && (
        <p className="mensaje-exito">
          ¡Mensaje enviado correctamente!
        </p>
      )}

      {estado === 'error' && (
        <p className="mensaje-error">
          No se pudo enviar el mensaje. Inténtalo nuevamente.
        </p>
      )}
    </section>
  );
}

export default Contacto;
