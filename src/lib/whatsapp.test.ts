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

describe('linkWhatsApp', () => {
  it('arma link wa.me con texto codificado', () => {
    expect(linkWhatsApp('5491169000860', 'Hola! ¿Hay lugar?')).toBe(
      'https://wa.me/5491169000860?text=Hola!%20%C2%BFHay%20lugar%3F',
    );
  });
});
