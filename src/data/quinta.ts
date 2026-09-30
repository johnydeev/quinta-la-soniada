export const quinta = {
  nombre: 'Quinta La Soñada',
  eslogan: 'Pileta, glorieta, quincho y un parque enorme para tus eventos, días de campo y escapadas.',
  descripcion:
    'Quinta La Soñada: alquiler para eventos de hasta 150 personas, días de campo y estadías de fin de semana. Consultá disponibilidad por WhatsApp.',
  whatsapp: '5491169000860',
  whatsappVisible: '+54 9 11 6900-0860',
  mensajeGenerico: 'Hola! Quiero consultar por Quinta La Soñada.',
  zona: 'Ranchos, provincia de Buenos Aires',
  mapsUrl: 'https://maps.app.goo.gl/qqSQBgk9tGUWazyE6',
  geo: { lat: -35.504398, lng: -58.304743 },
};

export type TipoId = 'evento' | 'dia' | 'estadia';

export interface Uso {
  id: TipoId;
  slug: string;
  titulo: string;
  etiqueta: string;
  descripcion: string;
  capacidad: string;
  seo: { titulo: string; descripcion: string };
  h1: string;
  bajada: string;
  /** Ruta relativa a src/assets/fotos. */
  heroFoto: string;
  heroAlt: string;
  parrafos: string[];
  idealPara: string[];
  /** Áreas de galería a mostrar, en orden. */
  areas: string[];
}

