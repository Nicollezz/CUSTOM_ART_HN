import { Link } from "react-router-dom";

const ESTILO_FONDO_BANNER = {
  "--s": "100px",
  "--c1": "rgba(247, 216, 154, 0.30)", 
  "--c2": "rgba(170, 166, 72, 0.14)", 
  "--_g":
    "var(--c2) 6% 14%, var(--c1) 16% 24%, var(--c2) 26% 34%, var(--c1) 36% 44%, var(--c2) 46% 54%, var(--c1) 56% 64%, var(--c2) 66% 74%, var(--c1) 76% 84%, var(--c2) 86% 94%",
  backgroundColor: "#FAF9F6",
  backgroundImage: [
    "radial-gradient(100% 100% at 100% 0, var(--c1) 4%, var(--_g), rgba(223, 109, 65, 0.08) 96%, transparent)",
    "radial-gradient(100% 100% at 0 100%, transparent, rgba(223, 109, 65, 0.08) 4%, var(--_g), var(--c1) 96%)",
  ].join(", "),
  backgroundSize: "var(--s) var(--s)",
};

export function BannerPrincipal() {
  const fotosIzquierda = [
    {
      src: "/imagenes/botella_messi.jpeg",
      alt: "Botella personalizada",
      clase: "h-48 sm:h-56 lg:h-60 -rotate-3 translate-y-2",
    },
    {
      src: "/imagenes/camisa_formal_guacamaya.jpeg",
      alt: "Camisa personalizada guacamaya",
      clase: "h-52 sm:h-60 lg:h-68 rotate-2 -translate-y-2",
    },
  ];

  const fotosDerecha = [
    {
      src: "/imagenes/libreta%20snoopy.jpeg",
      alt: "Libreta personalizada",
      clase: "h-48 sm:h-56 lg:h-60 rotate-3 -translate-y-2",
    },
    {
      src: "/imagenes/llaver_batman.jpeg",
      alt: "Llavero personalizado",
      clase: "h-52 sm:h-60 lg:h-68 -rotate-2 translate-y-2",
    },
  ];

  return (
    <section
      style={ESTILO_FONDO_BANNER}
      className="relative w-full min-h-[76vh] lg:min-h-[82vh] -mt-24 pt-28 sm:pt-32 pb-20 sm:pb-24 px-6 sm:px-10 flex items-center overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
       
        <div className="order-2 lg:order-1 lg:col-span-3 grid grid-cols-2 gap-3.5 items-center py-2">
          {fotosIzquierda.map((foto, index) => (
            <div
              key={index}
              className={`${foto.clase} w-full bg-white p-1.5 rounded-[22px] shadow-[0_12px_26px_rgba(31,41,55,0.10)] border border-[#F7D89A] overflow-hidden transition-all duration-200 hover:rotate-0 hover:translate-y-0 hover:scale-[1.03]`}
            >
              <img
                src={foto.src}
                alt={foto.alt}
                className="w-full h-full object-cover rounded-[16px]"
              />
            </div>
          ))}
        </div>

        <div className="order-1 lg:order-2 lg:col-span-6 text-center flex flex-col items-center justify-center px-2">
          <h1 className="font-['Trebuchet_MS',sans-serif] text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#DF6D41] leading-[1.05] mb-4">
            CUSTOM ART HN
          </h1>

          <p className="font-['Trebuchet_MS',sans-serif] text-sm sm:text-base text-[#1F2937]/85 max-w-md mx-auto leading-relaxed mb-7">
            Desde Tegucigalpa, nos dedicamos a crear piezas personalizadas mediante
            sublimado, bordado y grabado láser para regalos, marcas y ocasiones
            especiales.
          </p>

          <Link
            to="/catalogo"
            className="font-['Trebuchet_MS',sans-serif] bg-[#DF6D41] text-[#FAF9F6] font-bold text-xs sm:text-sm tracking-[0.14em] uppercase px-10 py-3.5 rounded-full shadow-[0_10px_24px_rgba(223,109,65,0.25)] hover:opacity-90 transition"
          >
            EXPLORA
          </Link>
        </div>

        <div className="order-3 lg:col-span-3 grid grid-cols-2 gap-3.5 items-center py-2">
          {fotosDerecha.map((foto, index) => (
            <div
              key={index}
              className={`${foto.clase} w-full bg-white p-1.5 rounded-[22px] shadow-[0_12px_26px_rgba(31,41,55,0.10)] border border-[#F7D89A] overflow-hidden transition-all duration-200 hover:rotate-0 hover:translate-y-0 hover:scale-[1.03]`}
            >
              <img
                src={foto.src}
                alt={foto.alt}
                className="w-full h-full object-cover rounded-[16px]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}