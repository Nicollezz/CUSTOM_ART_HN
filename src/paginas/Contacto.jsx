import { Link } from "react-router-dom";
import { MessageCircle, Phone, Mail, ShoppingCart } from "lucide-react";
import { useState } from "react";

const FONDO_CONTACTO_ESTILO = {
  backgroundColor: "#FAF9F6",
  backgroundImage: `
    radial-gradient(circle at 12% 16%, rgba(247, 216, 154, 0.48) 0px, rgba(247, 216, 154, 0.48) 125px, transparent 126px),
    radial-gradient(circle at 88% 20%, rgba(141, 166, 204, 0.22) 0px, rgba(141, 166, 204, 0.22) 145px, transparent 146px),
    radial-gradient(circle at 82% 82%, rgba(170, 166, 72, 0.20) 0px, rgba(170, 166, 72, 0.20) 160px, transparent 161px),
    radial-gradient(circle at 18% 78%, rgba(223, 109, 65, 0.10) 0px, rgba(223, 109, 65, 0.10) 130px, transparent 131px),
    linear-gradient(to right, rgba(124, 120, 46, 0.08) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(124, 120, 46, 0.08) 1px, transparent 1px)
  `,
  backgroundSize: "100% 100%, 100% 100%, 100% 100%, 100% 100%, 42px 42px, 42px 42px",
};

