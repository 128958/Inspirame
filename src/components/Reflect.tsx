import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { RefreshCw, PenTool, Save } from 'lucide-react';
import { CreativeElement } from '../types';
import { EMOJI_MEANINGS } from '../constants';

interface ReflectProps {
  key?: string;
  elements: CreativeElement[];
  onSave: (reflection: string, phrase: string) => void;
  onRestart: () => void;
}

export function Reflect({ elements, onSave, onRestart }: ReflectProps) {
  const [reflection, setReflection] = useState('');

  const generatedPhrase = useMemo(() => {
    if (elements.length === 0) return '';
    
    const translatedContents = elements.map(el => {
      if (el.type === 'image' && EMOJI_MEANINGS[el.content]) {
        return EMOJI_MEANINGS[el.content];
      }
      return el.content.toLowerCase();
    });

    if (translatedContents.length === 1) {
      return `La profunda energía de ${translatedContents[0]} ilumina el camino.`;
    }
    if (translatedContents.length === 2) {
      return `En la danza entre ${translatedContents[0]} y ${translatedContents[1]}, surge la chispa creativa.`;
    }
    
    const templates = [
      (items: string[]) => `Cuando ${items.slice(0, -1).join(', ')} se entrelazan con ${items[items.length - 1]}, nace una nueva constelación de ideas.`,
      (items: string[]) => `A través de ${items[0]}, descubrimos que ${items.slice(1).join(' y ')} son el puente hacia la inspiración.`,
      (items: string[]) => `El eco de ${items[0]} resuena en ${items.slice(1).join(' y ')}, revelando verdades ocultas.`,
      (items: string[]) => `Fusionando ${items.slice(0, -1).join(', ')} con ${items[items.length - 1]}, despertamos la magia del universo creador.`
    ];

    const hash = translatedContents.join('').length;
    return templates[hash % templates.length](translatedContents);
  }, [elements]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="flex flex-col items-center justify-center min-h-screen text-indigo-100 p-6 relative"
    >
      <div className="max-w-3xl w-full space-y-8 bg-[#0F0C29]/60 backdrop-blur-xl p-8 md:p-12 rounded-[2.5rem] shadow-[0_8px_32px_rgba(0,0,0,0.3)] border border-indigo-300/20 relative z-10">
        <div className="text-center space-y-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-flex items-center justify-center w-16 h-16 bg-[#24243E]/80 text-amber-300 rounded-full mb-2 shadow-[0_0_15px_rgba(252,211,77,0.3)] border border-amber-300/30"
          >
            <PenTool size={32} />
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-serif font-medium text-amber-100 drop-shadow-md">
            Reflexión
          </h2>
          <p className="text-lg text-indigo-200/90 font-medium">
            ¿Qué ideas surgieron al ver cómo se conectaban tus selecciones? Escribe tus pensamientos.
          </p>
        </div>

        {generatedPhrase && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="p-6 bg-[#302B63]/40 border border-indigo-300/30 rounded-3xl text-center shadow-sm"
          >
            <p className="font-serif text-2xl text-amber-200 italic">
              "{generatedPhrase}"
            </p>
          </motion.div>
        )}

        <div className="relative">
          <textarea
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
            placeholder="Escribe aquí tus ideas, conceptos o historias..."
            className="w-full h-64 p-6 bg-[#24243E]/60 backdrop-blur-sm border border-indigo-300/20 rounded-3xl resize-none focus:ring-2 focus:ring-amber-400 focus:border-transparent outline-none text-indigo-100 text-lg leading-relaxed placeholder:text-indigo-300/50 transition-all shadow-inner"
          />
          <div className="absolute bottom-4 right-6 text-sm text-indigo-300/70 font-medium">
            {reflection.length} caracteres
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-5 pt-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSave(reflection, generatedPhrase)}
            disabled={!reflection.trim()}
            className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full font-medium text-lg shadow-[0_8px_20px_rgba(245,158,11,0.3)] hover:from-amber-400 hover:to-orange-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto border border-amber-300/50"
          >
            <Save size={20} />
            <span>Guardar en el tablero</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02, backgroundColor: "rgba(48,43,99,0.8)" }}
            whileTap={{ scale: 0.98 }}
            onClick={onRestart}
            className="flex items-center justify-center gap-2 px-8 py-4 bg-[#24243E]/60 backdrop-blur-md text-indigo-100 border border-indigo-300/30 rounded-full font-medium text-lg shadow-[0_8px_20px_rgba(0,0,0,0.2)] transition-all duration-300 w-full sm:w-auto"
          >
            <RefreshCw size={20} />
            <span>Descartar y reiniciar</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
