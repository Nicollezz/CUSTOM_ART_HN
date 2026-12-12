import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, X } from "lucide-react";
import { useCotizacion } from "../contexto/CotizacionContext";

const CATEGORIAS = [
  "Todos",
  "Ropa y Textiles",
  "Termos y Tazas",
  "Oficina",
  "Accesorios",
];

const PRODUCTOS_CATALOGO = [
  {
    id: 1,
    slug: "botella-messi",
    nombre: "Botella Messi",
    categoria: "Termos y Tazas",
    tecnica: "Sublimado",
    badgeClass:
      "bg-[#8DA6CC]/75 text-[#FAF9F6] backdrop-blur-sm border border-[#FAF9F6]/50",
    imagen: "/imagenes/botella_messi.jpeg",
  },
  {
    id: 2,
    slug: "camisa-formal-guacamaya",
    nombre: "Camisa Formal Guacamaya",
    categoria: "Ropa y Textiles",
    tecnica: "Bordado",
    badgeClass:
      "bg-[#AAA648]/75 text-[#FAF9F6] backdrop-blur-sm border border-[#FAF9F6]/50",
    imagen: "/imagenes/camisa_formal_guacamaya.jpeg",
  },
  {
    id: 3,
    slug: "camiseta-liturgia",
    nombre: "Camiseta Liturgia",
    categoria: "Ropa y Textiles",
    tecnica: "Sublimado",
    badgeClass:
      "bg-[#8DA6CC]/75 text-[#FAF9F6] backdrop-blur-sm border border-[#FAF9F6]/50",
    imagen: "/imagenes/camiseta_liturgia.jpeg",
  },
  {
    id: 4,
    slug: "camiseta-navidad",
    nombre: "Camiseta Navidad",
    categoria: "Ropa y Textiles",
    tecnica: "Sublimado",
    badgeClass:
      "bg-[#8DA6CC]/75 text-[#FAF9F6] backdrop-blur-sm border border-[#FAF9F6]/50",
    imagen: "/imagenes/camiseta_navidad.jpeg",
  },
  {
    id: 5,
    slug: "camiseta-rayo-mcqueen",
    nombre: "Camiseta Rayo McQueen",
    categoria: "Ropa y Textiles",
    tecnica: "Sublimado",
    badgeClass:
      "bg-[#8DA6CC]/75 text-[#FAF9F6] backdrop-blur-sm border border-[#FAF9F6]/50",
    imagen: "/imagenes/camiseta_rayomcquin.jpeg",
  },
  {
    id: 6,
    slug: "camiseta-snoopy",
    nombre: "Camiseta Snoopy",
    categoria: "Ropa y Textiles",
    tecnica: "Sublimado",
    badgeClass:
      "bg-[#8DA6CC]/75 text-[#FAF9F6] backdrop-blur-sm border border-[#FAF9F6]/50",
    imagen: "/imagenes/camiseta_snoopy.jpeg",
  },
  {
    id: 7,
    slug: "camiseta-spiderman",
    nombre: "Camiseta Spider-Man",
    categoria: "Ropa y Textiles",
    tecnica: "Sublimado",
    badgeClass:
      "bg-[#8DA6CC]/75 text-[#FAF9F6] backdrop-blur-sm border border-[#FAF9F6]/50",
    imagen: "/imagenes/camiseta_spiderman.jpeg",
  },
  {
    id: 8,
    slug: "libreta-snoopy",
    nombre: "Libreta Snoopy",
    categoria: "Oficina",
    tecnica: "Grabado Láser",
    badgeClass:
      "bg-[#DF6D41]/75 text-[#FAF9F6] backdrop-blur-sm border border-[#FAF9F6]/50",
    imagen: "/imagenes/libreta snoopy.jpeg",
  },
  {
    id: 9,
    slug: "llavero-batman",
    nombre: "Llavero Batman",
    categoria: "Accesorios",
    tecnica: "Grabado Láser",
    badgeClass:
      "bg-[#DF6D41]/75 text-[#FAF9F6] backdrop-blur-sm border border-[#FAF9F6]/50",
    imagen: "/imagenes/llaver_batman.jpeg",
  },
  {
    id: 10,
    slug: "mameluco-real-madrid",
    nombre: "Mameluco Real Madrid",
    categoria: "Ropa y Textiles",
    tecnica: "Sublimado",
    badgeClass:
      "bg-[#8DA6CC]/75 text-[#FAF9F6] backdrop-blur-sm border border-[#FAF9F6]/50",
    imagen: "/imagenes/mameluco_realmadrid.jpeg",
  },
  {
    id: 11,
    slug: "pin-hunter",
    nombre: "Pin Hunter",
    categoria: "Accesorios",
    tecnica: "Sublimado",
    badgeClass:
      "bg-[#8DA6CC]/75 text-[#FAF9F6] backdrop-blur-sm border border-[#FAF9F6]/50",
    imagen: "/imagenes/pin_hunter.jpeg",
  },
  {
    id: 12,
    slug: "sudadera-grinch",
    nombre: "Sudadera Grinch",
    categoria: "Ropa y Textiles",
    tecnica: "Sublimado",
    badgeClass:
      "bg-[#8DA6CC]/75 text-[#FAF9F6] backdrop-blur-sm border border-[#FAF9F6]/50",
    imagen: "/imagenes/sudadera_grinch.jpeg",
  },
  {
    id: 13,
    slug: "sudadera-navidad",
    nombre: "Sudadera Navidad",
    categoria: "Ropa y Textiles",
    tecnica: "Sublimado",
    badgeClass:
      "bg-[#8DA6CC]/75 text-[#FAF9F6] backdrop-blur-sm border border-[#FAF9F6]/50",
    imagen: "/imagenes/sudadera_navidad01.jpeg",
  },
  {
    id: 14,
    slug: "sudadera-tortuga",
    nombre: "Sudadera Tortuga",
    categoria: "Ropa y Textiles",
    tecnica: "Sublimado",
    badgeClass:
      "bg-[#8DA6CC]/75 text-[#FAF9F6] backdrop-blur-sm border border-[#FAF9F6]/50",
    imagen: "/imagenes/sudadera_tortuga.jpeg",
  },
  {
    id: 15,
    slug: "taza-olimpia",
    nombre: "Taza Olimpia",
    categoria: "Termos y Tazas",
    tecnica: "Sublimado",
    badgeClass:
      "bg-[#8DA6CC]/75 text-[#FAF9F6] backdrop-blur-sm border border-[#FAF9F6]/50",
    imagen: "/imagenes/taza_olimpia.jpeg",
  },
  {
    id: 16,
    slug: "taza-real-espana",
    nombre: "Taza Real España",
    categoria: "Termos y Tazas",
    tecnica: "Sublimado",
    badgeClass:
      "bg-[#8DA6CC]/75 text-[#FAF9F6] backdrop-blur-sm border border-[#FAF9F6]/50",
    imagen: "/imagenes/taza_realespana.jpeg",
  },
  {
    id: 17,
    slug: "vaso-olimpia",
    nombre: "Vaso Olimpia",
    categoria: "Termos y Tazas",
    tecnica: "Sublimado",
    badgeClass:
      "bg-[#8DA6CC]/75 text-[#FAF9F6] backdrop-blur-sm border border-[#FAF9F6]/50",
    imagen: "/imagenes/vaso_olimpia.jpeg",
  },
];

