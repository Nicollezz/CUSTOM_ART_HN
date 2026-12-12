import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Trash2, ShoppingBag, ArrowLeft, MessageCircle } from "lucide-react";
import { useCotizacion } from "../contexto/CotizacionContext";

const FONDO_CARRITO_BONITO = {
  backgroundColor: "#FAF9F6",
  backgroundImage: `
    radial-gradient(circle at 12% 14%, rgba(247, 216, 154, 0.45) 0px, rgba(247, 216, 154, 0.45) 120px, transparent 121px),
    radial-gradient(circle at 88% 22%, rgba(170, 166, 72, 0.18) 0px, rgba(170, 166, 72, 0.18) 140px, transparent 141px),
    radial-gradient(circle at 84% 84%, rgba(141, 166, 204, 0.20) 0px, rgba(141, 166, 204, 0.20) 150px, transparent 151px),
    linear-gradient(to right, rgba(124, 120, 46, 0.07) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(124, 120, 46, 0.07) 1px, transparent 1px)
  `,
  backgroundSize: "100% 100%, 100% 100%, 100% 100%, 40px 40px, 40px 40px",
};

const TALLAS_CAMISA = ["XS", "S", "M", "L", "XL", "XXL"];
const IMAGEN_RESPALDO_DEFAULT = "/imagenes/botella_messi.jpeg";

function obtenerRespaldoPorNombre(nombre = "") {
  const texto = nombre.toLowerCase();
  if (texto.includes("termo") || texto.includes("botella")) {
    return "/imagenes/botella_messi.jpeg";
  }
  if (texto.includes("taza") || texto.includes("vaso")) {
    return "/imagenes/PHOTO-2026-12-10-08-46-56.jpg";
  }
  if (texto.includes("libreta")) {
    return "/imagenes/libreta snoopy.jpeg";
  }
  if (texto.includes("llavero")) {
    return "/imagenes/llaver_batman.jpeg";
  }
  if (
    texto.includes("camisa") ||
    texto.includes("camiseta") ||
    texto.includes("sudadera") ||
    texto.includes("mameluco")
  ) {
    return "/imagenes/camisa_formal_guacamaya.jpeg";
  }
  return IMAGEN_RESPALDO_DEFAULT;
}

