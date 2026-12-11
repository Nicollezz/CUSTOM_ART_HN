
import { useState, useRef } from 'react';
import { useCotizacion } from '../contexto/CotizacionContext';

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

  const inputImagen = useRef(null);

  const manejarEnvio = (e) => {
    e.preventDefault();

    if (!contexto?.agregarProducto) {
      setMensaje('No se pudo agregar al carrito.');
      return;
    }

    const productoPersonalizado = {
      id: `personalizado-${Date.now()}`,
      nombre: `Personalizado: ${producto}`,
      categoria: 'Personalizados',
      imagenes: vistaPrevia ? [vistaPrevia] : [],
    };

    contexto.agregarProducto({
      producto: productoPersonalizado,
      cantidad: Number(cantidad),
      talla: 'Única',
      color: { nombre: color },
      tecnica: tecnica,
      notaOArchivo: `Cliente: ${nombre}. Descripción: ${descripcion}. Imagen: ${imagen?.name || 'No adjunta'}`,
    });

    // Limpiar todos los campos
    setNombre('');
    setProducto('');
    setTecnica('');
    setColor('');
    setCantidad(1);
    setDescripcion('');
    setImagen(null);
    setVistaPrevia('');

    // Limpiar el campo de imagen
    if (inputImagen.current) {
      inputImagen.current.value = '';
    }

    setMensaje('¡Tu personalización se agregó al carrito de cotización!');
  };

  return (
    <section className="min-h-screen bg-[#FAF9F6] px-4 py-8">
      <div className="mx-auto w-full max-w-xl">

        <h1 className="mb-2 text-center text-2xl font-bold text-[#DF6D41]">
          Crea algo único
        </h1>

        <p className="mb-6 text-center text-sm text-gray-500">
          Cuéntanos cómo deseas personalizar tu producto.
        </p>

        <form
          onSubmit={manejarEnvio}
          className="space-y-4 rounded-2xl bg-white p-6 shadow-lg"
        >

          <div>
            <label className="mb-1 block text-sm font-semibold">
              Nombre del cliente
            </label>

            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Escribe tu nombre"
              required
              className="w-full rounded-xl border border-gray-300 p-3 text-sm outline-none focus:border-[#DF6D41]"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold">
              Producto que deseas personalizar
            </label>

            <select
              value={producto}
              onChange={(e) => setProducto(e.target.value)}
              required
              className="w-full rounded-xl border border-gray-300 p-3 text-sm"
            >
              <option value="">Selecciona un producto</option>
              <option value="Camisa">Camisa</option>
              <option value="Taza">Taza</option>
              <option value="Termo">Termo</option>
              <option value="Gorra">Gorra</option>
              <option value="Libreta">Libreta</option>
              <option value="Otro">Otro</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold">
              Técnica de personalización
            </label>

            <select
              value={tecnica}
              onChange={(e) => setTecnica(e.target.value)}
              required
              className="w-full rounded-xl border border-gray-300 p-3 text-sm"
            >
              <option value="">Selecciona una técnica</option>
              <option value="Sublimado">Sublimado</option>
              <option value="Bordado">Bordado</option>
              <option value="Grabado láser">Grabado láser</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold">
              Color o diseño
            </label>

            <input
              type="text"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              placeholder="Ejemplo: color negro, diseño floral..."
              required
              className="w-full rounded-xl border border-gray-300 p-3 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold">
              Cantidad
            </label>

            <input
              type="number"
              min="1"
              value={cantidad}
              onChange={(e) => setCantidad(e.target.value)}
              required
              className="w-full rounded-xl border border-gray-300 p-3 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold">
              Imagen de referencia (opcional)
            </label>

            <input
              ref={inputImagen}
              type="file"
              accept="image/*"
              onChange={(e) => {
                const archivo = e.target.files[0];

                setImagen(archivo || null);

                if (archivo) {
                  setVistaPrevia(URL.createObjectURL(archivo));
                } else {
                  setVistaPrevia('');
                }
              }}
              className="w-full rounded-xl border border-gray-300 p-3 text-sm"
            />

            {imagen && (
              <p className="mt-2 text-sm text-gray-500">
                Imagen seleccionada: {imagen.name}
              </p>
            )}

            {vistaPrevia && (
              <div className="mt-3">
                <p className="mb-2 text-sm font-medium">
                  Vista previa:
                </p>

                <img
                  src={vistaPrevia}
                  alt="Diseño seleccionado"
                  className="h-40 w-40 rounded-xl border object-cover"
                />
              </div>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold">
              Descripción de tu solicitud
            </label>

            <textarea
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder="Describe cómo deseas tu producto..."
              required
              rows="3"
              className="w-full rounded-xl border border-gray-300 p-3 text-sm outline-none focus:border-[#DF6D41]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-[#DF6D41] px-5 py-3 text-sm font-bold text-white transition hover:opacity-90"
          >
            Agregar al carrito
          </button>

          {mensaje && (
            <p className="rounded-xl bg-[#F7D89A] p-3 text-center text-sm font-semibold text-[#7C782E]">
              {mensaje}
            </p>
          )}

        </form>
      </div>
    </section>
  );
}
