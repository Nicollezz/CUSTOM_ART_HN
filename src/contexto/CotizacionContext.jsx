import { createContext, useContext, useEffect, useState } from 'react';
import { crearItemCotizacion } from '../models/ItemCotizacion';

const CotizacionContexto = createContext(null);

export function CotizacionProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const guardado = localStorage.getItem('custom_art_cotizacion');
      return guardado ? JSON.parse(guardado) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('custom_art_cotizacion', JSON.stringify(items));
    } catch {
  
    }
  }, [items]);

  const agregarProducto = (datos) => {
    const nuevoItem = crearItemCotizacion(datos);
    setItems((prev) => {
      const existe = prev.find((i) => i.idUnico === nuevoItem.idUnico);
      if (existe) {
        return prev.map((i) =>
          i.idUnico === nuevoItem.idUnico
            ? { ...i, cantidad: i.cantidad + nuevoItem.cantidad }
            : i
        );
      }
      return [...prev, nuevoItem];
    });
  };

  const actualizarCantidad = (idUnico, nuevaCantidad) => {
    if (nuevaCantidad <= 0) {
      setItems((prev) => prev.filter((i) => i.idUnico !== idUnico));
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.idUnico === idUnico ? { ...i, cantidad: nuevaCantidad } : i
      )
    );
  };

  const actualizarTalla = (idUnico, nuevaTalla) => {
    setItems((prev) =>
      prev.map((i) =>
        i.idUnico === idUnico ? { ...i, talla: nuevaTalla } : i
      )
    );
  };

  const eliminarProducto = (idUnico) => {
    setItems((prev) => prev.filter((i) => i.idUnico !== idUnico));
  };

  const limpiarCotizacion = () => setItems([]);

  const totalUnidades = items.reduce((acc, item) => acc + item.cantidad, 0);

  return (
    <CotizacionContexto.Provider
      value={{
        items,
        totalUnidades,
        totalArticulos: totalUnidades,
        agregarProducto,
        actualizarCantidad,
        actualizarTalla,
        eliminarProducto,
        limpiarCotizacion,
      }}
    >
      {children}
    </CotizacionContexto.Provider>
  );
}

export function useCotizacion() {
  const ctx = useContext(CotizacionContexto);
  if (!ctx) {
    throw new Error('useCotizacion debe usarse dentro de CotizacionProvider');
  }
  return ctx;
}