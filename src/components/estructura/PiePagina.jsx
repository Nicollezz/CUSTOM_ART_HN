export function PiePagina() {
  return (
    <footer className="bg-[#DF6D41] pt-4 pb-8 px-6">
      <div className="max-w-6xl mx-auto border-t border-[#F7D89A]/30 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Columna izquierda */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <img
              src="/imagenes/logo_CustomArt.png"
              alt="Custom Art"
              className="h-7 w-auto object-contain"
            />
          </div>
          <span className="hidden sm:inline text-[#F7D89A]/50">|</span>
          <p className="font-['Trebuchet_MS',sans-serif] text-xs text-[#F7D89A]">
            CUSTOM ART · Sublimado, Bordado y Grabado Láser
          </p>
        </div>

        {/* Columna derecha */}
        <div className="font-['Trebuchet_MS',sans-serif] flex flex-wrap items-center justify-center sm:justify-end gap-5 text-xs font-medium text-[#FAF9F6]">
          <a
            href="tel:+50495635597"
            className="inline-flex items-center gap-2 hover:text-[#F7D89A] transition-colors"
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
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>9563-5597</span>
          </a>

          <a
            href="mailto:customarthn@gmail.com"
            className="inline-flex items-center gap-2 hover:text-[#F7D89A] transition-colors"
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
    </footer>
  );
}