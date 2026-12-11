import { crearProducto } from "../models/Producto";

export const PRODUCTOS = [
  
  crearProducto({
    id: 'kit-termo-taza',
    slug: 'kit-termo-y-taza',
    nombre: 'Kit Termo y Taza',
    imagenes: ['/imagenes/temporada-kit-termo.jpg'],
    seccion: 'temporada',
    tecnicasPermitidas: ['laser', 'sublimado'],
    tallas: ['Única'],
    colores: [
      { nombre: 'Gris / Azul', hex: '#64748B', aptoSublimado: false },
      { nombre: 'Blanco', hex: '#FFFFFF', aptoSublimado: true },
    ],
    especificaciones: {
      material: 'Acero inoxidable térmico + Cerámica',
      acabado: 'Grabado láser en termo y sublimado en taza',
      cuidados: 'Lavar a mano con esponja suave',
    },
  }),
  crearProducto({
    id: 'esferas-navidenas',
    slug: 'esferas-navidenas',
    nombre: 'Esferas Navideñas',
    imagenes: ['/imagenes/temporada-esferas.jpg'],
    seccion: 'temporada',
    tecnicasPermitidas: ['sublimado', 'laser'],
    tallas: ['Única'],
    colores: [
      { nombre: 'Transparente / Rojo', hex: '#DC2626', aptoSublimado: true },
    ],
    especificaciones: {
      material: 'Acrílico cristalino con lazo decorativo',
      acabado: 'Rotulación personalizada con nombre',
      cuidados: 'Limpiar con paño seco suave',
    },
  }),
  crearProducto({
    id: 'kit-ejecutivo',
    slug: 'kit-ejecutivo',
    nombre: 'Kit ejecutivo',
    imagenes: ['/imagenes/temporada-kit-ejecutivo.jpg'],
    seccion: 'temporada',
    tecnicasPermitidas: ['laser'],
    tallas: ['Única'],
    colores: [
      { nombre: 'Negro Mate', hex: '#111111', aptoSublimado: false },
    ],
    especificaciones: {
      material: 'Libreta pasta dura, termo metálico, bolígrafo y llavero',
      acabado: 'Grabado láser corporativo de precisión',
      cuidados: 'Uso diario / oficina',
    },
  }),
];