export function Contacto() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [mensaje, setMensaje] = useState("");

  const [errores, setErrores] = useState({});

  const enviarCorreo = () => {
    const nuevosErrores = {};

    if (!nombre.trim()) {
      nuevosErrores.nombre = "Ingresa tu nombre.";
    }

    if (!correo.trim()) {
      nuevosErrores.correo = "Ingresa tu correo electrónico.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      nuevosErrores.correo = "Ingresa un correo válido.";
    }

    if (!mensaje.trim()) {
      nuevosErrores.mensaje = "Escribe tu consulta.";
    }

    setErrores(nuevosErrores);

    if (Object.keys(nuevosErrores).length > 0) {
      return;
    }

    const asunto = "Consulta desde la página web Custom Art HN";

    const cuerpo = `
Nombre: ${nombre}

Correo: ${correo}

Mensaje:
${mensaje}
  `;

    window.location.href = `mailto:customarthn@gmail.com?subject=${encodeURIComponent(
      asunto
    )}&body=${encodeURIComponent(cuerpo)}`;
    setNombre("");
    setCorreo("");
    setMensaje("");
    setErrores({});
  };

  return (
    <section
      style={FONDO_CONTACTO_ESTILO}
      className="relative min-h-screen py-10 px-6 overflow-hidden"
    >
      {/* Figuras decorativas suaves detrás de las tarjetas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -left-12 w-40 h-40 rounded-[36px] rotate-12 bg-[#F7D89A]/55 border border-[#DF6D41]/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-56 right-[5%] w-24 h-24 rounded-full bg-[#8DA6CC]/25 border border-[#8DA6CC]/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-24 left-[7%] w-28 h-28 rounded-[30px] -rotate-12 bg-[#AAA648]/20 border border-[#AAA648]/30"
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="font-[gotham-round,Roboto] text-3xl sm:text-4xl font-bold text-[#DF6D41] mb-3">
            Contáctanos
          </h1>
          <p className="text-sm text-[#7C782E] sm:text-base max-w-2xl mx-auto mb-6">
            ¿Tienes una idea para personalizar o necesitas una cotización?
            Estamos listos para ayudarte mediante WhatsApp, llamada telefónica o
            correo electrónico.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-[#F7D89A] border-2 border-[#DF6D41]/30 rounded-[32px] p-6 text-center shadow-[0_14px_30px_rgba(31,41,55,0.14)]">
            <MessageCircle className="w-12 h-12 mx-auto text-[#DF6D41] mb-4" />
            <h2 className="text-xl font-bold text-[#DF6D41] mb-2">WhatsApp</h2>
            <p className="text-[#7C782E] font-medium mb-5">9563-5597</p>
            <a
              href="https://wa.me/50495635597"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#DF6D41] text-[#FAF9F6] font-bold text-xs tracking-wider px-6 py-3 rounded-full shadow-sm hover:opacity-90 transition"
            >
              ESCRIBIR AHORA
            </a>
          </div>

          <div className="bg-[#F7D89A] border-2 border-[#DF6D41]/30 rounded-[32px] p-6 text-center shadow-[0_14px_30px_rgba(31,41,55,0.14)]">
            <Phone className="w-12 h-12 mx-auto text-[#DF6D41] mb-4" />
            <h2 className="text-xl font-bold text-[#DF6D41] mb-2">Teléfono</h2>
            <p className="text-[#7C782E] font-medium mb-5">9563-5597</p>
            <a
              href="tel:+50495635597"
              className="inline-block bg-[#DF6D41] text-[#FAF9F6] font-bold text-xs tracking-wider px-6 py-3 rounded-full shadow-sm hover:opacity-90 transition"
            >
              LLAMAR AHORA
            </a>
          </div>

          <div className="bg-[#F7D89A] border-2 border-[#DF6D41]/30 rounded-[32px] p-6 text-center shadow-[0_14px_30px_rgba(31,41,55,0.14)]">
            <Mail className="w-12 h-12 mx-auto text-[#DF6D41] mb-4" />
            <h2 className="text-xl font-bold text-[#DF6D41] mb-2">Correo</h2>
            <p className="text-[#7C782E] font-medium mb-5 break-all">
              customarthn@gmail.com
            </p>
            <a
              href="mailto:customarthn@gmail.com"
              className="inline-block bg-[#DF6D41] text-[#FAF9F6] font-bold text-xs tracking-wider px-6 py-3 rounded-full shadow-sm hover:opacity-90 transition"
            >
              ENVIAR CORREO
            </a>
          </div>
        </div>

        <div className="bg-white border-2 border-[#DF6D41]/25 rounded-[36px] p-8 md:p-10 text-center shadow-[0_14px_34px_rgba(31,41,55,0.14)]">
          <ShoppingCart className="w-14 h-14 mx-auto text-[#DF6D41] mb-4" />

          <h2 className="font-[gotham-round,Roboto] text-2xl font-bold text-[#DF6D41] mb-3">
            ¿Ya preparaste tu cotización?
          </h2>

          <p className="text-[#7C782E] max-w-xl mx-auto mb-6">
            Agrega los productos que te interesen al carrito y envíanos tu
            solicitud directamente por WhatsApp para recibir atención
            personalizada.
          </p>
          <Link
            to="/cotizacion"
            className="inline-block bg-[#DF6D41] text-[#FAF9F6] font-bold text-xs tracking-wider px-8 py-3 rounded-full shadow-sm hover:opacity-90 transition"
          >
            VER MI COTIZACION
          </Link>
        </div>

        <div className="mt-10 bg-[#F7D89A] border-2 border-[#DF6D41]/30 rounded-[36px] p-8 md:p-10 shadow-[0_16px_38px_rgba(31,41,55,0.16)]">
          <h2 className="text-2xl font-bold text-[#DF6D41] text-center mb-2">
            Envíanos una consulta
          </h2>

          <p className="text-[#7C782E] text-center mb-8">
            Cuéntanos qué producto deseas personalizar y nos pondremos en
            contacto contigo.
          </p>

          <div className="grid gap-4">
            <input
              type="text"
              placeholder="Nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="bg-[#FAF9F6] text-[#1F2937] rounded-2xl px-4 py-3 outline-none border-2 border-[#DF6D41]/15 focus:border-[#DF6D41]"
            />
            {errores.nombre && (
              <p className="text-red-500 text-sm font-medium">{errores.nombre}</p>
            )}

            <input
              type="email"
              placeholder="Correo electrónico"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              className="bg-[#FAF9F6] text-[#1F2937] rounded-2xl px-4 py-3 outline-none border-2 border-[#DF6D41]/15 focus:border-[#DF6D41]"
            />
            {errores.correo && (
              <p className="text-red-500 text-sm font-medium">{errores.correo}</p>
            )}

            <textarea
              rows={5}
              placeholder="Escribe tu consulta..."
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              className="bg-[#FAF9F6] text-[#1F2937] rounded-2xl px-4 py-3 outline-none resize-none border-2 border-[#DF6D41]/15 focus:border-[#DF6D41]"
            />
            {errores.mensaje && (
              <p className="text-red-500 text-sm font-medium">{errores.mensaje}</p>
            )}

            <button
              type="button"
              onClick={enviarCorreo}
              className="bg-[#DF6D41] text-[#FAF9F6] font-bold tracking-wider px-8 py-3 rounded-full shadow-md hover:opacity-90 transition cursor-pointer"
            >
              ENVIAR CONSULTA
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}