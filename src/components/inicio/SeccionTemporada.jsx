import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";

const PRODUCTOS_TEMPORADA = [
  {
    id: "camiseta-navidad",
    slug: "camiseta-navidad",
    nombre: "Camiseta Navidad",
    imagen: "/imagenes/camiseta_navidad.jpeg",
  },
  {
    id: "sudadera-navidad",
    slug: "sudadera-navidad",
    nombre: "Sudadera Navidad",
    imagen: "/imagenes/sudadera_navidad01.jpeg",
  },
  {
    id: "sudadera-grinch",
    slug: "sudadera-grinch",
    nombre: "Sudadera Grinch",
    imagen: "/imagenes/sudadera_grinch.jpeg",
  },
  {
    id: "esferas-navidenas",
    slug: "esferas-navidenas",
    nombre: "Esferas Navideñas",
    imagen: "/imagenes/Esferas_navidenias.jpeg",
  },
];

const INTERVALO_MS = 2000;

export function SeccionTemporada() {
  const [indiceActual, setIndiceActual] = useState(0);
  const [pausado, setPausado] = useState(false);

  const total = PRODUCTOS_TEMPORADA.length;

  const anterior = () => {
    setIndiceActual((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const siguiente = () => {
    setIndiceActual((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (pausado || total <= 1) return;

    const timer = setInterval(() => {
      setIndiceActual((prev) => (prev === total - 1 ? 0 : prev + 1));
    }, INTERVALO_MS);

    return () => clearInterval(timer);
  }, [pausado, total]);

  const productosVisibles = Array.from({ length: total }, (_, offset) => {
    const idx = (indiceActual + offset) % total;
    return PRODUCTOS_TEMPORADA[idx];
  });

  return (
    <section
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      className="fondo-temporada-sand relative py-14 px-6 overflow-hidden"
    >
      <style>{`
        .fondo-temporada-sand {
          background-color: #EFE5D3;
          background-image:
            radial-gradient(rgba(166, 132, 86, 0.42) 1.5px, transparent 1.5px),
            radial-gradient(rgba(255, 253, 248, 0.85) 1.5px, transparent 1.5px),
            radial-gradient(rgba(223, 109, 65, 0.14) 1.2px, transparent 1.2px),
            linear-gradient(180deg, #F5EDE0 0%, #EADAC2 100%);
          background-size: 16px 16px, 24px 24px, 32px 32px, 100% 100%;
          background-position: 0 0, 8px 12px, 16px 8px, 0 0;
        }
      `}</style>

      <div className="relative z-10 max-w-6xl mx-auto">
        
        <div className="flex items-center justify-between gap-4 mb-8">
          <h2 className="font-['Trebuchet_MS',sans-serif] text-3xl sm:text-4xl md:text-5xl font-bold text-[#DF6D41] tracking-wide drop-shadow-[0_1px_8px_rgba(250,249,246,0.9)]">
            De Temporada
          </h2>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={anterior}
              aria-label="Producto de temporada anterior"
              className="w-10 h-10 rounded-full bg-[#FAF9F6] text-[#DF6D41] flex items-center justify-center shadow-md hover:bg-[#F7D89A] transition cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={siguiente}
              aria-label="Siguiente producto de temporada"
              className="w-10 h-10 rounded-full bg-[#FAF9F6] text-[#DF6D41] flex items-center justify-center shadow-md hover:bg-[#F7D89A] transition cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {productosVisibles.slice(0, 3).map((prod) => (
            <article
              key={prod.id}
              className="bg-[#F7D89A] rounded-[32px] p-5 border border-[#DF6D41]/20 shadow-[0_2px_6px_rgba(31,41,55,0.07),0_14px_30px_rgba(31,41,55,0.14),0_26px_48px_-12px_rgba(223,109,65,0.24)] hover:shadow-[0_4px_10px_rgba(31,41,55,0.09),0_18px_38px_rgba(31,41,55,0.17),0_30px_56px_-10px_rgba(223,109,65,0.28)] flex flex-col items-center text-center transition-all duration-200 hover:-translate-y-1"
            >
              <div className="aspect-square w-full rounded-[24px] overflow-hidden bg-white mb-4 shadow-inner">
                <img
                  src={prod.imagen}
                  alt={prod.nombre}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="font-['Trebuchet_MS',sans-serif] text-xl font-bold text-[#DF6D41] tracking-wide mb-4">
                {prod.nombre}
              </h3>

              <Link
                to={`/producto/${prod.slug}`}
                className="bg-[#DF6D41] text-[#FAF9F6] text-xs font-semibold px-8 py-2.5 rounded-full shadow-sm hover:opacity-90 transition mb-1"
              >
                Ver detalles
              </Link>
            </article>
          ))}
        </div>

        
        <div className="flex items-center justify-center gap-2 mt-7">
          {PRODUCTOS_TEMPORADA.map((prod, idx) => {
            const activo = idx === indiceActual;
            return (
              <button
                key={prod.id}
                type="button"
                onClick={() => setIndiceActual(idx)}
                aria-label={`Ir a ${prod.nombre}`}
                className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                  activo ? "w-7 bg-[#DF6D41]" : "w-2.5 bg-[#DF6D41]/35"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}