import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import { useCotizacion } from "../contexto/CotizacionContext";

const PRODUCTOS_DETALLE = [
  {
    id: 1,
    slug: "botella-messi",
    nombre: "Botella Messi",
    categoria: "Termos y Tazas",
    tecnica: "Sublimado",
    badgeClass:
      "bg-[#8DA6CC]/75 text-[#FAF9F6] backdrop-blur-sm border border-[#FAF9F6]/50",
    imagen: "/imagenes/botella_messi.jpeg",
    tallas: ["Única"],
    descripcion: "Botella personalizada con diseño de Messi para uso diario o deportivo.",
    detalles: {
      material: "Botella apta para sublimación",
      acabado: "Sublimado full color de alta fijación",
      cuidados: "Lavar a mano con esponja suave y evitar remojo prolongado.",
    },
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
    tallas: ["S", "M", "L", "XL"],
    descripcion: "Camisa formal con detalle bordado de guacamaya.",
    detalles: {
      material: "Tela formal / algodón mezcla",
      acabado: "Bordado en hilo con textura y relieve",
      cuidados: "Lavar al revés y planchar a temperatura moderada por el reverso.",
    },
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
    tallas: ["S", "M", "L", "XL"],
    descripcion: "Camiseta pensada para actividades y celebraciones litúrgicas.",
    detalles: {
      material: "Textil cómodo apto para sublimación",
      acabado: "Sublimado nítido de larga duración",
      cuidados: "Lavar al revés con agua fría y secar a la sombra.",
    },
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
    tallas: ["S", "M", "L", "XL"],
    descripcion: "Camiseta de temporada navideña con estampado festivo.",
    detalles: {
      material: "Textil apto para sublimación",
      acabado: "Sublimado full color",
      cuidados: "Lavar al revés con agua fría y no planchar sobre el diseño.",
    },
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
    tallas: ["S", "M", "L", "XL"],
    descripcion: "Camiseta inspirada en Rayo McQueen con colores vivos.",
    detalles: {
      material: "Textil apto para sublimación",
      acabado: "Sublimado de alta definición",
      cuidados: "Lavar al revés con agua fría y evitar secadora caliente.",
    },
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
    tallas: ["S", "M", "L", "XL"],
    descripcion: "Camiseta casual con diseño de Snoopy.",
    detalles: {
      material: "Textil suave apto para sublimación",
      acabado: "Sublimado full color",
      cuidados: "Lavar al revés con agua fría y no usar blanqueador.",
    },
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
    tallas: ["S", "M", "L", "XL"],
    descripcion: "Camiseta temática de Spider-Man para uso diario.",
    detalles: {
      material: "Textil apto para sublimación",
      acabado: "Sublimado resistente",
      cuidados: "Lavar al revés con agua fría y secar a la sombra.",
    },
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
    tallas: ["Única"],
    descripcion: "Libreta práctica para apuntes, clases o trabajo con diseño de Snoopy.",
    detalles: {
      material: "Cubierta apta para grabado láser",
      acabado: "Grabado láser preciso",
      cuidados: "Mantener en lugar seco y limpiar con paño seco.",
    },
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
    tallas: ["Única"],
    descripcion: "Llavero resistente con temática de Batman.",
    detalles: {
      material: "Superficie apta para grabado láser con argolla metálica",
      acabado: "Grabado láser duradero",
      cuidados: "Evitar golpes fuertes y humedad constante.",
    },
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
    tallas: ["0-3M", "3-6M", "6-9M", "9-12M"],
    descripcion: "Mameluco para bebé con diseño del Real Madrid.",
    detalles: {
      material: "Textil suave para bebé apto para sublimación",
      acabado: "Sublimado liso y cómodo",
      cuidados: "Lavar con jabón suave y agua fría; no usar cloro.",
    },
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
    tallas: ["Única"],
    descripcion: "Pin decorativo para mochila, chaqueta o gorra.",
    detalles: {
      material: "Base para pin con broche trasero",
      acabado: "Sublimado a color de acabado brillante",
      cuidados: "Limpiar suavemente con paño seco o ligeramente húmedo.",
    },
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
    tallas: ["S", "M", "L", "XL"],
    descripcion: "Sudadera temática del Grinch para temporada o clima fresco.",
    detalles: {
      material: "Textil abrigador apto para sublimación",
      acabado: "Sublimado full color",
      cuidados: "Lavar al revés con agua fría y secar a la sombra.",
    },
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
    tallas: ["S", "M", "L", "XL"],
    descripcion: "Sudadera navideña cómoda y abrigadora.",
    detalles: {
      material: "Textil apto para sublimación",
      acabado: "Sublimado nítido",
      cuidados: "Lavar al revés con agua fría y no planchar directo.",
    },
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
    tallas: ["S", "M", "L", "XL"],
    descripcion: "Sudadera con diseño de tortuga para un estilo casual.",
    detalles: {
      material: "Textil apto para sublimación",
      acabado: "Sublimado full color",
      cuidados: "Lavar al revés con agua fría y evitar secadora.",
    },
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
    tallas: ["Única"],
    descripcion: "Taza personalizada con diseño del Club Deportivo Olimpia.",
    detalles: {
      material: "Cerámica apta para sublimación",
      acabado: "Sublimado brillante",
      cuidados: "Lavar a mano con esponja suave para cuidar el estampado.",
    },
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
    tallas: ["Única"],
    descripcion: "Taza personalizada con diseño del Real CD España.",
    detalles: {
      material: "Cerámica apta para sublimación",
      acabado: "Sublimado brillante",
      cuidados: "Lavar a mano con esponja suave.",
    },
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
    tallas: ["Única"],
    descripcion: "Vaso temático del Olimpia para bebidas frías o del día a día.",
    detalles: {
      material: "Superficie apta para sublimación",
      acabado: "Sublimado full color",
      cuidados: "Lavar con suavidad a mano y evitar abrasivos.",
    },
  },
];

