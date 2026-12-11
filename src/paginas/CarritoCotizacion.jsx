import { Link } from "react-router-dom";
import { Trash2, ShoppingBag, ArrowLeft, MessageCircle } from "lucide-react";
import { useCotizacion } from "../contexto/CotizacionContext";

const TALLAS_CAMISA = ["XS", "S", "M", "L", "XL", "XXL"];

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
        return `${idx + 1}. *${item.producto.nombre}* (${item.cantidad} ${item.cantidad === 1 ? "unidad" : "unidades"
          }) - Técnica: ${item.tecnica}${tallaTexto}${detalles}`;
      })
      .join("\n");

    const mensaje = `Hola *CUSTOM ART*, me gustaría cotizar los siguientes artículos:\n\n${listaProductos}\n\n*Total de unidades:* ${totalUnidades}`;

    return `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;
  };

  return (
    <section className="min-h-screen bg-[#FAF9F6] py-10 px-6">
      <div className="max-w-3xl mx-auto">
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
            {/* Lista de productos añadidos */}
            <div className="flex flex-col gap-4">
              {items.map((item) => {
                const imagenItem =
                  item.producto?.imagenes?.[0] ||
                  item.producto?.imagen ||
                  "";

                const llevaTalla =
                  (item.talla && item.talla !== "Única") ||
                  item.producto?.categoria === "Ropa y Textiles";

                return (
                  <article
                    key={item.idUnico}
                    className="bg-[#F7D89A] rounded-[26px] p-4 shadow-[0_8px_20px_rgba(31,41,55,0.06)] flex items-center gap-4"
                  >
                    {/* Miniatura */}
                    <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 bg-[#FAF9F6] rounded-[18px] overflow-hidden">
                      <img
                        src={imagenItem}
                        alt={item.producto.nombre}
                        className="w-full h-full object-cover"
                      />
                    </div>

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

                      {/* Selector interactivo de tallas para camisas/ropa */}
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
                                className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full transition cursor-pointer ${seleccionada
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

                      {/* Selector de cantidad (- 1 +) */}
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