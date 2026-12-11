import { Link } from "react-router-dom";

export function Contacto() {
  return (
    <section className="min-h-[65vh] bg-[#FAF9F6] flex flex-col items-center justify-center px-6 text-center">
      <div className="bg-[#F7D89A] rounded-[32px] p-10 max-w-md shadow-[0_12px_30px_rgba(31,41,55,0.08)]">
        <h1 className="font-[gotham-round,Roboto] text-2xl font-bold text-[#DF6D41] mb-3">
          Contacto
        </h1>
        <p className="text-sm text-[#7C782E] mb-6">
          No disponible.
        </p>
        <Link
          to="/"
          className="inline-block bg-[#DF6D41] text-[#FAF9F6] font-bold text-xs tracking-wider px-8 py-3 rounded-full hover:opacity-90 transition"
        >
          VOLVER AL INICIO
        </Link>
      </div>
    </section>
  );
}