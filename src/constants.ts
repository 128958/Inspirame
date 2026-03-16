export const WORDS = [
  'Montaña', 'Reloj', 'Lluvia', 'Silencio', 'Viento', 
  'Espejo', 'Fuego', 'Sombra', 'Eco', 'Raíz',
  'Universo', 'Alma', 'Nebulosa', 'Eternidad', 'Luz'
];

export const OBJECTS = [
  'Bicicleta', 'Taza', 'Lámpara', 'Llave', 'Libro', 
  'Gafas', 'Reloj de arena', 'Brújula', 'Pluma', 'Cámara',
  'Cristal', 'Péndulo', 'Telescopio', 'Astrolabio', 'Prisma'
];

export const IMAGES = [
  '🏔️', '⏳', '🌧️', '🚲', '☕', '💡', '🔑', '📖', '👓', '🧭', '✒️', '📷', '🔥', '🌳', '👁️',
  '✨', '🌌', '🌙', '🔮', '🌀', '🧘', '🌟'
];

export const EMOJI_MEANINGS: Record<string, string> = {
  '🏔️': 'la inmensidad de la montaña',
  '⏳': 'el paso del tiempo',
  '🌧️': 'la purificación de la lluvia',
  '🚲': 'el viaje constante',
  '☕': 'la pausa reflexiva',
  '💡': 'el destello de una idea',
  '🔑': 'la apertura de nuevas puertas',
  '📖': 'la sabiduría antigua',
  '👓': 'una nueva perspectiva',
  '🧭': 'la búsqueda del norte',
  '✒️': 'la creación de historias',
  '📷': 'la captura del instante',
  '🔥': 'la chispa de la pasión',
  '🌳': 'el crecimiento arraigado',
  '👁️': 'la visión profunda',
  '✨': 'la magia invisible',
  '🌌': 'la inmensidad del cosmos',
  '🌙': 'la guía en la oscuridad',
  '🔮': 'la visión del futuro',
  '🌀': 'el ciclo infinito',
  '🧘': 'la paz interior',
  '🌟': 'la luz interior'
};

export interface ColorPalette {
  hex: string;
  rgb: string;
  cmyk: string;
  name: string;
}

export interface InspirationSpace {
  id: string;
  title: string;
  imageUrl: string;
  palette: ColorPalette[];
}

export const INSPIRATIONS: InspirationSpace[] = [
  {
    id: '1',
    title: 'Refugio en el Bosque',
    imageUrl: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&q=80&w=1000',
    palette: [
      { hex: '#2C4C3B', rgb: 'RGB(44, 76, 59)', cmyk: 'CMYK(42, 0, 22, 70)', name: 'Verde Pino' },
      { hex: '#8A9A86', rgb: 'RGB(138, 154, 134)', cmyk: 'CMYK(10, 0, 13, 40)', name: 'Musgo Suave' },
      { hex: '#D4D6C8', rgb: 'RGB(212, 214, 200)', cmyk: 'CMYK(1, 0, 7, 16)', name: 'Niebla Clara' },
      { hex: '#4A3B32', rgb: 'RGB(74, 59, 50)', cmyk: 'CMYK(0, 20, 32, 71)', name: 'Corteza Oscura' }
    ]
  },
  {
    id: '2',
    title: 'Desierto al Atardecer',
    imageUrl: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&q=80&w=1000',
    palette: [
      { hex: '#E07A5F', rgb: 'RGB(224, 122, 95)', cmyk: 'CMYK(0, 46, 58, 12)', name: 'Terracota' },
      { hex: '#F4A261', rgb: 'RGB(244, 162, 97)', cmyk: 'CMYK(0, 34, 60, 4)', name: 'Arena Cálida' },
      { hex: '#E9C46A', rgb: 'RGB(233, 196, 106)', cmyk: 'CMYK(0, 16, 55, 9)', name: 'Sol Poniente' },
      { hex: '#264653', rgb: 'RGB(38, 70, 83)', cmyk: 'CMYK(54, 16, 0, 67)', name: 'Sombra Profunda' }
    ]
  },
  {
    id: '3',
    title: 'Océano Profundo',
    imageUrl: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&q=80&w=1000',
    palette: [
      { hex: '#03045E', rgb: 'RGB(3, 4, 94)', cmyk: 'CMYK(97, 96, 0, 63)', name: 'Abismo Azul' },
      { hex: '#0077B6', rgb: 'RGB(0, 119, 182)', cmyk: 'CMYK(100, 35, 0, 29)', name: 'Marea Alta' },
      { hex: '#00B4D8', rgb: 'RGB(0, 180, 216)', cmyk: 'CMYK(100, 17, 0, 15)', name: 'Aguas Claras' },
      { hex: '#CAF0F8', rgb: 'RGB(202, 240, 248)', cmyk: 'CMYK(19, 3, 0, 3)', name: 'Espuma de Mar' }
    ]
  },
  {
    id: '4',
    title: 'Estudio Minimalista',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000',
    palette: [
      { hex: '#F8F9FA', rgb: 'RGB(248, 249, 250)', cmyk: 'CMYK(1, 0, 0, 2)', name: 'Blanco Puro' },
      { hex: '#DEE2E6', rgb: 'RGB(222, 226, 230)', cmyk: 'CMYK(3, 2, 0, 10)', name: 'Gris Suave' },
      { hex: '#ADB5BD', rgb: 'RGB(173, 181, 189)', cmyk: 'CMYK(8, 4, 0, 26)', name: 'Acero Claro' },
      { hex: '#495057', rgb: 'RGB(73, 80, 87)', cmyk: 'CMYK(16, 8, 0, 66)', name: 'Carbón' }
    ]
  }
];

