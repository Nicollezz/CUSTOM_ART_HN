import { Link } from "react-router-dom";
import { MessageCircle, Phone, Mail, ShoppingCart } from "lucide-react";
import { useState } from "react";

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

    window.location.href = `mailto:customarthn@gmail.com?
    subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
    setNombre("");
    setCorreo("");
    setMensaje("");
    setErrores({});
  };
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
        <div className="mt-10 bg-buttercream rounded-[36px] p-8 md:p-10 shadow-[0_12px_30px_rgba(31,41,55,0.08)]">
          <h2 className="text-2xl font-bold text-canyon text-center mb-2">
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
              className="bg-fondo-calido rounded-2xl px-4 py-3 outline-none border-2 border-transparent focus:border-canyon"
            />
            {errores.nombre && (
              <p className="text-red-500 text-sm">{errores.nombre}</p>
            )}
            <input
              type="email"
              placeholder="Correo electrónico"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              className="bg-fondo-calido rounded-2xl px-4 py-3 outline-none border-2 border-transparent focus:border-canyon"
            />
            {errores.correo && (
              <p className="text-red-500 text-sm">{errores.correo}</p>
            )}
            <textarea
              rows={5}
              placeholder="Escribe tu consulta..."
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              className="bg-fondo-calido rounded-2xl px-4 py-3 outline-none resize-none border-2 border-transparent focus:border-canyon"
            />
            {errores.mensaje && (
              <p className="text-red-500 text-sm">{errores.mensaje}</p>
            )}
            <button
              type="button"
              onClick={enviarCorreo}
              className="bg-canyon text-fondo-calido font-bold tracking-wider px-8 py-3 rounded-full hover:opacity-90 transition cursor-pointer"
            >
              ENVIAR CONSULTA
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
