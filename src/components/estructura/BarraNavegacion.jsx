import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useCotizacion } from "../../contexto/CotizacionContext";

export function BarraNavegacion() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const { totalArticulos, totalUnidades } = useCotizacion() || {};
  const cantidad = totalArticulos ?? totalUnidades ?? 0;

  const estiloEnlace = ({ isActive }) =>
    `text-xs lg:text-sm font-semibold tracking-wider transition-colors pb-0.5 whitespace-nowrap ${
      isActive
        ? "text-[#DF6D41] border-b-2 border-[#DF6D41]"
        : "text-[#DF6D41]/85 hover:text-[#DF6D41]"
    }`;

  const estiloEnlaceMovil = ({ isActive }) =>
    `block py-2 px-4 rounded-2xl text-sm font-semibold tracking-wide transition-colors ${
      isActive
        ? "bg-[#DF6D41] text-[#FAF9F6]"
        : "text-[#DF6D41] hover:bg-[#FAF9F6]/60"
    }`;

  return (
    <header className="sticky top-0 z-50 pt-3 pb-2 px-3 sm:px-6 bg-transparent w-full">
      <nav className="w-full max-w-6xl mx-auto bg-[#F7D89A] rounded-full px-4 sm:px-8 min-h-16 sm:min-h-20 py-2 shadow-md border border-[#DF6D41]/15 flex items-center justify-between gap-2">
        {/* Izquierda: Logo CA */}
        <Link
          to="/"
          onClick={() => setMenuAbierto(false)}
          className="px-1.5 flex items-center justify-center shrink-0"
        >
          <img
            src="/imagenes/logo_CustomArt.png"
            alt="Custom Art"
            className="h-9 sm:h-12 w-auto object-contain mix-blend-multiply"
            onError={(e) => {
              e.currentTarget.style.display = "none";
              if (e.currentTarget.nextSibling) {
                e.currentTarget.nextSibling.style.display = "inline-block";
              }
            }}
          />
          <span
            style={{ display: "none" }}
            className="font-serif text-2xl sm:text-4xl tracking-tighter text-[#1F2937] font-normal"
          >
            CA
          </span>
        </Link>

      
        <div className="hidden md:flex flex-1 items-center justify-around px-4 lg:px-8">
          <NavLink to="/" className={estiloEnlace}>
            INICIO
          </NavLink>
          <NavLink to="/catalogo" className={estiloEnlace}>
            CATÁLOGO
          </NavLink>
          <NavLink to="/personalizados" className={estiloEnlace}>
            PERSONALIZADOS
          </NavLink>
          <NavLink to="/contacto" className={estiloEnlace}>
            CONTACTO
          </NavLink>
        </div>

        {/* Derecha: Carrito + Botón menú en móvil */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            to="/cotizacion"
            onClick={() => setMenuAbierto(false)}
            aria-label="Ver solicitud de cotización"
            className="relative p-2 rounded-full bg-[#FAF9F6]/75 text-[#DF6D41] hover:bg-[#FAF9F6] transition shrink-0"
          >
            <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6 stroke-[1.75]" />
            {cantidad > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[#DF6D41] text-[#FAF9F6] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cantidad}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMenuAbierto((prev) => !prev)}
            aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuAbierto}
            className="md:hidden p-2 rounded-full bg-[#FAF9F6]/75 text-[#DF6D41] hover:bg-[#FAF9F6] transition shrink-0"
          >
            {menuAbierto ? (
              <X className="w-5 h-5 stroke-[2]" />
            ) : (
              <Menu className="w-5 h-5 stroke-[2]" />
            )}
          </button>
        </div>
      </nav>

      {/* Menú desplegable en móvil */}
      {menuAbierto && (
        <div className="md:hidden mt-2 w-full max-w-6xl mx-auto bg-[#F7D89A] rounded-3xl p-3 shadow-lg border border-[#DF6D41]/15 flex flex-col gap-1">
          <NavLink
            to="/"
            onClick={() => setMenuAbierto(false)}
            className={estiloEnlaceMovil}
          >
            INICIO
          </NavLink>
          <NavLink
            to="/catalogo"
            onClick={() => setMenuAbierto(false)}
            className={estiloEnlaceMovil}
          >
            CATÁLOGO
          </NavLink>
          <NavLink
            to="/personalizados"
            onClick={() => setMenuAbierto(false)}
            className={estiloEnlaceMovil}
          >
            PERSONALIZADOS
          </NavLink>
          <NavLink
            to="/contacto"
            onClick={() => setMenuAbierto(false)}
            className={estiloEnlaceMovil}
          >
            CONTACTO
          </NavLink>
        </div>
      )}
    </header>
  );
}