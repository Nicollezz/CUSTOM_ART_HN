export function crearProducto({
  id,
  slug,
  nombre,
  imagenes = [],
  seccion = 'catalogo', 
  tecnicasPermitidas = [], 
  colores = [], 
  tallas = ['S', 'M', 'L', 'XL'],
  especificaciones = {},
}) {
  return {
    id,
    slug,
    nombre,
    imagenes,
    seccion,
    tecnicasPermitidas,
    colores,
    tallas,
    especificaciones: {
      material: especificaciones.material || 'Consultar disponibilidad',
      acabado: especificaciones.acabado || 'Personalización de alta durabilidad',
      cuidados: especificaciones.cuidados || 'Lavar al revés con agua fría',
    },
  };
}