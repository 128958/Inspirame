import { ColorPalette, InspirationSpace } from '../constants';

function hexToRgb(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `RGB(${r}, ${g}, ${b})`;
}

function hexToCmyk(hex: string) {
  let r = parseInt(hex.slice(1, 3), 16) / 255;
  let g = parseInt(hex.slice(3, 5), 16) / 255;
  let b = parseInt(hex.slice(5, 7), 16) / 255;
  let k = 1 - Math.max(r, g, b);
  if (k === 1) return `CMYK(0, 0, 0, 100)`;
  let c = Math.round(((1 - r - k) / (1 - k)) * 100);
  let m = Math.round(((1 - g - k) / (1 - k)) * 100);
  let y = Math.round(((1 - b - k) / (1 - k)) * 100);
  k = Math.round(k * 100);
  return `CMYK(${c}, ${m}, ${y}, ${k})`;
}

const rawData = [
  { t: 'Refugio en el Bosque', s: 'forest', h: ['#2C4C3B', '#8A9A86', '#D4D6C8', '#4A3B32'], n: ['Verde Pino', 'Musgo Suave', 'Niebla Clara', 'Corteza Oscura'] },
  { t: 'Desierto al Atardecer', s: 'desert', h: ['#E07A5F', '#F4A261', '#E9C46A', '#264653'], n: ['Terracota', 'Arena Cálida', 'Sol Poniente', 'Sombra Profunda'] },
  { t: 'Océano Profundo', s: 'ocean', h: ['#03045E', '#0077B6', '#00B4D8', '#CAF0F8'], n: ['Abismo Azul', 'Marea Alta', 'Aguas Claras', 'Espuma de Mar'] },
  { t: 'Estudio Minimalista', s: 'minimal', h: ['#F8F9FA', '#DEE2E6', '#ADB5BD', '#495057'], n: ['Blanco Puro', 'Gris Suave', 'Acero Claro', 'Carbón'] },
  { t: 'Aurora Boreal', s: 'aurora', h: ['#0B132B', '#1C2541', '#3A506B', '#5BC0BE'], n: ['Cielo Nocturno', 'Azul Profundo', 'Crepúsculo', 'Luz Boreal'] },
  { t: 'Ciudad de Neón', s: 'neon', h: ['#0F0C29', '#302B63', '#24243E', '#FF007F'], n: ['Noche Urbana', 'Púrpura Profundo', 'Asfalto Oscuro', 'Rosa Neón'] },
  { t: 'Atardecer en la Playa', s: 'beach', h: ['#FF7E67', '#FFB37C', '#FFE8A1', '#84B4C8'], n: ['Cielo Coral', 'Naranja Suave', 'Arena Dorada', 'Brisa Marina'] },
  { t: 'Montañas Nevadas', s: 'snow', h: ['#E0E1DD', '#778DA9', '#415A77', '#1B263B'], n: ['Nieve Fresca', 'Gris Glaciar', 'Azul Alpino', 'Roca Oscura'] },
  { t: 'Jardín Botánico', s: 'garden', h: ['#2D6A4F', '#40916C', '#52B788', '#74C69D'], n: ['Hoja Oscura', 'Helecho', 'Menta Fresca', 'Brote Nuevo'] },
  { t: 'Galaxia Lejana', s: 'galaxy', h: ['#10002B', '#240046', '#3C096C', '#5A189A'], n: ['Vacío Espacial', 'Nebulosa Oscura', 'Polvo Estelar', 'Púrpura Cósmico'] },
  { t: 'Café Vintage', s: 'coffee', h: ['#3E2723', '#4E342E', '#5D4037', '#D7CCC8'], n: ['Espresso', 'Grano Tostado', 'Madera Envejecida', 'Espuma de Leche'] },
  { t: 'Arquitectura Brutalista', s: 'brutalist', h: ['#212529', '#343A40', '#495057', '#CED4DA'], n: ['Sombra de Concreto', 'Cemento Húmedo', 'Pilar Gris', 'Luz de Ventana'] },
  { t: 'Arrecife de Coral', s: 'coral', h: ['#F94144', '#F3722C', '#F8961E', '#F9C74F'], n: ['Coral Rojo', 'Anémona', 'Pez Payaso', 'Esponja Dorada'] },
  { t: 'Campo de Lavanda', s: 'lavender', h: ['#4A4E69', '#9A8C98', '#C9ADA7', '#F2E9E4'], n: ['Tallo Oscuro', 'Pétalo Seco', 'Lila Suave', 'Luz de Tarde'] },
  { t: 'Cueva de Cristal', s: 'crystal', h: ['#003049', '#D62828', '#F77F00', '#FCBF49'], n: ['Profundidad', 'Rubí', 'Ámbar', 'Cuarzo Dorado'] },
  { t: 'Mercado de Especias', s: 'spice', h: ['#7F4F24', '#936639', '#A68A64', '#B6AD90'], n: ['Canela', 'Nuez Moscada', 'Comino', 'Cardamomo'] },
  { t: 'Templo Antiguo', s: 'temple', h: ['#606C38', '#283618', '#FEFAE0', '#DDA15E'], n: ['Musgo Antiguo', 'Piedra Sombra', 'Mármol Desgastado', 'Oro Envejecido'] },
  { t: 'Tormenta Eléctrica', s: 'storm', h: ['#2B2D42', '#8D99AE', '#EDF2F4', '#EF233C'], n: ['Nube Negra', 'Gris Tormenta', 'Relámpago', 'Alerta Roja'] },
  { t: 'Bosque de Otoño', s: 'autumn', h: ['#582F0E', '#7F4F24', '#936639', '#A68A64'], n: ['Tierra Húmeda', 'Hoja Seca', 'Corteza', 'Luz Filtrada'] },
  { t: 'Glaciar Ártico', s: 'glacier', h: ['#0077B6', '#0096C7', '#00B4D8', '#48CAE4'], n: ['Hielo Profundo', 'Agua Helada', 'Reflejo Azul', 'Cielo Polar'] },
  { t: 'Oasis Escondido', s: 'oasis', h: ['#006D77', '#83C5BE', '#EDF6F9', '#FFDDD2'], n: ['Agua de Manantial', 'Palmera', 'Arena Blanca', 'Flor del Desierto'] },
  { t: 'Calle de Tokio', s: 'tokyo', h: ['#1A1A24', '#2F2F4F', '#E94560', '#533483'], n: ['Callejón', 'Sombra Urbana', 'Letrero Neón', 'Cielo Nocturno'] },
  { t: 'Atardecer Marciano', s: 'mars', h: ['#6F1D1B', '#BB9457', '#432818', '#99582A'], n: ['Cielo Rojo', 'Polvo Estelar', 'Roca Oscura', 'Óxido'] },
  { t: 'Selva Tropical', s: 'jungle', h: ['#132A13', '#31572C', '#4F772D', '#90A955'], n: ['Sombra de Dosel', 'Hoja Tropical', 'Liana', 'Luz de Selva'] },
  { t: 'Ruinas Olvidadas', s: 'ruins', h: ['#344E41', '#3A5A40', '#588157', '#A3B18A'], n: ['Piedra Cubierta', 'Hiedra', 'Musgo Claro', 'Luz Antigua'] },
  { t: 'Laboratorio Futurista', s: 'lab', h: ['#14213D', '#FCA311', '#E5E5E5', '#FFFFFF'], n: ['Panel Oscuro', 'Luz de Alerta', 'Acero Inoxidable', 'Blanco Clínico'] },
  { t: 'Cabaña de Invierno', s: 'cabin', h: ['#220901', '#621708', '#941B0C', '#BC3908'], n: ['Madera Quemada', 'Ladrillo Oscuro', 'Fuego Vivo', 'Brasa'] },
  { t: 'Festival de Luces', s: 'festival', h: ['#FF006E', '#8338EC', '#3A86FF', '#FFBE0B'], n: ['Farol Rosa', 'Cielo Místico', 'Rayo Azul', 'Chispa Dorada'] },
  { t: 'Amanecer en la Sabana', s: 'savanna', h: ['#CB997E', '#DDBEA9', '#FFE8D6', '#B7B7A4'], n: ['Tierra Seca', 'Hierba Alta', 'Luz de Mañana', 'Sombra de Acacia'] },
  { t: 'Profundidades Marinas', s: 'deepsea', h: ['#001219', '#005F73', '#0A9396', '#94D2BD'], n: ['Fosa Oceánica', 'Corriente Oscura', 'Agua Turquesa', 'Bioluminiscencia'] },
  { t: 'Taller de Cerámica', s: 'pottery', h: ['#B6AD90', '#A68A64', '#936639', '#7F4F24'], n: ['Arcilla Cruda', 'Torno', 'Barro Húmedo', 'Horno'] },
  { t: 'Biblioteca Clásica', s: 'library', h: ['#283618', '#606C38', '#DDA15E', '#BC6C25'], n: ['Estante Oscuro', 'Lomo de Cuero', 'Página Amarilla', 'Madera Pulida'] },
  { t: 'Jardín Zen', s: 'zen', h: ['#6C584C', '#A98467', '#ADC178', '#DDE5B6'], n: ['Piedra Lisa', 'Arena Rastrillada', 'Bambú Joven', 'Luz de Paz'] },
  { t: 'Metrópolis Ciberpunk', s: 'cyberpunk', h: ['#7400B8', '#6930C3', '#5E60CE', '#4EA8DE'], n: ['Cielo Contaminado', 'Holograma', 'Cableado', 'Luz de Pantalla'] },
  { t: 'Campo de Girasoles', s: 'sunflower', h: ['#FF9F1C', '#FFBF69', '#FFFFFF', '#CBF3F0'], n: ['Pétalo Naranja', 'Centro Dorado', 'Nube Blanca', 'Cielo Despejado'] },
  { t: 'Noche Estrellada', s: 'starry', h: ['#03071E', '#370617', '#6A040F', '#9D0208'], n: ['Cielo Profundo', 'Nebulosa Roja', 'Polvo Cósmico', 'Estrella Fugaz'] },
  { t: 'Cañón del Colorado', s: 'canyon', h: ['#D62828', '#F77F00', '#FCBF49', '#EAE2B7'], n: ['Roca Roja', 'Estrato Naranja', 'Arena Dorada', 'Luz del Cañón'] },
  { t: 'Playa de Arena Negra', s: 'blackbeach', h: ['#2B2D42', '#8D99AE', '#EDF2F4', '#D90429'], n: ['Arena Volcánica', 'Roca Basalto', 'Espuma Blanca', 'Cielo de Ocaso'] },
  { t: 'Mercado Flotante', s: 'market', h: ['#0081A7', '#00AFB9', '#FDFCDC', '#FED9B7'], n: ['Agua de Río', 'Bote Pintado', 'Toldo Claro', 'Fruta Fresca'] },
  { t: 'Castillo Medieval', s: 'castle', h: ['#463F3A', '#8A817C', '#BCB8B1', '#F4F3EE'], n: ['Muro de Piedra', 'Torreón', 'Niebla Matinal', 'Luz de Antorcha'] },
  { t: 'Santuario de Mariposas', s: 'butterfly', h: ['#F72585', '#B5179E', '#7209B7', '#4361EE'], n: ['Ala Magenta', 'Pétalo Púrpura', 'Sombra Violeta', 'Cielo Azul'] },
  { t: 'Cueva de Luciérnagas', s: 'firefly', h: ['#0B090A', '#161A1D', '#B1A7A6', '#E5383B'], n: ['Oscuridad Total', 'Roca Húmeda', 'Luz Tenue', 'Destello Rojo'] },
  { t: 'Paisaje Lunar', s: 'moon', h: ['#212529', '#343A40', '#495057', '#6C757D'], n: ['Cráter Oscuro', 'Polvo Lunar', 'Roca Gris', 'Luz Reflejada'] },
  { t: 'Bosque de Bambú', s: 'bamboo', h: ['#1B4332', '#2D6A4F', '#40916C', '#52B788'], n: ['Tallo Maduro', 'Hoja Verde', 'Brote Joven', 'Luz Filtrada'] },
  { t: 'Ciudad Sumergida', s: 'sunken', h: ['#005F73', '#0A9396', '#94D2BD', '#E9D8A6'], n: ['Agua Profunda', 'Ruina Cubierta', 'Alga Marina', 'Rayo de Sol'] },
  { t: 'Palacio de Hielo', s: 'ice', h: ['#03045E', '#0077B6', '#00B4D8', '#90E0EF'], n: ['Hielo Sólido', 'Reflejo Azul', 'Cristal Claro', 'Nieve Polvo'] },
  { t: 'Desierto de Sal', s: 'salt', h: ['#4A4E69', '#9A8C98', '#C9ADA7', '#F2E9E4'], n: ['Cielo Reflejado', 'Sal Cristalizada', 'Sombra Suave', 'Blanco Infinito'] },
  { t: 'Volcán Activo', s: 'volcano', h: ['#370617', '#6A040F', '#9D0208', '#D00000'], n: ['Magma Oscuro', 'Lava Ardiente', 'Roca Fundida', 'Fuego Intenso'] },
  { t: 'Prado Primaveral', s: 'spring', h: ['#386641', '#6A994E', '#A7C957', '#F2E8CF'], n: ['Hierba Fresca', 'Hoja Nueva', 'Brote Verde', 'Luz de Sol'] },
  { t: 'Horizonte Urbano', s: 'skyline', h: ['#2B2D42', '#8D99AE', '#EDF2F4', '#EF233C'], n: ['Edificio Oscuro', 'Cielo Nublado', 'Cristal Reflejante', 'Luz de Antena'] }
];

export const GENERATED_INSPIRATIONS: InspirationSpace[] = rawData.map((item, index) => {
  // Usamos el modelo "turbo" de IA para generar imágenes de alta calidad (no pixeladas) 
  // en tiempo récord (aprox 1 segundo), asegurando que el contenido concuerde perfectamente.
  const prompt = `${item.t}, photorealistic aesthetic photography, 8k resolution, highly detailed, no text, no watermark, no typography, no letters`;
  return {
    id: `insp-${index + 1}`,
    title: item.t,
    imageUrl: `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1000&height=800&nologo=true&model=turbo&seed=${index + 100}`,
    palette: item.h.map((hex, i) => ({
      hex,
      rgb: hexToRgb(hex),
      cmyk: hexToCmyk(hex),
      name: item.n[i]
    }))
  };
});
