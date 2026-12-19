import { describe, expect, it } from 'vitest';
import { armarMensaje, formatearFecha, linkWhatsApp } from './whatsapp';

describe('formatearFecha', () => {
  it('pasa yyyy-mm-dd a dd/mm/yyyy', () => {
    expect(formatearFecha('2026-11-15')).toBe('15/11/2026');
  });
});

describe('armarMensaje', () => {
  it('incluye todos los campos completos', () => {
    const msg = armarMensaje('Quinta La Soñada', {
      tipo: 'Evento', fecha: '2026-11-15', personas: '80', nombre: 'Juan', comentario: 'Cumple de 40',
    });
    expect(msg).toBe(
      'Hola! Quiero consultar disponibilidad en Quinta La Soñada.\n' +
      'Tipo: Evento\nFecha: 15/11/2026\nPersonas: 80\nNombre: Juan\nComentario: Cumple de 40',
    );
  });

  it('omite campos opcionales vacíos o con espacios', () => {
    const msg = armarMensaje('Quinta La Soñada', {
      tipo: 'Día de campo', fecha: '2026-12-01', personas: '', nombre: '  ', comentario: '',
    });
    expect(msg).toBe(
      'Hola! Quiero consultar disponibilidad en Quinta La Soñada.\nTipo: Día de campo\nFecha: 01/12/2026',
    );
  });
});

describe('armarMensaje con salida', () => {
  it('muestra el rango cuando hay fecha de salida', () => {
    const msg = armarMensaje('Quinta La Soñada', {
      tipo: 'Estadía', fecha: '2026-11-13', salida: '2026-11-15', personas: '12',
    });
    expect(msg).toBe(
      'Hola! Quiero consultar disponibilidad en Quinta La Soñada.\n' +
      'Tipo: Estadía\nFechas: del 13/11/2026 al 15/11/2026\nPersonas: 12',
    );
  });

  it('ignora una salida vacía', () => {
    const msg = armarMensaje('Quinta La Soñada', { tipo: 'Evento', fecha: '2026-11-13', salida: '' });
    expect(msg).toContain('Fecha: 13/11/2026');
    expect(msg).not.toContain('Fechas:');
  });
});

describe('linkWhatsApp', () => {
  it('arma link wa.me con texto codificado', () => {
    expect(linkWhatsApp('5491169000860', 'Hola! ¿Hay lugar?')).toBe(
      'https://wa.me/5491169000860?text=Hola!%20%C2%BFHay%20lugar%3F',
    );
  });
});
