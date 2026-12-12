import { useRef, useState } from 'react';
import {
  CheckCircle2,
  ImagePlus,
  Minus,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import { useCotizacion } from '../contexto/CotizacionContext';

const PRODUCTOS_OPCIONES = [
  'Camisa',
  'Taza',
  'Termo',
  'Gorra',
  'Libreta',
  'Otro',
];

const TECNICAS_OPCIONES = ['Sublimado', 'Bordado', 'Grabado láser'];

export function Personalizados() {
  const contexto = useCotizacion();

  const [nombre, setNombre] = useState('');
  const [producto, setProducto] = useState('');
  const [tecnica, setTecnica] = useState('');
  const [color, setColor] = useState('');
  const [cantidad, setCantidad] = useState(1);
  const [descripcion, setDescripcion] = useState('');
  const [imagen, setImagen] = useState(null);
  const [vistaPrevia, setVistaPrevia] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [esError, setEsError] = useState(false);

  const inputImagen = useRef(null);

  const actualizarImagen = (archivo) => {
    if (!archivo) {
      setImagen(null);
      setVistaPrevia('');
      return;
    }

    setImagen(archivo);

    const lector = new FileReader();
    lector.onload = () => {
      if (typeof lector.result === 'string') {
        setVistaPrevia(lector.result);
      }
    };
    lector.readAsDataURL(archivo);
  };

  const limpiarImagen = () => {
    setImagen(null);
    setVistaPrevia('');
    if (inputImagen.current) {
      inputImagen.current.value = '';
    }
  };

  const manejarEnvio = (e) => {
    e.preventDefault();

    if (!contexto?.agregarProducto) {
      setEsError(true);
      setMensaje('No se pudo agregar al carrito.');
      return;
    }

    const imagenSubida = vistaPrevia || '';

    const productoPersonalizado = {
      id: `personalizado-${Date.now()}`,
      nombre: `Personalizado: ${producto}`,
      categoria: 'Personalizados',
      imagen: imagenSubida,
      imagenes: imagenSubida ? [imagenSubida] : [],
    };

    contexto.agregarProducto({
      producto: productoPersonalizado,
      cantidad: Number(cantidad) || 1,
      talla: 'Única',
      color: { nombre: color },
      tecnica: tecnica,
      notaOArchivo: `Cliente: ${nombre}. Descripción: ${descripcion}. Imagen: ${
        imagen?.name || 'No adjunta'
      }`,
    });

    setNombre('');
    setProducto('');
    setTecnica('');
    setColor('');
    setCantidad(1);
    setDescripcion('');
    setImagen(null);
    setVistaPrevia('');
    setEsError(false);

    if (inputImagen.current) {
      inputImagen.current.value = '';
    }

    setMensaje('¡Tu personalización se agregó al carrito de cotización!');
  };

  return (
    <section className="relative min-h-screen bg-transparent px-4 sm:px-6 py-10 overflow-hidden">
     
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 -left-10 w-44 h-44 rounded-[38px] rotate-12 bg-[#F7D89A]/50 border border-[#DF6D41]/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-44 right-[6%] w-24 h-24 rounded-full bg-[#AAA648]/22 border border-[#AAA648]/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 left-[8%] w-28 h-28 rounded-[30px] -rotate-12 bg-[#AAA648]/20 border border-[#AAA648]/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 right-[12%] w-48 h-48 rounded-full bg-[#F7D89A]/45"
      />

      <div className="relative z-10 mx-auto w-full max-w-3xl">
        {/* Encabezado editorial */}
        <div className="mb-8 text-center">
          <h1 className="font-[gotham-round,Roboto] text-3xl sm:text-4xl font-bold text-[#DF6D41] tracking-tight">
            Crea algo único
          </h1>

          <p className="mt-2 text-sm sm:text-base text-[#5E6B3B] font-normal max-w-xl mx-auto">
            Cuéntanos cómo deseas personalizar tu producto y súmale una imagen de
            referencia para cotizarlo.
          </p>
        </div>

        <form
          onSubmit={manejarEnvio}
          className="rounded-[30px] border border-[#9E3F1C]/40 bg-[#F7D89A] p-6 sm:p-8 shadow-[0_6px_16px_rgba(24,20,18,0.22),0_22px_48px_rgba(24,20,18,0.30),0_34px_68px_-12px_rgba(15,12,10,0.42)] space-y-6"
        >
          {/* Fila 1: Nombre y Cantidad */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-end">
            <div className="sm:col-span-8">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#9E3F1C]">
                Nombre del cliente
              </label>
              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Escribe tu nombre"
                required
                className="w-full rounded-2xl border border-[#DF6D41]/30 bg-[#FAF9F6] px-4 py-3 text-sm font-normal text-[#5E6B3B] placeholder:text-[#5E6B3B]/45 outline-none transition focus:border-[#AAA648] focus:bg-white"
              />
            </div>

            <div className="sm:col-span-4">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#9E3F1C]">
                Cantidad
              </label>
              <div className="flex items-center justify-between rounded-2xl border border-[#DF6D41]/30 bg-[#FAF9F6] px-3 py-2">
                <button
                  type="button"
                  onClick={() =>
                    setCantidad((prev) => Math.max(1, Number(prev) - 1))
                  }
                  aria-label="Disminuir cantidad"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#5E6B3B] shadow-2xs transition hover:bg-[#AAA648]/20 cursor-pointer"
                >
                  <Minus className="h-4 w-4" />
                </button>

                <input
                  type="number"
                  min="1"
                  value={cantidad}
                  onChange={(e) =>
                    setCantidad(Math.max(1, Number(e.target.value) || 1))
                  }
                  required
                  className="w-14 bg-transparent text-center text-sm font-semibold text-[#5E6B3B] outline-none"
                />

                <button
                  type="button"
                  onClick={() => setCantidad((prev) => Number(prev) + 1)}
                  aria-label="Aumentar cantidad"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#5E6B3B] shadow-2xs transition hover:bg-[#AAA648]/20 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

         
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#9E3F1C]">
                Producto que deseas personalizar
              </label>
              <select
                value={producto}
                onChange={(e) => setProducto(e.target.value)}
                required
                className="w-full rounded-2xl border border-[#DF6D41]/30 bg-[#FAF9F6] px-4 py-3 text-sm font-normal text-[#5E6B3B] outline-none transition focus:border-[#AAA648] focus:bg-white cursor-pointer"
              >
                <option value="">Selecciona un producto</option>
                {PRODUCTOS_OPCIONES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#9E3F1C]">
                Color o diseño base
              </label>
              <input
                type="text"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                placeholder="Ej. Negro, crema, diseño floral..."
                required
                className="w-full rounded-2xl border border-[#DF6D41]/30 bg-[#FAF9F6] px-4 py-3 text-sm font-normal text-[#5E6B3B] placeholder:text-[#5E6B3B]/45 outline-none transition focus:border-[#AAA648] focus:bg-white"
              />
            </div>
          </div>

          
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#9E3F1C]">
              Técnica de personalización
            </label>

            <input
              type="text"
              value={tecnica}
              onChange={() => {}}
              required
              tabIndex={-1}
              aria-hidden="true"
              className="sr-only"
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {TECNICAS_OPCIONES.map((tituloTecnica) => {
                const activa = tecnica === tituloTecnica;
                return (
                  <button
                    key={tituloTecnica}
                    type="button"
                    onClick={() => setTecnica(tituloTecnica)}
                    className={`rounded-2xl border px-4 py-3.5 text-center text-sm font-semibold tracking-wide transition cursor-pointer ${
                      activa
                        ? 'border-[#5E6B3B] bg-[#AAA648] text-[#FAF9F6] shadow-md'
                        : 'border-[#DF6D41]/25 bg-[#FAF9F6] text-[#5E6B3B] hover:bg-white hover:border-[#AAA648]'
                    }`}
                  >
                    {tituloTecnica}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-[24px] border border-[#DF6D41]/25 bg-[#FAF9F6]/95 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#9E3F1C]">
                  Imagen de referencia (opcional)
                </label>
                <p className="text-xs font-normal text-[#5E6B3B]">
                  Sube un logo, boceto o foto de ejemplo para guiar tu diseño.
                </p>
              </div>

              {vistaPrevia && (
                <button
                  type="button"
                  onClick={limpiarImagen}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-[#DF6D41] border border-[#DF6D41]/30 hover:bg-[#DF6D41] hover:text-[#FAF9F6] transition cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Quitar imagen
                </button>
              )}
            </div>

            <input
              ref={inputImagen}
              type="file"
              accept="image/*"
              onChange={(e) => actualizarImagen(e.target.files?.[0] || null)}
              className="hidden"
            />

            {!vistaPrevia ? (
              <button
                type="button"
                onClick={() => inputImagen.current?.click()}
                className="w-full rounded-[20px] border-2 border-dashed border-[#AAA648]/60 bg-white px-6 py-7 text-center transition hover:border-[#5E6B3B] hover:bg-[#FAF9F6] cursor-pointer flex flex-col items-center justify-center gap-2"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#AAA648]/20 text-[#5E6B3B]">
                  <ImagePlus className="h-6 w-6" />
                </div>
                <span className="text-sm font-medium text-[#5E6B3B]">
                  Haz clic aquí para subir tu imagen de referencia
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#DF6D41]">
                  <Upload className="h-3.5 w-3.5" />
                  PNG, JPG o WEBP
                </span>
              </button>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center rounded-[20px] border border-[#AAA648]/35 bg-white p-3.5 shadow-2xs">
                <div className="sm:col-span-5">
                  <div className="aspect-square w-full max-h-52 mx-auto overflow-hidden rounded-2xl bg-[#FAF9F6] border border-[#F7D89A]">
                    <img
                      src={vistaPrevia}
                      alt="Diseño seleccionado"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="sm:col-span-7 flex flex-col justify-between gap-3 text-left">
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#AAA648]/20 px-3 py-1 text-[11px] font-medium text-[#5E6B3B] mb-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#5E6B3B]" />
                      Vista previa lista
                    </span>
                    <p className="text-sm font-medium text-[#5E6B3B] break-all">
                      {imagen?.name || 'Imagen seleccionada'}
                    </p>
                    <p className="mt-1 text-xs font-normal text-[#5E6B3B]/80">
                      Esta referencia se adjuntará a tu solicitud en el carrito de
                      cotización.
                    </p>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => inputImagen.current?.click()}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF9F6] border border-[#AAA648]/40 px-4 py-2 text-xs font-medium text-[#5E6B3B] hover:bg-[#AAA648]/15 transition cursor-pointer"
                    >
                      <Upload className="h-3.5 w-3.5 text-[#5E6B3B]" />
                      Cambiar imagen
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#9E3F1C]">
              Descripción de tu solicitud
            </label>
            <textarea
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder="Cuéntanos medidas, ubicación del diseño, texto o detalles especiales..."
              required
              rows="3"
              className="w-full rounded-2xl border border-[#DF6D41]/30 bg-[#FAF9F6] p-4 text-sm font-normal text-[#5E6B3B] placeholder:text-[#5E6B3B]/45 outline-none transition focus:border-[#AAA648] focus:bg-white"
            />
          </div>

          {/* Botón enviar */}
          <button
            type="submit"
            className="w-full rounded-full bg-[#DF6D41] px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#FAF9F6] shadow-[0_12px_24px_rgba(24,20,18,0.25)] transition hover:bg-[#9E3F1C] cursor-pointer"
          >
            Agregar al carrito
          </button>

          {mensaje && (
            <div
              className={`rounded-2xl px-4 py-3 text-center text-sm font-medium ${
                esError
                  ? 'bg-red-50 text-red-700 border border-red-200'
                  : 'bg-[#FAF9F6] text-[#5E6B3B] border border-[#AAA648]/35'
              }`}
            >
              {mensaje}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}