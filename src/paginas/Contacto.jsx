import { Link } from "react-router-dom";
import { MessageCircle, Phone, Mail, ShoppingCart } from "lucide-react";

export function Contacto() {
  return (
    <section className="min-h-screen bg-fondo-calido py-10 px-6">
      <div className=" max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="font-[gotham-round,Roboto] text-3xl sm:text-4xl font-bold text-canyon mb-3">
            Contáctanos
          </h1>
          <p className="text-sm text-[#7C782E] sm:text-base max-w-2x1 mx-auto mb-6">
            ¿Tienes una idea para personalizar o necesitas una cotización?
            Estamos listos para ayudarte mediante WhatsApp, llamada telefónica o
            correo electrónico.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-3">
          <div className="bg-buttercream rounded-4xl p-6 text-center shadow-[0_10px_24px_rgba(31,41,55,0.07)]">
            <MessageCircle className="w-12 h-12 mx-auto text-canyon mb-4" />
            <h2 className="text-xl font-bold text-canyon mb-2">WhatsApp</h2>
            <p className="text-[#7C782E] mb-5">9563-5597</p>
            <a
              href="https://wa.me/50495635597"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-canyon text-fondo-calido font-bold text-xs tracking-wider px-6 py-3 rounded-full hover:opacity-90 transition"
            >
              ESCRIBIR AHORA
            </a>
          </div>
          <div className="bg-buttercream rounded-4xl p-6 text-center shadow-[0_10px_24px_rgba(31,41,55,0.07)]">
            <Phone className="w-12 h-12 mx-auto text-canyon mb-4" />
            <h2 className="text-xl font-bold text-canyon mb-2">Teléfono</h2>
            <p className="text-[#7C782E] mb-5">9563-5597</p>
            <a
              href="tel:+50495635597"
              className="inline-block bg-canyon text-fondo-calido font-bold text-xs tracking-wider px-6 py-3 rounded-full hover:opacity-90 transition"
            >
              LLAMAR AHORA
            </a>
          </div>
          <div className="bg-buttercream rounded-4xl p-6 text-center shadow-[0_10px_24px_rgba(31,41,55,0.07)]">
            <Mail className="w-12 h-12 mx-auto text-canyon mb-4" />

            <h2 className="text-xl font-bold text-canyon mb-2">Correo</h2>

            <p className="text-[#7C782E] mb-5 break-all">
              customarthn@gmail.com
            </p>

            <a
              href="mailto:customarthn@gmail.com"
              className="inline-block bg-canyon text-fondo-calido font-bold text-xs tracking-wider px-6 py-3 rounded-full hover:opacity-90 transition"
            >
              ENVIAR CORREO
            </a>
          </div>
        </div>
        <div className="bg-fondo-calido rounded-[36px] p-8 md:p-10 text-center shadow-[0_12px_30px_rgba(31,41,55,0.08)]">
          <ShoppingCart className="w-14 h-14 mx-auto text-canyon mb-4" />

          <h2 className="font-[gotham-round,Roboto] text-2xl font-bold text-canyon mb-3">
            ¿Ya preparaste tu cotización?
          </h2>

          <p className="text-[#7C782E] max-w-xl mx-auto mb-6">
            Agrega los productos que te interesen al carrito y envíanos tu
            solicitud directamente por WhatsApp para recibir atención
            personalizada.
          </p>
          <Link
            to="/cotizacion"
            className="inline-block bg-canyon text-fondo-calido font-bold text-xs tracking-wider px-8 py-3 rounded-full hover:opacity-90 transition"
          >
            VER MI COTIZACION
          </Link>
        </div>
      </div>
    </section>
  );
}
