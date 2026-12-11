import { Link } from "react-router-dom";

const PRODUCTOS_TEMPORADA = [
  {
    id: "kit-termo-taza",
    slug: "kit-termo-taza",
    nombre: "Kit Termo y Taza",
    imagen:
      "https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "esferas-navidenas",
    slug: "esferas-navidenas",
    nombre: "Esferas Navideñas",
    imagen:
      "https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "kit-ejecutivo",
    slug: "kit-ejecutivo",
    nombre: "Kit ejecutivo",
    imagen:
      "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=600&q=80",
  },
];

export function SeccionTemporada() {
  return (
    <section className="relative bg-[#FAF9F6] py-10 px-6 overflow-hidden">
      {/* Franja superior izquierda en Olive Grove */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 w-full md:w-[82%] h-[68%] bg-[#AAA648] rounded-br-[40px] pointer-events-none"
      />


      <div className="relative z-10 max-w-5xl mx-auto">
        <h2 className="font-['gotham-round, Roboto] text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#F7D89A] tracking-wide mb-4">
          De Temporada
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRODUCTOS_TEMPORADA.map((prod) => (
            <article
              key={prod.id}
              className="bg-[#F7D89A] rounded-[32px] p-5 shadow-[0_12px_28px_rgba(31,41,55,0.08)] flex flex-col items-center text-center transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="aspect-square w-full rounded-[24px] overflow-hidden bg-white mb-4">
                <img
                  src={prod.imagen}
                  alt={prod.nombre}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="font-[gotham-round, Roboto] text-xl font-bold text-[#DF6D41] tracking-wide mb-4">
                {prod.nombre}
              </h3>

              <Link
                to={`/catalogo/${prod.slug}`}
                className="bg-[#DF6D41] text-[#FAF9F6] text-xs font-semibold px-8 py-2.5 rounded-full shadow-sm hover:opacity-90 transition mb-1"
              >
                Ver detalles
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}