export interface OrigamiShape {
  points: { x: number, y: number }[];
  edges: [number, number][];
}

export const SHAPES: Record<string, OrigamiShape> = {
  cosmicStar: {
    points: [
      { x: 0.5, y: 0.5 }, // 0: center
      // Inner ring (flower) - radius 0.15
      { x: 0.65, y: 0.5 }, { x: 0.606, y: 0.606 }, { x: 0.5, y: 0.65 }, { x: 0.394, y: 0.606 },
      { x: 0.35, y: 0.5 }, { x: 0.394, y: 0.394 }, { x: 0.5, y: 0.35 }, { x: 0.606, y: 0.394 },
      // Middle ring (star inner corners) - radius 0.25, offset 22.5 deg
      { x: 0.731, y: 0.596 }, { x: 0.596, y: 0.731 }, { x: 0.404, y: 0.731 }, { x: 0.269, y: 0.596 },
      { x: 0.269, y: 0.404 }, { x: 0.404, y: 0.269 }, { x: 0.596, y: 0.269 }, { x: 0.731, y: 0.404 },
      // Outer ring (star tips) - radius 0.45
      { x: 0.95, y: 0.5 }, { x: 0.818, y: 0.818 }, { x: 0.5, y: 0.95 }, { x: 0.182, y: 0.818 },
      { x: 0.05, y: 0.5 }, { x: 0.182, y: 0.182 }, { x: 0.5, y: 0.05 }, { x: 0.818, y: 0.182 }
    ],
    edges: [
      // Center to inner
      [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7], [0, 8],
      // Flower petals (interlacing)
      [1, 3], [2, 4], [3, 5], [4, 6], [5, 7], [6, 8], [7, 1], [8, 2],
      // Inner to middle
      [1, 9], [2, 9], [2, 10], [3, 10], [3, 11], [4, 11], [4, 12], [5, 12],
      [5, 13], [6, 13], [6, 14], [7, 14], [7, 15], [8, 15], [8, 16], [1, 16],
      // Star outline (middle to outer)
      [17, 9], [9, 18], [18, 10], [10, 19], [19, 11], [11, 20], [20, 12], [12, 21],
      [21, 13], [13, 22], [22, 14], [14, 23], [23, 15], [15, 24], [24, 16], [16, 17],
      // Extra interlacing threads
      [17, 1], [18, 2], [19, 3], [20, 4], [21, 5], [22, 6], [23, 7], [24, 8]
    ]
  }
};
