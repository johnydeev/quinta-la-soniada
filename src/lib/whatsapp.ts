export interface Consulta {
  tipo: string;
  fecha: string;
  /** Fecha de salida (estadías). */
  salida?: string;
  personas?: string;
  nombre?: string;
  comentario?: string;
}

export function formatearFecha(iso: string): string {
  const [anio, mes, dia] = iso.split('-');
  return `${dia}/${mes}/${anio}`;
}

export function armarMensaje(nombreQuinta: string, c: Consulta): string {
  const lineas = [
    `Hola! Quiero consultar disponibilidad en ${nombreQuinta}.`,
    `Tipo: ${c.tipo}`,
    c.salida?.trim()
      ? `Fechas: del ${formatearFecha(c.fecha)} al ${formatearFecha(c.salida)}`
      : `Fecha: ${formatearFecha(c.fecha)}`,
  ];
  const opcionales: [string, string | undefined][] = [
    ['Personas', c.personas],
    ['Nombre', c.nombre],
    ['Comentario', c.comentario],
  ];
  for (const [etiqueta, valor] of opcionales) {
    if (valor?.trim()) lineas.push(`${etiqueta}: ${valor.trim()}`);
  }
  return lineas.join('\n');
}

export function linkWhatsApp(numero: string, texto: string): string {
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
}