export function Catalogo({ onAgregarCotizacion }) {
  const [categoriaActiva, setCategoriaActiva] = useState("Todos");
  const [busqueda, setBusqueda] = useState("");
  const [agregadoId, setAgregadoId] = useState(null);
  const contexto = useCotizacion();

  const termino = busqueda.trim().toLowerCase();

  const productosFiltrados = PRODUCTOS_CATALOGO.filter((prod) => {
    const coincideCategoria =
      categoriaActiva === "Todos" || prod.categoria === categoriaActiva;
    const coincideBusqueda =
      !termino ||
      prod.nombre.toLowerCase().includes(termino) ||
      prod.tecnica.toLowerCase().includes(termino) ||
      prod.categoria.toLowerCase().includes(termino);
    return coincideCategoria && coincideBusqueda;
  });

  const manejarCotizar = (producto) => {
    const accionAgregar =
      onAgregarCotizacion || contexto?.agregarProducto || contexto?.addToCart;

    if (accionAgregar) {
      accionAgregar({
        producto: {
          ...producto,
          imagenes: [producto.imagen],
        },
        cantidad: 1,
        talla: producto.categoria === "Ropa y Textiles" ? "M" : "Única",
        tecnica: producto.tecnica,
      });
    }

    setAgregadoId(producto.id);
    setTimeout(() => {
      setAgregadoId((prev) => (prev === producto.id ? null : prev));
    }, 1200);
  };

  return (
    <section className="fondo-anillos-custom min-h-screen pt-12 pb-16 px-6">
      <style>{`
        .fondo-anillos-custom {
          --s: 150px;
          --c1: rgba(247, 216, 154, 0.28);
          --c2: rgba(170, 166, 72, 0.14);
          --_g: var(--c1) 6.1%, var(--c2) 6.4% 18.6%, var(--c1) 18.9% 31.1%,
                var(--c2) 31.4% 43.6%, var(--c1) 43.9% 56.1%, var(--c2) 56.4% 68.6%, transparent 68.9%;
          background-color: #FAF9F6;
          background-image:
            radial-gradient(var(--s) at 100% 0, var(--_g)),
            radial-gradient(var(--s) at 0 0, var(--_g)),
            radial-gradient(var(--s) at 0 100%, var(--_g)),
            radial-gradient(var(--s) at 100% 100%, var(--_g));
          background-size: var(--s) var(--s);
        }
      `}</style>

      <div className="max-w-5xl mx-auto">
        {/* Filtros de categoría */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {CATEGORIAS.map((categoria) => {
            const activa = categoriaActiva === categoria;
            return (
              <button
                key={categoria}
                type="button"
                onClick={() => setCategoriaActiva(categoria)}
                className={`text-xs sm:text-sm font-bold px-5 py-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                  activa
                    ? "bg-[#DF6D41] text-[#FAF9F6] border border-[#DF6D41] shadow-[0_2px_6px_rgba(31,41,55,0.08),0_10px_22px_-2px_rgba(223,109,65,0.38),inset_0_1px_0_rgba(255,255,255,0.28)] -translate-y-0.5"
                    : "bg-white text-[#DF6D41] border border-[#F7D89A] shadow-[0_2px_6px_rgba(31,41,55,0.04),0_8px_18px_-4px_rgba(223,109,65,0.12)] hover:bg-[#F7D89A]/35 hover:border-[#DF6D41]/40 hover:-translate-y-0.5"
                }`}
              >
                {categoria}
              </button>
            );
          })}
        </div>

        {/* Título y buscador */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mt-11 mb-14">
          <div>
            <h1 className="font-['Georgia','Times_New_Roman',serif] text-4xl sm:text-5xl font-bold text-[#DF6D41] tracking-tight drop-shadow-[0_2px_10px_rgba(250,249,246,0.95)]">
              Nuestros Productos
            </h1>
            <div className="w-24 h-1 bg-[#F7D89A] rounded-full mt-3 shadow-[0_2px_8px_rgba(223,109,65,0.25)]" />
          </div>

          <div className="w-full md:w-80 lg:w-96 shrink-0">
            <div className="relative flex items-center">
              <Search
                className="w-4 h-4 text-[#DF6D41] absolute left-4 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar producto o técnica..."
                aria-label="Buscar productos"
                className="w-full bg-white text-[#1F2937] placeholder:text-[#6B7280] text-xs sm:text-sm font-medium pl-10 pr-9 py-2.5 rounded-full border border-[#DF6D41]/45 shadow-[0_2px_6px_rgba(31,41,55,0.04),0_8px_20px_-4px_rgba(223,109,65,0.16)] focus:outline-none focus:border-[#DF6D41] focus:ring-2 focus:ring-[#DF6D41]/25 transition-all duration-200"
              />

              {busqueda && (
                <button
                  type="button"
                  onClick={() => setBusqueda("")}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-3 p-1 text-[#6B7280] hover:text-[#DF6D41] transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        
        {productosFiltrados.length === 0 ? (
          <div className="bg-white/95 border border-[#F7D89A] rounded-[28px] p-8 text-center shadow-[0_10px_26px_rgba(31,41,55,0.06)] max-w-md mx-auto">
            <p className="text-sm font-bold text-[#DF6D41]">
              No encontramos productos con &ldquo;{busqueda}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setBusqueda("");
                setCategoriaActiva("Todos");
              }}
              className="mt-4 bg-[#DF6D41] text-[#FAF9F6] text-xs font-bold px-5 py-2 rounded-full hover:opacity-90 transition cursor-pointer"
            >
              Mostrar todos los productos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {productosFiltrados.map((producto) => {
              const recienAgregado = agregadoId === producto.id;

              return (
                <article
                  key={producto.id}
                  className="group bg-white rounded-[28px] p-4 border border-[#F7D89A]/70 shadow-[0_2px_6px_rgba(31,41,55,0.04),0_12px_28px_rgba(31,41,55,0.08),0_24px_48px_-12px_rgba(223,109,65,0.12)] hover:shadow-[0_4px_10px_rgba(31,41,55,0.05),0_18px_36px_rgba(31,41,55,0.10),0_28px_54px_-10px_rgba(223,109,65,0.18)] hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <Link
                      to={`/producto/${producto.slug}`}
                      className="block relative aspect-square w-full bg-[#FAF9F6] rounded-[20px] overflow-hidden mb-3.5 shadow-inner"
                    >
                      <span
                        className={`absolute top-2.5 left-2.5 z-10 text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm ${producto.badgeClass}`}
                      >
                        {producto.tecnica}
                      </span>

                      <img
                        src={producto.imagen}
                        alt={producto.nombre}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </Link>

                    <div className="text-center px-1">
                      <Link to={`/producto/${producto.slug}`}>
                        <h2 className="font-[gotham-round,Roboto] text-base font-bold text-[#DF6D41] hover:underline leading-snug">
                          {producto.nombre}
                        </h2>
                      </Link>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => manejarCotizar(producto)}
                    className={`mt-3.5 w-full ${
                      recienAgregado
                        ? "bg-[#AAA648] text-[#FAF9F6] shadow-[0_2px_4px_rgba(31,41,55,0.08),0_8px_18px_rgba(170,166,72,0.28),inset_0_1px_0_rgba(255,255,255,0.25)]"
                        : "bg-[#DF6D41] text-[#FAF9F6] shadow-[0_2px_4px_rgba(31,41,55,0.08),0_10px_22px_-2px_rgba(223,109,65,0.34),inset_0_1px_0_rgba(255,255,255,0.25)] hover:shadow-[0_4px_8px_rgba(31,41,55,0.10),0_14px_26px_-2px_rgba(223,109,65,0.44),inset_0_1px_0_rgba(255,255,255,0.30)]"
                    } font-bold text-xs tracking-wider py-2.5 rounded-full hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer`}
                  >
                    {recienAgregado ? "✓ Añadido al carrito" : "Añadir al carrito"}
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
