import { Link, NavLink } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useCotizacion } from "../../contexto/CotizacionContext";

export function BarraNavegacion() {
  const { totalArticulos } = useCotizacion();

  const estiloEnlace = ({ isActive }) =>
    `text-sm font-semibold tracking-wider transition-colors pb-1 ${
      isActive
        ? "text-[#DF6D41] border-b-2 border-[#DF6D41]"
        : "text-[#DF6D41]/85 hover:text-[#DF6D41]"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-[#F7D89A] shadow-sm">
      <nav className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-8 md:gap-12 mx-auto">
          <NavLink to="/" className={estiloEnlace}>
            INICIO
          </NavLink>
          <NavLink to="/catalogo" className={estiloEnlace}>
            CATÁLOGO
          </NavLink>

         

        

          <Link to="/" className="px-2 flex items-center justify-center shrink-0">
            <img
              src="/imagenes/logo_CustomArt.png"
              alt="Custom Art"
              className="h-11 md:h-12 w-auto object-contain mix-blend-multiply"
            />
          </Link>

          <NavLink to="/personalizados" className={estiloEnlace}>
  PERSONALIZADOS
</NavLink>



<NavLink to="/contacto" className={estiloEnlace}>
  CONTACTO
</NavLink>

 <Link
            to="/cotizacion"
            aria-label="Ver solicitud de cotización"
            className="relative p-2 text-[#DF6D41] hover:opacity-80 transition"
          >
            <ShoppingCart className="w-6 h-6 stroke-[1.75]" />
            {totalArticulos > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[#DF6D41] text-[#FAF9F6] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {totalArticulos}
              </span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  );
}