export function DetalleProducto() {
  const { slug } = useParams();
  const contexto = useCotizacion();

  const producto = PRODUCTOS_DETALLE.find((item) => item.slug === slug);

  const [tallaSeleccionada, setTallaSeleccionada] = useState("M");
  const [cantidad, setCantidad] = useState(1);
  const [nota, setNota] = useState("");
  const [agregado, setAgregado] = useState(false);

  useEffect(() => {
    if (!producto) return;
    const tallas = producto.tallas || ["Única"];
    setTallaSeleccionada(tallas.includes("M") ? "M" : tallas[0]);
    setCantidad(1);
    setNota("");
    setAgregado(false);
  }, [producto]);

  if (!producto) {
    return (
      <section className="min-h-[65vh] bg-[#FAF9F6] py-14 px-6 flex items-center justify-center">
        <div className="bg-white border border-[#F7D89A] rounded-[28px] p-8 max-w-md w-full text-center shadow-[0_12px_28px_rgba(31,41,55,0.07)]">
          <h1 className="font-[gotham-round,Roboto] text-2xl font-bold text-[#DF6D41] mb-2">
            Producto no encontrado
          </h1>
          <p className="text-sm text-[#7C782E] mb-6">
            No encontramos este artículo en el catálogo.
          </p>
          <Link
            to="/catalogo"
            className="inline-block bg-[#DF6D41] text-[#FAF9F6] font-bold text-xs tracking-wider px-6 py-3 rounded-full hover:opacity-90 transition"
          >
            VOLVER AL CATÁLOGO
          </Link>
        </div>
      </section>
    );
  }

  const tallasDisponibles = producto.tallas || ["Única"];
  const mostrarSelectorTalla =
    tallasDisponibles.length > 1 ||
    (tallasDisponibles.length === 1 && tallasDisponibles[0] !== "Única");

  const manejarAgregar = (e) => {
    e.preventDefault();
    const accionAgregar =
      contexto?.agregarProducto || contexto?.agregarItem || contexto?.addToCart;

    if (accionAgregar) {
      accionAgregar({
        producto: {
          ...producto,
          imagenes: [producto.imagen],
        },
        cantidad,
        talla: mostrarSelectorTalla ? tallaSeleccionada : "Única",
        tecnica: producto.tecnica,
        nota: nota.trim(),
      });
    }

    setAgregado(true);
    setTimeout(() => setAgregado(false), 1400);
  };

  return (
    <section className="min-h-screen bg-[#FAF9F6] py-10 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6">
          <Link
            to="/catalogo"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#DF6D41] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver al catálogo
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          <div className="lg:col-span-6 bg-white border border-[#F7D89A]/80 rounded-[28px] p-4 shadow-[0_12px_28px_rgba(31,41,55,0.06)]">
            <div className="relative aspect-square w-full bg-[#FAF9F6] rounded-[20px] overflow-hidden">
              <span
                className={`absolute top-3 left-3 z-10 text-xs font-bold px-3 py-1 rounded-full shadow-sm ${producto.badgeClass}`}
              >
                {producto.tecnica}
              </span>
              <img
                src={producto.imagen}
                alt={producto.nombre}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5">
            <form
              onSubmit={manejarAgregar}
              className="bg-white border border-[#F7D89A]/80 rounded-[28px] p-6 shadow-[0_12px_28px_rgba(31,41,55,0.06)]"
            >
              <span className="inline-block text-xs font-bold text-[#7C782E] bg-[#F7D89A]/60 px-3 py-1 rounded-full mb-2.5">
                {producto.categoria}
              </span>

              <h1 className="font-[gotham-round,Roboto] text-2xl sm:text-3xl font-bold text-[#DF6D41]">
                {producto.nombre}
              </h1>

              {producto.descripcion && (
                <p className="text-sm text-[#1F2937]/80 mt-2">
                  {producto.descripcion}
                </p>
              )}

              {mostrarSelectorTalla && (
                <div className="mt-5">
                  <label className="block text-xs font-bold text-[#1F2937] mb-2">
                    Talla: <span className="text-[#DF6D41]">{tallaSeleccionada}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {tallasDisponibles.map((talla) => {
                      const activa = tallaSeleccionada === talla;
                      return (
                        <button
                          key={talla}
                          type="button"
                          onClick={() => setTallaSeleccionada(talla)}
                          className={`px-4 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                            activa
                              ? "bg-[#DF6D41] text-[#FAF9F6] shadow-sm"
                              : "bg-[#FAF9F6] text-[#1F2937] border border-[#F7D89A] hover:bg-[#F7D89A]/50"
                          }`}
                        >
                          {talla}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-end gap-4">
                <div>
                  <span className="block text-xs font-bold text-[#1F2937] mb-1.5">
                    Cantidad
                  </span>
                  <div className="inline-flex items-center bg-[#FAF9F6] border border-[#F7D89A] rounded-full px-3.5 py-1.5 gap-4">
                    <button
                      type="button"
                      onClick={() => setCantidad((prev) => Math.max(1, prev - 1))}
                      className="text-[#DF6D41] font-bold text-base cursor-pointer"
                    >
                      −
                    </button>
                    <span className="text-sm font-bold text-[#1F2937] min-w-[18px] text-center">
                      {cantidad}
                    </span>
                    <button
                      type="button"
                      onClick={() => setCantidad((prev) => prev + 1)}
                      className="text-[#DF6D41] font-bold text-base cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex-1 min-w-[180px]">
                  <label className="block text-xs font-bold text-[#1F2937] mb-1.5">
                    Nota para cotización (opcional)
                  </label>
                  <input
                    type="text"
                    value={nota}
                    onChange={(e) => setNota(e.target.value)}
                    placeholder="Ej. Detalle o indicación..."
                    className="w-full bg-[#FAF9F6] text-xs sm:text-sm text-[#1F2937] px-4 py-2.5 rounded-full border border-[#F7D89A] focus:outline-none focus:border-[#DF6D41]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className={`mt-6 w-full font-bold text-xs tracking-wider py-3 rounded-full shadow-sm transition cursor-pointer inline-flex items-center justify-center gap-2 ${
                  agregado
                    ? "bg-[#AAA648] text-[#FAF9F6]"
                    : "bg-[#DF6D41] text-[#FAF9F6] hover:opacity-90"
                }`}
              >
                {agregado ? (
                  <>
                    <Check className="w-4 h-4" />
                    Añadido al carrito
                  </>
                ) : (
                  "Añadir al carrito"
                )}
              </button>
            </form>

            {producto.detalles && (
              <div className="bg-white border border-[#F7D89A]/80 rounded-[28px] p-6 shadow-[0_12px_28px_rgba(31,41,55,0.06)]">
                <h2 className="font-[gotham-round,Roboto] text-base font-bold text-[#7C782E] mb-3">
                  Detalles del producto
                </h2>
                <ul className="space-y-2 text-xs sm:text-sm text-[#1F2937]/85">
                  <li>
                    <strong className="text-[#1F2937]">Técnica:</strong>{" "}
                    {producto.tecnica}
                  </li>
                  <li>
                    <strong className="text-[#1F2937]">Material:</strong>{" "}
                    {producto.detalles.material}
                  </li>
                  <li>
                    <strong className="text-[#1F2937]">Acabado:</strong>{" "}
                    {producto.detalles.acabado}
                  </li>
                  <li>
                    <strong className="text-[#1F2937]">Cuidados:</strong>{" "}
                    {producto.detalles.cuidados}
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}