import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { CotizacionProvider, useCotizacion } from './contexto/CotizacionContext';
import { BarraNavegacion } from './components/estructura/BarraNavegacion';
import { PiePagina } from './components/estructura/PiePagina';
import { Inicio } from './paginas/Inicio';
import { Catalogo } from './paginas/Catalogo';
import { CarritoCotizacion } from './paginas/CarritoCotizacion';
import { Contacto } from './paginas/Contacto';
import { DetalleProducto } from './paginas/DetalleProducto';
import { Personalizados } from './paginas/Personalizados';



function VistaEnConstruccion({ titulo }) {
  return (
    <div className="min-h-[60vh] bg-[#FAF9F6] flex flex-col items-center justify-center px-6 text-center">
      <div className="bg-[#F7D89A] rounded-[32px] p-10 max-w-md shadow-[0_12px_30px_rgba(31,41,55,0.08)]">
        <h1 className="font-[gotham-round,Roboto] text-2xl font-extrabold text-[#DF6D41] mb-3">
          {titulo}
        </h1>
        <p className="text-sm text-[#7C782E] mb-6">
           no dispobible
        </p>
        <Link
          to="/"
          className="inline-block bg-[#DF6D41] text-[#FAF9F6] font-bold text-xs tracking-wider px-8 py-3 rounded-full hover:opacity-90 transition-opacity"
        >
          VOLVER AL INICIO
        </Link>
      </div>
    </div>
  );
}

function CatalogoConectado() {
  const contexto = useCotizacion();
  const manejarAgregar =
    contexto?.agregarProducto || contexto?.agregarItem || contexto?.addToCart;

  return <Catalogo onAgregarCotizacion={manejarAgregar} />;
}

export default function App() {
  return (
    <CotizacionProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1F2937]">
          <BarraNavegacion />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/catalogo" element={<CatalogoConectado />} />
              <Route path="/personalizados" element={<Personalizados />} />
              <Route
                path="/personalizados"
                element={<VistaEnConstruccion titulo="Área de Personalizados" />}
              />
              <Route
                path="/producto/:slug"
                element={<DetalleProducto />}
              />
              <Route path="/cotizacion" element={<CarritoCotizacion />} />
              <Route path="/carrito" element={<CarritoCotizacion />} />

              <Route path="/contacto" element={<Contacto />} />
            </Routes>
          </main>

          <PiePagina />
        </div>
      </BrowserRouter>
    </CotizacionProvider>
  );
}