import { Link } from "react-router-dom";

export function BannerPrincipal() {
  const tarjetasTecnicas = [
    {
      titulo: "SUBLIMADO",
      tecnica: "sublimado",
      imagen:
        "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=600&q=80",
      fondo: "bg-[#8DA6CC]", // Morning Sky
    },
    {
      titulo: "LÁSER",
      tecnica: "laser",
      imagen:
        "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80",
      fondo: "bg-[#F7D89A]", // Buttercream
    },
    {
      titulo: "BORDADO",
      tecnica: "bordado",
      imagen:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80",
      fondo: "bg-[#AAA648]", // Olive Grove
    },
  ];

  return (
    <section className="relative bg-[#FAF9F6] pt-6 pb-8 px-6">
      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Banner principal */}
        <div className="relative bg-[#F7D89A] rounded-[36px] px-8 py-14 md:py-20 shadow-[0_14px_35px_rgba(31,41,55,0.10)] flex flex-col items-center justify-center text-center overflow-visible">
         
          <img
            src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=400&q=80"
            alt="Libreta personalizada"
            className="hidden md:block w-36 lg:w-44 h-36 lg:h-44 object-cover rounded-[24px] absolute -left-5 top-6 -rotate-6 shadow-md border-4 border-[#FAF9F6] pointer-events-none"
          />

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#DF6D41] mb-8">
            DISEÑA TU ESTILO
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/catalogo"
              className="bg-[#DF6D41] text-[#FAF9F6] font-semibold text-sm tracking-wider px-10 py-3.5 rounded-full shadow-md hover:opacity-90 transition"
            >
              EXPLORA
            </Link>
            <Link
              to="/personalizados"
              className="bg-[#FAF9F6] text-[#DF6D41] font-semibold text-sm tracking-wider px-10 py-3.5 rounded-full shadow-md hover:bg-white transition"
            >
              PERSONALIZA
            </Link>
          </div>

         
          <img
            src="https://images.unsplash.com/photo-1589365278144-c9e705f843ba?auto=format&fit=crop&w=400&q=80"
            alt="Termo grabado láser"
            className="hidden md:block w-32 lg:w-40 h-32 lg:h-40 object-cover rounded-[24px] absolute -right-4 -bottom-5 rotate-6 shadow-md border-4 border-[#FAF9F6] pointer-events-none"
          />
        </div>

        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 mt-8">
          {tarjetasTecnicas.map((item) => (
            <Link
              key={item.tecnica}
              to={`/personalizados?tecnica=${item.tecnica}`}
              className={`group relative ${item.fondo} aspect-square rounded-[32px] p-5 shadow-[0_12px_28px_rgba(31,41,55,0.08)] flex items-center justify-center overflow-hidden transition-transform duration-200 hover:-translate-y-1`}
            >
              <img
                src={item.imagen}
                alt={item.titulo}
                className="w-full h-full object-cover rounded-[22px] transition-all duration-300 group-hover:scale-105 group-hover:opacity-25"
              />
              <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center">
                <span className="text-[#FAF9F6] font-extrabold text-xl tracking-wider">
                  {item.titulo}
                </span>
                <span className="text-[#F7D89A] text-xs font-medium mt-1">
                  Toca para personalizar →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}