export function PiePagina() {
  const anioActual = new Date().getFullYear();
  const mensajeWhatsApp = encodeURIComponent(
    "Hola CUSTOM ART, me gustaría consultar información sobre sus productos y cotizaciones."
  );

  return (
    <footer className="bg-[#DF6D41] text-[#FAF9F6] pt-5 pb-7 px-6">
      <div className="max-w-6xl mx-auto border-t border-[#F7D89A]/35 pt-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">
          
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-center sm:text-left">
            <div className="bg-[#FAF9F6] px-3 py-1.5 rounded-xl shadow-xs flex items-center justify-center shrink-0">
              <img
                src="/imagenes/logo_CustomArt.png"
                alt="Custom Art"
                className="h-7 w-auto object-contain"
              />
            </div>

            <div className="flex flex-col">
              <span className="font-['Trebuchet_MS',sans-serif] text-xs font-bold tracking-wider uppercase text-[#FAF9F6]">
                CUSTOM ART
              </span>
              <p className="font-['Trebuchet_MS',sans-serif] text-xs text-[#F7D89A]">
                Sublimado · Bordado · Grabado Láser
              </p>
            </div>
          </div>

          {/* Columna derecha: Canales de contacto directos */}
          <div className="font-['Trebuchet_MS',sans-serif] flex flex-wrap items-center justify-center md:justify-end gap-3 text-xs font-semibold text-[#FAF9F6]">
            <a
              href={`https://wa.me/50495635597?text=${mensajeWhatsApp}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Escribir por WhatsApp a Custom Art"
              className="inline-flex items-center gap-2 bg-[#FAF9F6]/12 hover:bg-[#FAF9F6]/20 border border-[#F7D89A]/25 px-3.5 py-2 rounded-full transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-3.5 h-3.5 text-[#F7D89A] shrink-0"
              >
                <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
              </svg>
              <span>+504 9563-5597</span>
            </a>

            <a
              href="mailto:customarthn@gmail.com"
              className="inline-flex items-center gap-2 bg-[#FAF9F6]/12 hover:bg-[#FAF9F6]/20 border border-[#F7D89A]/25 px-3.5 py-2 rounded-full transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-3.5 h-3.5 text-[#F7D89A] shrink-0"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>customarthn@gmail.com</span>
            </a>
          </div>
        </div>

      
        <div className="mt-5 pt-3 border-t border-[#F7D89A]/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#F7D89A]/85 font-['Trebuchet_MS',sans-serif]">
          <span>© {anioActual} CUSTOM ART. Todos los derechos reservados.</span>
          <span>Personalización a medida en Honduras</span>
        </div>
      </div>
    </footer>
  );
}