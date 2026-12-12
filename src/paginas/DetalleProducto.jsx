import { useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { useCotizacion } from "../contexto/CotizacionContext";

const PRODUCTOS = [
  {
    id: 1,
    slug: "camisa-link",
    nombre: "Camisa Link",
    categoria: "Ropa y Textiles",
    tecnica: "Sublimado",
    imagen: "/imagenes/PHOTO-2026-12-10-08-48-48.jpg",
  },
  {
    id: 2,
    slug: "termo-grabado-laser",
    nombre: "Termo Grabado Láser",
    categoria: "Termos y Tazas",
    tecnica: "Grabado Láser",
    imagen: "/imagenes/PHOTO-2026-12-10-08-49-49.jpg",
  },
  {
    id: 3,
    slug: "taza-personalizada",
    nombre: "Taza Personalizada",
    categoria: "Termos y Tazas",
    tecnica: "Sublimado",
    imagen: "/imagenes/PHOTO-2026-12-10-08-46-56.jpg",
  },
  {
    id: 4,
    slug: "gorra-bordada",
    nombre: "Gorra Bordada",
    categoria: "Ropa y Textiles",
    tecnica: "Bordado",
    imagen: "/imagenes/PHOTO-2026-12-10-08-49-50_1.jpg",
  },
  {
    id: 5,
    slug: "libreta-corporativa",
    nombre: "Libreta Corporativa",
    categoria: "Oficina",
    tecnica: "Grabado Láser",
    imagen: "/imagenes/PHOTO-2026-12-10-08-46-59.jpg",
  },
  {
    id: 6,
    slug: "esfera-temporada",
    nombre: "Esfera de Temporada",
    categoria: "Decoración",
    tecnica: "Grabado Láser",
    imagen: "/imagenes/PHOTO-2026-12-10-08-46-55.jpg",
  },
  {
    id: 7,
    slug: "llavero-custom",
    nombre: "Llavero Personalizado",
    categoria: "Accesorios",
    tecnica: "Grabado Láser",
    imagen: "/imagenes/PHOTO-2026-12-10-08-47-03.jpg",
  },
];

export function DetalleProducto() {
  const { slug } = useParams();
  const { agregarProducto } = useCotizacion();

  const producto = PRODUCTOS.find((p) => p.slug === slug);

  if (!producto) {
    return (
      <section className="min-h-screen bg-fondo-calido flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-canyon mb-4">
            Producto no encontrado
          </h1>

          <Link
            to="/catalogo"
            className="bg-canyon text-white px-6 py-3 rounded-full"
          >
            Volver al catálogo
          </Link>
        </div>
      </section>
    );
  }

  const agregarAlCarrito = () => {
    agregarProducto({
      producto: {
        ...producto,
        imagenes: [producto.imagen],
      },
      cantidad: 1,
      talla:
        producto.categoria === "Ropa y Textiles"
          ? "M"
          : "Única",
      tecnica: producto.tecnica,
    });
  };

  return (
    <section className="min-h-screen bg-fondo-calido py-10 px-6">
      <div className="max-w-5xl mx-auto">

        <Link
          to="/catalogo"
          className="inline-flex items-center gap-2 text-canyon font-semibold mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al catálogo
        </Link>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-buttercream rounded-[32px] p-4">
            <img
              src={producto.imagen}
              alt={producto.nombre}
              className="w-full rounded-[24px] object-cover"
            />
          </div>

          <div className="flex flex-col justify-center">

            <span className="text-sm font-bold text-[#7C782E] mb-2">
              {producto.categoria}
            </span>

            <h1 className="text-4xl font-bold text-canyon mb-4">
              {producto.nombre}
            </h1>

            <p className="text-[#7C782E] mb-4">
              Técnica utilizada:
              <span className="font-bold">
                {" "}
                {producto.tecnica}
              </span>
            </p>

            <p className="text-gray-600 mb-8">
              Producto personalizado elaborado por Custom Art HN.
              Puede solicitar modificaciones, personalización o una
              cotización agregándolo a su carrito.
            </p>

            <button
              onClick={agregarAlCarrito}
              className="bg-canyon text-white font-bold py-3 px-8 rounded-full hover:opacity-90 transition"
            >
              Añadir al carrito
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}