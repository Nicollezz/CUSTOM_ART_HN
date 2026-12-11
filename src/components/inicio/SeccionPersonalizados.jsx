import { useState } from "react";
import { Link } from "react-router-dom";

export function SeccionPersonalizados() {
  const tecnicas = [
    {
      nombre: "Sublimado",
      slug: "sublimado",
      detalle: "Full color · Alta definición",
      boton: "bg-[#8DA6CC] text-[#FAF9F6]",
      panelBg: "bg-[#8DA6CC]",
      tituloPanel: "Ideal para fotos y diseños complejos",
      ideales: ["Camisetas", "Tazas y termos", "Tote bags", "Mouse pads"],
      miniatura:
        "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=300&q=80",
      imagen:
        "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?auto=format&fit=crop&w=700&q=80",
    },
    {
      nombre: "Bordado",
      slug: "bordado",
      detalle: "Acabado en hilo · Relieve",
      boton: "bg-[#AAA648] text-[#FAF9F6]",
      panelBg: "bg-[#AAA648]",
      tituloPanel: "El favorito para gorras y uniformes",
      ideales: ["Gorras", "Camisas polo", "Hoodies", "Delantales"],
      miniatura:
        "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=300&q=80",
      imagen:
        "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=700&q=80",
    },
    {
      nombre: "Grabado Láser",
      slug: "laser",
      detalle: "Grabado permanente de precisión",
      boton: "bg-[#DF6D41] text-[#FAF9F6]",
      panelBg: "bg-[#F7D89A]",
      esClaro: true,
      tituloPanel: "El toque perfecto para regalos",
      ideales: ["Termos metálicos", "Libretas", "Llaveros", "Vineros"],
      miniatura:
        "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=300&q=80",
      imagen:
        "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=700&q=80",
    },
  ];

  const [activa, setActiva] = useState(tecnicas[0]);

  return (
    <section className="bg-[#FAF9F6] pt-8 pb-12 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        
        {/* Columna izquierda: Cards con imagen de referencia + título y botón ordenados */}
        <div className="md:col-span-5 flex flex-col justify-between gap-4">
            <h2 className="font-['gotham-round, Roboto] text-4xl sm:text-4xl md:text-6xl font-extrabold tracking-tight text-[#DF6D41] tracking-wide mb-4">
          Personaliza
        </h2>
          {tecnicas.map((tec) => {
            const seleccionada = activa.slug === tec.slug;
            return (
              <div
                key={tec.slug}
                onMouseEnter={() => setActiva(tec)}
                onClick={() => setActiva(tec)}
                className={`flex-1 bg-[#F7D89A] rounded-[24px] p-3.5 cursor-pointer flex items-center gap-4 transition-all duration-200 ${
                  seleccionada
                    ? "ring-2 ring-[#DF6D41] -translate-y-0.5 shadow-[0_12px_24px_rgba(223,109,65,0.18)]"
                    : "opacity-90 hover:opacity-100 shadow-[0_6px_16px_rgba(31,41,55,0.07)]"
                }`}
                
              >
                {/* Imagen de referencia cuadrada a la izquierda */}
                <div className="w-20 h-20 sm:w-22 sm:h-22 shrink-0 rounded-[18px] overflow-hidden bg-[#FAF9F6] shadow-sm">
                  <img
                    src={tec.miniatura}
                    alt={tec.nombre}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Título, detalle y botón bien alineados a la derecha */}
                <div className="flex-1 min-w-0 flex flex-col items-start text-left">
                  
                  
                  <h3 className="font-[gotham-round, Roboto] text-[#DF6D41] font-extrabold tracking-tight">
                    {tec.nombre}
                  </h3>
                  <p className="text-[11px] font-bold  text-[#7C782E] mt-0.5 mb-2.5 line-clamp-1">
                    {tec.detalle}
                  </p>
                  <Link
                    to={`/personalizados?tecnica=${tec.slug}`}
                    className={`${tec.boton} font-semibold text-xs px-6 py-1.5 rounded-full shadow-sm hover:opacity-90 transition`}
                  >
                    Personalizar
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Columna derecha: Vista previa compacta */}
        <div
          className={`md:col-span-7 ${activa.panelBg} ${
            activa.esClaro ? "border border-[#DF6D41]/25" : ""
          } rounded-[30px] p-6 md:p-8 shadow-[0_12px_28px_rgba(31,41,55,0.09)] grid grid-cols-1 sm:grid-cols-12 gap-6 items-center transition-colors duration-300`}
        >
          {/* Título práctico e Ideal para */}
          <div className="sm:col-span-7 flex flex-col justify-center gap-5">
           
            <div>
              <span
                className={`inline-block text-[11px] font-semibold px-3 py-1 rounded-full mb-3 ${
                  activa.esClaro
                    ? "bg-[#DF6D41] text-[#FAF9F6]"
                    : "bg-[#F7D89A] text-[#DF6D41]"
                }`}
              >
                {activa.nombre}
              </span>

              <h2
                className={`font-[gotham-round, Roboto] text-2xl sm:text-3xl font-bold leading-tight ${
                  activa.esClaro ? "text-[#DF6D41]" : "text-[#FAF9F6]"
                }`}
              >
                {activa.tituloPanel}
              </h2>
            </div>

            <div>
              
              <p
                className={`text-[11px] font-bold uppercase tracking-wider mb-2.5 ${
                  activa.esClaro ? "text-[#DF6D41]" : "text-[#F7D89A]"
                }`}
              >
                Ideal para:
              </p>
              <div className="flex flex-wrap gap-2">
                {activa.ideales.map((item) => (
                  <span
                    key={item}
                    className={`text-xs font-medium px-3 py-1 rounded-full ${
                      activa.esClaro
                        ? "bg-[#DF6D41]/15 text-[#DF6D41] border border-[#DF6D41]/25"
                        : "bg-[#FAF9F6]/20 text-[#FAF9F6]"
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Foto de muestra compacta */}
          <div className="sm:col-span-5">
            <div className="aspect-square w-full bg-[#FAF9F6] rounded-[22px] overflow-hidden shadow-[0_8px_20px_rgba(31,41,55,0.12)]">
              <img
                src={activa.imagen}
                alt={`Muestra de ${activa.nombre}`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}