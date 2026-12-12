import { useState } from "react";

const FONDO_GEOMETRICO_CSS = {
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
};

const TECNICAS_CATALOGO = [
  {
    id: "sublimado",
    nombre: "Sublimado",
    resumen: "Camisetas, sudaderas, mamelucos, tazas y tote bags",
    ejemplosPrendas: "Prendas en tela clara: camisetas, sudaderas y mamelucos",
    acentoBg: "bg-[#8DA6CC]",
    imagen: "/imagenes/camisa_formal_guacamaya.jpeg",
    respaldo: "/imagenes/camiseta_navidad.jpeg",
  },
  {
    id: "bordado",
    nombre: "Bordado",
    resumen: "Gorras, camisas, sudaderas, hoodies y delantales",
    ejemplosPrendas: "Prendas con relieve: camisas, gorras, hoodies y sudaderas",
    acentoBg: "bg-[#AAA648]",
    imagen: "/imagenes/gorra_bordado.jpeg",
    respaldo: "/imagenes/camisa_formal_guacamaya.jpeg",
  },
  {
    id: "laser",
    nombre: "Grabado Láser",
    resumen: "Termos, botellas metálicas, libretas y llaveros",
    ejemplosPrendas: "Ideal para botellas, libretas, llaveros y detalles",
    acentoBg: "bg-[#DF6D41]",
    imagen: "/imagenes/botella_laser.jpeg",
    respaldo: "/imagenes/libreta%20snoopy.jpeg",
  },
];

export function SeccionPersonalizados() {
  const [activaId, setActivaId] = useState(null);

  const alternarTecnica = (id) => {
    setActivaId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      style={FONDO_GEOMETRICO_CSS}
      className="relative py-14 px-6 overflow-hidden"
    >
      <div className="relative z-10 max-w-5xl mx-auto">
        <h2 className="font-['Trebuchet_MS',sans-serif] text-3xl sm:text-4xl md:text-5xl font-bold text-[#DF6D41] text-center tracking-wide mb-9">
          Personaliza con nosotros
        </h2>

        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TECNICAS_CATALOGO.map((tec) => {
            const revelada = activaId === tec.id;

            return (
              <article
                key={tec.id}
                onClick={() => alternarTecnica(tec.id)}
                onMouseEnter={() => setActivaId(tec.id)}
                onMouseLeave={() => setActivaId(null)}
                className={`group relative h-[380px] sm:h-[420px] bg-[#F7D89A] rounded-[30px] p-4 shadow-[0_10px_26px_rgba(31,41,55,0.08)] overflow-hidden cursor-pointer flex flex-col justify-between transition-all duration-300 ${
                  revelada
                    ? "ring-2 ring-[#DF6D41] -translate-y-1 shadow-[0_16px_32px_rgba(223,109,65,0.18)]"
                    : "hover:-translate-y-0.5"
                }`}
              >
                <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-[#FAF9F6]">
                  <img
                    src={tec.imagen}
                    alt={tec.nombre}
                    onError={(e) => {
                      if (
                        e.currentTarget.src !==
                        window.location.origin + tec.respaldo
                      ) {
                        e.currentTarget.src = tec.respaldo;
                      }
                    }}
                    className={`w-full h-full object-cover transition-all duration-300 ${
                      revelada
                        ? "scale-105 brightness-50"
                        : "group-hover:scale-105 group-hover:brightness-50"
                    }`}
                  />

                 
                  <div
                    className={`absolute inset-0 flex flex-col items-center justify-center p-6 text-center transition-opacity duration-300 ${
                      revelada
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    <span
                      className={`${tec.acentoBg} text-[#FAF9F6] text-[11px] font-bold uppercase tracking-widest px-3.5 py-1 rounded-full mb-3`}
                    >
                      Técnica
                    </span>
                    <h3 className="font-['Trebuchet_MS',sans-serif] text-2xl sm:text-3xl font-extrabold text-[#FAF9F6] tracking-wide mb-2">
                      {tec.nombre}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#F7D89A] font-medium leading-relaxed mb-2">
                      {tec.resumen}
                    </p>
                    <p className="text-[11px] sm:text-xs text-[#FAF9F6]/90 leading-relaxed max-w-[230px]">
                      {tec.ejemplosPrendas}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}