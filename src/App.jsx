import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { CotizacionProvider, useCotizacion } from './contexto/CotizacionContext';
import { BarraNavegacion } from './components/estructura/BarraNavegacion';
import { PiePagina } from './components/estructura/PiePagina';
import { Inicio } from './paginas/Inicio';
import { Catalogo } from './paginas/Catalogo';
import { DetalleProducto } from './paginas/DetalleProducto';
import { CarritoCotizacion } from './paginas/CarritoCotizacion';
import { Contacto } from './paginas/Contacto';
import { DetalleProducto } from './paginas/DetalleProducto';
import { Personalizados } from './paginas/Personalizados';

const FONDOS_MODULOS = {
  catalogo: {
    "--s": "150px",
    "--c1": "rgba(247, 216, 154, 0.28)",
    "--c2": "rgba(170, 166, 72, 0.14)",
    "--_g":
      "var(--c1) 6.1%, var(--c2) 6.4% 18.6%, var(--c1) 18.9% 31.1%, var(--c2) 31.4% 43.6%, var(--c1) 43.9% 56.1%, var(--c2) 56.4% 68.6%, transparent 68.9%",
    backgroundColor: "#FAF9F6",
    backgroundImage: [
      "radial-gradient(var(--s) at 100% 0, var(--_g))",
      "radial-gradient(var(--s) at 0 0, var(--_g))",
      "radial-gradient(var(--s) at 0 100%, var(--_g))",
      "radial-gradient(var(--s) at 100% 100%, var(--_g))",
    ].join(", "),
    backgroundSize: "var(--s) var(--s)",
  },
  personalizados: {
    backgroundColor: "#EFE5D3",
    backgroundImage: `
      radial-gradient(rgba(150, 118, 74, 0.26) 1.3px, transparent 1.3px),
      radial-gradient(rgba(255, 253, 248, 0.72) 1.3px, transparent 1.3px),
      linear-gradient(180deg, #F5EDE0 0%, #EADAC2 100%)
    `,
    backgroundSize: "20px 20px, 30px 30px, 100% 100%",
    backgroundPosition: "0 0, 10px 14px, 0 0",
  },
  contacto: {
    backgroundColor: "#FAF9F6",
    backgroundImage: `
      radial-gradient(circle at 12% 16%, rgba(247, 216, 154, 0.48) 0px, rgba(247, 216, 154, 0.48) 125px, transparent 126px),
      radial-gradient(circle at 88% 20%, rgba(141, 166, 204, 0.22) 0px, rgba(141, 166, 204, 0.22) 145px, transparent 146px),
      radial-gradient(circle at 82% 82%, rgba(170, 166, 72, 0.20) 0px, rgba(170, 166, 72, 0.20) 160px, transparent 161px),
      radial-gradient(circle at 18% 78%, rgba(223, 109, 65, 0.10) 0px, rgba(223, 109, 65, 0.10) 130px, transparent 131px),
      linear-gradient(to right, rgba(124, 120, 46, 0.08) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(124, 120, 46, 0.08) 1px, transparent 1px)
    `,
    backgroundSize: "100% 100%, 100% 100%, 100% 100%, 100% 100%, 42px 42px, 42px 42px",
  },
  base: {
    backgroundColor: "#FAF9F6",
  },
};

function obtenerFondoRuta(pathname) {
  if (pathname.startsWith("/catalogo")) return FONDOS_MODULOS.catalogo;
  if (pathname.startsWith("/personalizados")) return FONDOS_MODULOS.personalizados;
  if (pathname.startsWith("/contacto")) return FONDOS_MODULOS.contacto;
  return FONDOS_MODULOS.base;
}

function CatalogoConectado() {
  const contexto = useCotizacion();
  const manejarAgregar =
    contexto?.agregarProducto || contexto?.agregarItem || contexto?.addToCart;

  return <Catalogo onAgregarCotizacion={manejarAgregar} />;
}

function LayoutPrincipal() {
  const { pathname } = useLocation();
  const estiloFondo = obtenerFondoRuta(pathname);

  return (
    <div
      style={estiloFondo}
      className="min-h-screen flex flex-col text-[#1F2937] transition-colors duration-200"
    >
      <BarraNavegacion />

      <main className="flex-1 bg-transparent">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/catalogo" element={<CatalogoConectado />} />
          <Route path="/personalizados" element={<Personalizados />} />
          <Route path="/producto/:slug" element={<DetalleProducto />} />
          <Route path="/cotizacion" element={<CarritoCotizacion />} />
          <Route path="/carrito" element={<CarritoCotizacion />} />
          <Route path="/contacto" element={<Contacto />} />
        </Routes>
      </main>

      <PiePagina />
    </div>
  );
}

export default function App() {
  return (
    <CotizacionProvider>
      <BrowserRouter>
<<<<<<< HEAD
        <LayoutPrincipal />
=======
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
>>>>>>> 4dc6e441d9c33a6c1ab208bb8141f3d2985d36bd
      </BrowserRouter>
    </CotizacionProvider>
  );
}