export function crearItemCotizacion({
  producto,
  cantidad = 1,
  talla = 'M',
  color = null,
  tecnica = null,
  notaOArchivo = '',
}) {
  const colorNombre = color?.nombre || 'Estándar';
  const tecnicaNombre = tecnica || 'catálogo';

  return {
    idUnico: `${producto.id}-${talla}-${colorNombre}-${tecnicaNombre}`,
    producto,
    cantidad,
    talla,
    color,
    tecnica,
    notaOArchivo,
  };
}