export const usos: Uso[] = [
  {
    id: 'evento',
    slug: 'eventos',
    titulo: 'Eventos',
    etiqueta: 'Evento',
    descripcion: 'Cumpleaños, casamientos, quinces y reuniones de empresa, con quincho, glorieta y parque.',
    capacidad: 'Hasta 150 personas',
    seo: {
      titulo: 'Quinta para eventos en Ranchos hasta 150 personas | Quinta La Soñada',
      descripcion:
        'Alquiler de quinta para eventos en Ranchos: cumpleaños, casamientos, fiestas de 15 y eventos de empresa hasta 150 personas. Quincho, glorieta, pileta y parque. Consultá por WhatsApp.',
    },
    h1: 'Quinta para eventos en Ranchos',
    bajada: 'Cumpleaños, casamientos, fiestas de 15 y eventos de empresa de hasta 150 personas.',
    heroFoto: 'pileta/06-glorieta-de-paja.jpeg',
    heroAlt: 'Glorieta de paja junto a la pileta de Quinta La Soñada',
    parrafos: [
      'Quinta La Soñada es un espacio al aire libre en Ranchos, provincia de Buenos Aires, pensado para celebrar con hasta 150 invitados. El predio combina un parque amplio y arbolado, una glorieta de paja junto a la pileta y un quincho con parrilla y horno de barro.',
      'La glorieta y el patio con guirnaldas de luces arman el ambiente para la noche, mientras el parque deja lugar de sobra para mesas, juegos y una pista. El quincho resuelve la comida: parrilla, horno de barro y una mesa grande para compartir.',
      'Cada evento es distinto, así que la disponibilidad y las condiciones se arreglan por WhatsApp. Contanos qué querés celebrar, la fecha y la cantidad de invitados.',
    ],
    idealPara: ['Cumpleaños', 'Casamientos', 'Fiestas de 15', 'Eventos de empresa', 'Bautismos y comuniones', 'Reuniones familiares'],
    areas: ['pileta', 'quincho', 'parque', 'casa'],
  },
  {
    id: 'dia',
    slug: 'dia-de-campo',
    titulo: 'Día de campo',
    etiqueta: 'Día de campo',
    descripcion: 'Pileta, parrilla y parque para disfrutar el día completo. Sin pernocte.',
    capacidad: 'Hasta 30 personas',
    seo: {
      titulo: 'Día de campo con pileta en Ranchos hasta 30 personas | Quinta La Soñada',
      descripcion:
        'Alquilá la quinta por el día en Ranchos: pileta, glorieta, quincho con parrilla y parque para grupos de hasta 30 personas. Sin pernocte. Consultá disponibilidad por WhatsApp.',
    },
    h1: 'Día de campo con pileta en Ranchos',
    bajada: 'Pileta, parrilla y parque para tu grupo, por el día. Hasta 30 personas.',
    heroFoto: 'pileta/01-pileta-con-escalera.jpeg',
    heroAlt: 'Pileta con escalera y glorieta de paja en Quinta La Soñada',
    parrafos: [
      'Un día de campo en Quinta La Soñada es la forma más simple de salir de la ciudad con familia o amigos: llegan a la mañana, disfrutan la pileta y el parque, y se van a la tarde. Sin pernocte, para grupos de hasta 30 personas.',
      'La pileta tiene solárium y escalera de acceso, y al lado está la glorieta de paja para la sombra. El quincho tiene parrilla y horno de barro para el asado o las pizzas, y el parque suma cancha de vóley, arco de fútbol y juegos para los chicos.',
      'Escribinos por WhatsApp con la fecha y la cantidad de personas y te pasamos disponibilidad y condiciones.',
    ],
    idealPara: ['Asado con amigos', 'Salidas en familia', 'Cumpleaños chicos', 'Despedidas', 'Encuentros de trabajo', 'Días de pileta'],
    areas: ['pileta', 'quincho', 'parque'],
  },
  {
    id: 'estadia',
    slug: 'fin-de-semana',
    titulo: 'Fin de semana / estadía',
    etiqueta: 'Estadía',
    descripcion: 'La casa y todo el predio para quedarse: living, comedor, cocina y parque.',
    capacidad: 'Hasta 20 personas',
    seo: {
      titulo: 'Quinta para alquilar el fin de semana en Ranchos | Quinta La Soñada',
      descripcion:
        'Alquiler de quinta con casa para el fin de semana en Ranchos, hasta 20 personas: living, comedor con estufa a leña, cocina, pileta, quincho y parque. Consultá por WhatsApp.',
    },
    h1: 'Quinta para el fin de semana en Ranchos',
    bajada: 'La casa y todo el predio para tu grupo. Hasta 20 personas.',
    heroFoto: 'casa/06-exterior-de-la-casa.jpeg',
    heroAlt: 'Exterior de la casa de Quinta La Soñada rodeada de árboles',
    parrafos: [
      'Para quedarse más de un día, Quinta La Soñada ofrece la casa y todo el predio para grupos de hasta 20 personas. Es una escapada tranquila en Ranchos, provincia de Buenos Aires, con aire libre de sobra.',
      'La casa tiene living, comedor con estufa a leña, cocina y una galería cerrada. Afuera esperan la pileta con la glorieta de paja, el quincho con parrilla y horno de barro, y un parque grande con cancha de vóley y juegos.',
      'Consultanos por WhatsApp las fechas que te interesan y la cantidad de personas, y te respondemos con disponibilidad y condiciones.',
    ],
    idealPara: ['Escapadas de fin de semana', 'Grupos de amigos', 'Familias grandes', 'Retiros', 'Fines de semana largos', 'Festejos de varios días'],
    areas: ['casa', 'pileta', 'quincho', 'parque'],
  },
];

export const areas: { slug: string; titulo: string; descripcion: string }[] = [
  { slug: 'pileta', titulo: 'Pileta y glorieta', descripcion: 'Pileta con solárium y glorieta de paja rodeada de jardín.' },
  { slug: 'quincho', titulo: 'Quincho y parrilla', descripcion: 'Quincho con parrilla, horno de barro y mesa para compartir.' },
  { slug: 'casa', titulo: 'La casa', descripcion: 'Living, comedor con estufa a leña, cocina y galería.' },
  { slug: 'parque', titulo: 'Parque y deportes', descripcion: 'Parque arbolado con cancha de vóley, arco de fútbol y juegos.' },
];

export const instalaciones: string[] = [
  'Pileta con solárium',
  'Glorieta de paja',
  'Quincho con parrilla',
  'Horno de barro',
  'Living y comedor',
  'Estufa a leña',
  'Cocina equipada',
  'Galería',
  'Parque arbolado',
  'Cancha de vóley',
  'Arco de fútbol',
  'Juegos infantiles',
];