function MiniaturaProducto({ srcSubida, nombre }) {
  const respaldo = obtenerRespaldoPorNombre(nombre);
  const [srcActual, setSrcActual] = useState(srcSubida || respaldo);

  useEffect(() => {
    setSrcActual(srcSubida || respaldo);
  }, [srcSubida, respaldo]);

  return (
    <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 bg-[#FAF9F6] rounded-[18px] overflow-hidden border border-[#F7D89A]/60 flex items-center justify-center">
      <img
        src={srcActual}
        alt={nombre}
        onError={() => {
          if (srcActual !== respaldo) {
            setSrcActual(respaldo);
          }
        }}
        className="w-full h-full object-cover"
      />
    </div>
  );
}

export function CarritoCotizacion() {
  const {
    items,
    totalUnidades,
    actualizarCantidad,
    actualizarTalla,
    eliminarProducto,
    limpiarCotizacion,
  } = useCotizacion();

  const generarEnlaceWhatsApp = () => {
    const numeroWhatsApp = "50495635597";

    const listaProductos = items
      .map((item, idx) => {
        const tallaTexto =
          item.talla && item.talla !== "Única" ? ` · Talla: ${item.talla}` : "";
        const detalles =
          item.producto?.categoria === "Personalizados"
            ? `\n   Color: ${item.color?.nombre || "No especificado"}\n   ${item.notaOArchivo || ""}`
            : "";
        return `${idx + 1}. *${item.producto.nombre}* (${item.cantidad} ${
          item.cantidad === 1 ? "unidad" : "unidades"
        }) - Técnica: ${item.tecnica}${tallaTexto}${detalles}`;
      })
      .join("\n");

    const mensaje = `Hola *CUSTOM ART*, me gustaría cotizar los siguientes artículos:\n\n${listaProductos}\n\n*Total de unidades:* ${totalUnidades}`;

    return `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;
  };

  return (
    <section
      style={FONDO_CARRITO_BONITO}
      className="relative min-h-screen py-10 px-6 overflow-hidden"
    >
      
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 -left-10 w-40 h-40 rounded-[36px] rotate-12 bg-[#F7D89A]/50 border border-[#DF6D41]/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 right-[7%] w-28 h-28 rounded-full bg-[#AAA648]/20 border border-[#AAA648]/30"
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        {/* Encabezado */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-[gotham-round,Roboto] text-2xl sm:text-3xl font-bold text-[#DF6D41]">
              Tu Solicitud de Cotización
            </h1>
            <p className="text-xs sm:text-sm text-[#7C782E] font-medium mt-1">
              Ajusta las cantidades (1 o varias unidades) y envíanos tu lista por WhatsApp.
            </p>
          </div>

          <Link
            to="/catalogo"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#DF6D41] hover:opacity-75 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Seguir agregando
          </Link>
        </div>

        {/* Estado vacío */}
        {items.length === 0 ? (
          <div className="bg-[#F7D89A] rounded-[32px] p-12 text-center shadow-[0_10px_24px_rgba(31,41,55,0.07)] max-w-lg mx-auto my-8">
            <ShoppingBag className="w-12 h-12 text-[#DF6D41] mx-auto mb-3 opacity-85" />
            <h2 className="font-[gotham-round,Roboto] text-xl font-bold text-[#DF6D41] mb-2">
              Aún no tienes artículos en tu lista
            </h2>
            <p className="text-xs sm:text-sm text-[#7C782E] mb-6">
              Explora nuestro catálogo o el área de personalizados para armar tu cotización.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to="/catalogo"
                className="bg-[#DF6D41] text-[#FAF9F6] font-bold text-xs px-7 py-3 rounded-full hover:opacity-90 transition"
              >
                Ir al Catálogo
              </Link>
              <Link
                to="/personalizados"
                className="bg-[#FAF9F6] text-[#DF6D41] font-bold text-xs px-7 py-3 rounded-full hover:bg-white transition"
              >
                Personalizados
              </Link>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            
            <div className="flex flex-col gap-4">
              {items.map((item) => {
                const imagenItem =
                  item.producto?.imagenes?.[0] ||
                  item.producto?.imagen ||
                  item.imagen ||
                  item.vistaPrevia ||
                  "";

                const llevaTalla =
                  (item.talla && item.talla !== "Única") ||
                  item.producto?.categoria === "Ropa y Textiles";

                return (
                  <article
                    key={item.idUnico}
                    className="bg-[#F7D89A] rounded-[26px] p-4 shadow-[0_8px_20px_rgba(31,41,55,0.06)] flex items-center gap-4"
                  >
                    
                    <MiniaturaProducto
                      srcSubida={imagenItem}
                      nombre={item.producto.nombre}
                    />

                    {/* Info del producto */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="font-[gotham-round,Roboto] text-base font-bold text-[#DF6D41] truncate">
                          {item.producto.nombre}
                        </h2>
                        <button
                          type="button"
                          onClick={() => eliminarProducto(item.idUnico)}
                          aria-label="Eliminar artículo"
                          className="text-[#DF6D41]/70 hover:text-[#DF6D41] p-1 transition cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-xs text-[#7C782E] font-medium mt-0.5">
                        Técnica: <span className="font-bold">{item.tecnica}</span>
                      </p>

                      {item.producto?.categoria === "Personalizados" && (
                        <div className="mt-2 space-y-1">
                          <p className="text-xs text-[#7C782E]">
                            <strong>Color o diseño:</strong>{" "}
                            {item.color?.nombre || "No especificado"}
                          </p>
                          <p className="text-xs text-[#7C782E]">
                            <strong>Detalles:</strong> {item.notaOArchivo}
                          </p>
                        </div>
                      )}

                     
                      {llevaTalla && (
                        <div className="mt-2 flex flex-wrap items-center gap-1.5">
                          <span className="text-[11px] font-bold text-[#7C782E] mr-1">
                            Talla:
                          </span>
                          {TALLAS_CAMISA.map((talla) => {
                            const seleccionada = (item.talla || "M") === talla;
                            return (
                              <button
                                key={talla}
                                type="button"
                                onClick={() => actualizarTalla?.(item.idUnico, talla)}
                                className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full transition cursor-pointer ${
                                  seleccionada
                                    ? "bg-[#DF6D41] text-[#FAF9F6] shadow-xs"
                                    : "bg-[#FAF9F6]/80 text-[#DF6D41] hover:bg-[#FAF9F6]"
                                }`}
                              >
                                {talla}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      
                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center bg-[#FAF9F6] rounded-full px-3 py-1 gap-4 shadow-sm">
                          <button
                            type="button"
                            onClick={() =>
                              actualizarCantidad(item.idUnico, item.cantidad - 1)
                            }
                            className="text-[#DF6D41] font-bold text-sm hover:opacity-70 cursor-pointer"
                          >
                            −
                          </button>
                          <span className="text-xs font-bold text-[#1F2937] min-w-[16px] text-center">
                            {item.cantidad}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              actualizarCantidad(item.idUnico, item.cantidad + 1)
                            }
                            className="text-[#DF6D41] font-bold text-sm hover:opacity-70 cursor-pointer"
                          >
                            +
                          </button>
                        </div>

                        <span className="text-[11px] font-semibold text-[#7C782E]">
                          {item.cantidad === 1 ? "1 unidad" : `${item.cantidad} unidades`}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Acción final hacia WhatsApp */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={limpiarCotizacion}
                className="text-xs font-semibold text-[#7C782E] hover:text-[#DF6D41] transition cursor-pointer"
              >
                Vaciar lista ({totalUnidades}{" "}
                {totalUnidades === 1 ? "unidad" : "unidades"})
              </button>

              <a
                href={generarEnlaceWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#AAA648] text-[#FAF9F6] font-bold text-xs tracking-wider px-8 py-3.5 rounded-full shadow-md hover:opacity-90 transition"
              >
                <MessageCircle className="w-4 h-4" />
                COTIZAR POR WHATSAPP
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}