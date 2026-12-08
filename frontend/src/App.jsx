
import { Header } from './components/Header';
import Footer from './components/Footer';

import Inicio from './components/Inicio';
import SobreNosotros from './components/SobreNosotros';
import MisionVision from './components/MisionVision';
import ServiciosProductos from './components/ServiciosProductos';
import ClientesAliados from './components/ClientesAliados';
import Galeria from './components/Galeria';
import Testimonios from './components/Testimonios';
import Contacto from './components/Contacto';
import RedesSociales from './components/RedesSociales';
import AvisoPrivacidad from './components/AvisoPrivacidad';

import Fabricantes from './pages/Fabricantes';
import Articulos from './pages/Articulos';

import './App.css';

function App() {
  return (
    <div>
      <Header />

      <main>
        <Inicio />
        <SobreNosotros />
        <MisionVision />
        <ServiciosProductos />
        <ClientesAliados />
        <Galeria />
        <Testimonios />
        <Contacto />
        <RedesSociales />
        <AvisoPrivacidad />

        <Fabricantes />
        <Articulos />
      </main>

      <Footer />
    </div>
  );
}

export default App;
