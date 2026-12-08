
function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#102a43",
        color: "white",
        textAlign: "center",
        padding: "30px",
        marginTop: "40px",
        width: "100%"
      }}
    >
      <h2 style={{ color: "#38bdf8" }}>TecnoPhone</h2>

      <p>© {new Date().getFullYear()} TecnoPhone.</p>

      <p>Todos los derechos reservados.</p>

      <p>Tecnología e innovación en teléfonos celulares.</p>
    </footer>
  );
}

export default Footer;
