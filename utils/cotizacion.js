export const TOURS = [
  { id: 'uros', nombre: 'Islas Uros', precio: 40 },
  { id: 'taquile', nombre: 'Isla Taquile', precio: 90 },
  { id: 'amantani', nombre: 'Isla Amantaní', precio: 150 },
];

export const DESCUENTO_DESDE = 5;
export const PORCENTAJE_DESCUENTO = 0.10;

export function validarPersonas(texto) {
  if (String(texto).trim() === '') {
    return { ok: false, error: 'Ingresa la cantidad de personas.' };
  }
  const personas = Number(texto);
  if (!Number.isInteger(personas)) {
    return { ok: false, error: 'La cantidad debe ser un número entero.' };
  }
  if (personas < 1 || personas > 20) {
    return { ok: false, error: 'La cantidad debe estar entre 1 y 20 personas.' };
  }
  return { ok: true, personas };
}

export function calcularCotizacion(tour, personas) {
  const subtotal = tour.precio * personas;
  const aplicaDescuento = personas >= DESCUENTO_DESDE;
  const descuento = aplicaDescuento ? subtotal * PORCENTAJE_DESCUENTO : 0;
  const total = subtotal - descuento;
  return {
    subtotal,
    descuento,
    total,
    aplicaDescuento,
  };
}

export function formatearSoles(valor) {
  return valor.toFixed(2);
}