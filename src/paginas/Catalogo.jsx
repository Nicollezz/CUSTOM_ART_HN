import { useState } from "react";
import { Link } from "react-router-dom";
import { useCotizacion } from "../contexto/CotizacionContext";

const CATEGORIAS = [
  "Todos",
  "Ropa y Textiles",
  "Termos y Tazas",
  "Oficina",
  "Decoración",
  "Accesorios",
];

const PRODUCTOS_CATALOGO = [
  {
    id: 1,
    slug: "camisa-link",
    nombre: "Camisa Link",
    categoria: "Ropa y Textiles",
    tecnica: "Sublimado",
    badgeClass:
      "bg-[#8DA6CC]/70 text-[#FAF9F6] backdrop-blur-sm border border-[#FAF9F6]/45",
    botonClass: "bg-[#DF6D41] text-[#FAF9F6]",
    imagen:
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    slug: "termo-grabado-laser",
    nombre: "Termo Grabado Láser",
    categoria: "Termos y Tazas",
    tecnica: "Grabado Láser",
    badgeClass:
      "bg-[#DF6D41]/70 text-[#FAF9F6] backdrop-blur-sm border border-[#FAF9F6]/45",
    botonClass: "bg-[#DF6D41] text-[#FAF9F6]",
    imagen:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    slug: "taza-personalizada",
    nombre: "Taza Personalizada",
    categoria: "Termos y Tazas",
    tecnica: "Sublimado",
    badgeClass:
      "bg-[#8DA6CC]/70 text-[#FAF9F6] backdrop-blur-sm border border-[#FAF9F6]/45",
    botonClass: "bg-[#DF6D41] text-[#FAF9F6]",
    imagen:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    slug: "gorra-bordada",
    nombre: "Gorra Bordada",
    categoria: "Ropa y Textiles",
    tecnica: "Bordado",
    badgeClass:
      "bg-[#AAA648]/70 text-[#FAF9F6] backdrop-blur-sm border border-[#FAF9F6]/45",
    botonClass: "bg-[#DF6D41] text-[#FAF9F6]",
    imagen:
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    slug: "libreta-corporativa",
    nombre: "Libreta Corporativa",
    categoria: "Oficina",
    tecnica: "Grabado Láser",
    badgeClass:
      "bg-[#DF6D41]/70 text-[#FAF9F6] backdrop-blur-sm border border-[#FAF9F6]/45",
    botonClass: "bg-[#DF6D41] text-[#FAF9F6]",
    imagen:
      "https://tse4.mm.bing.net/th/id/OIP.8tpsbStacAhHNQvIx2k71wAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 6,
    slug: "esfera-temporada",
    nombre: "Esfera de Temporada",
    categoria: "Decoración",
    tecnica: "Grabado Láser",
    badgeClass:
      "bg-[#DF6D41]/70 text-[#FAF9F6] backdrop-blur-sm border border-[#FAF9F6]/45",
    botonClass: "bg-[#DF6D41] text-[#FAF9F6]",
    imagen:
      "https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 7,
    slug: "llavero-custom",
    nombre: "Llavero Personalizado",
    categoria: "Accesorios",
    tecnica: "Grabado Láser",
    badgeClass:
      "bg-[#DF6D41]/70 text-[#FAF9F6] backdrop-blur-sm border border-[#FAF9F6]/45",
    botonClass: "bg-[#DF6D41] text-[#FAF9F6]",
    imagen:
      "https://conseki.cl/wp-content/uploads/2022/01/llavero-acrilico-laser-2.jpg",
  },
];

export function Catalogo({ onAgregarCotizacion }) {
  const [categoriaActiva, setCategoriaActiva] = useState("Todos");
  const [agregadoId, setAgregadoId] = useState(null);
  const contexto = useCotizacion();

  const productosFiltrados =
    categoriaActiva === "Todos"
      ? PRODUCTOS_CATALOGO
      : PRODUCTOS_CATALOGO.filter((prod) => prod.categoria === categoriaActiva);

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
    <section className="min-h-screen bg-[#FAF9F6] py-10 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Encabezado limpio sobre fondo cálido */}
        <div className="text-center mb-8">
          <h1 className="font-[gotham-round, Roboto] text-3xl sm:text-xl font-bold text-[#7C782E]">
            Explora nuestras opciones y agrégalas a tu solicitud de cotización.
          </h1>
        </div>

        {/* Filtros por categoría con contraste cálido */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-9">
          {CATEGORIAS.map((categoria) => {
            const activa = categoriaActiva === categoria;
            return (
              <button
                key={categoria}
                type="button"
                onClick={() => setCategoriaActiva(categoria)}
                className={`text-xs sm:text-sm font-semibold px-4 py-2 rounded-full transition cursor-pointer ${
                  activa
                    ? "bg-[#DF6D41] text-[#FAF9F6] shadow-[0_6px_16px_rgba(223,109,65,0.25)]"
                    : "bg-[#F7D89A]/55 text-[#DF6D41] hover:bg-[#F7D89A]"
                }`}
              >
                {categoria}
              </button>
            );
          })}
        </div>

        {/* Cuadrícula de productos alineada con el ancho del Inicio (max-w-5xl) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {productosFiltrados.map((producto) => {
            const recienAgregado = agregadoId === producto.id;

            return (
              <article
                key={producto.id}
                className="bg-[#F7D89A] rounded-[28px] p-4 shadow-[0_10px_24px_rgba(31,41,55,0.07)] flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
              >
                <div>
                  <Link
                    to={`/producto/${producto.slug}`}
                    className="block relative aspect-square w-full bg-[#FAF9F6] rounded-[20px] overflow-hidden mb-3.5"
                  >
                    <span
                      className={`absolute top-2.5 left-2.5 z-10 text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm ${producto.badgeClass}`}
                    >
                      {producto.tecnica}
                    </span>
                    <img
                      src={producto.imagen}
                      alt={producto.nombre}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </Link>

                  <div className="text-center px-1">
                    <Link to={`/producto/${producto.slug}`}>
                      <h2 className="font-[gotham-round, Roboto] text-base font-bold text-[#DF6D41] hover:underline leading-snug">
                        {producto.nombre}
                      </h2>
                    </Link>
                    <p className="text-xs text-[#7C782E] font-medium mt-1">
                      {producto.categoria}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => manejarCotizar(producto)}
                  className={`mt-4 w-full ${
                    recienAgregado
                      ? "bg-[#AAA648] text-[#FAF9F6]"
                      : producto.botonClass
                  } font-bold text-xs tracking-wider py-2.5 rounded-full shadow-sm hover:opacity-90 transition cursor-pointer`}
                >
                  {recienAgregado ? "✓ Añadido al carrito" : "Añadir al carrito"}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}