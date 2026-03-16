import { motion } from 'motion/react';
import { Sparkles, LayoutDashboard, Image as ImageIcon } from 'lucide-react';

interface HomeProps {
  key?: string;
  onStart: () => void;
  onViewBoard: () => void;
  onQuickInspiration: () => void;
  hasIdeas: boolean;
}

export function Home({ onStart, onViewBoard, onQuickInspiration, hasIdeas }: HomeProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="flex flex-col items-center justify-center min-h-screen p-6 text-center"
    >
      <div className="max-w-2xl mx-auto space-y-10 relative z-10">
        <motion.div
          animate={{ 
            rotate: [0, 5, -5, 0],
            scale: [1, 1.05, 1]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="inline-block p-6 bg-[#0F0C29]/40 backdrop-blur-xl rounded-[2.5rem] shadow-[0_8px_32px_rgba(0,0,0,0.3)] mb-2 border border-indigo-300/20"
        >
          <Sparkles className="w-12 h-12 text-amber-300" />
        </motion.div>
        
        <h1 className="text-4xl md:text-6xl font-serif font-medium tracking-tight text-amber-100 drop-shadow-md">
          Exploración Creativa
        </h1>
        
        <p className="text-lg md:text-xl text-indigo-200/90 leading-relaxed max-w-xl mx-auto font-medium">
          Un espacio para la calma y la curiosidad. Conecta ideas aparentemente inconexas y descubre nuevas perspectivas a través de estímulos visuales.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-12 flex-wrap">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onStart}
            className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full font-medium text-lg shadow-[0_8px_20px_rgba(245,158,11,0.3)] hover:from-amber-400 hover:to-orange-400 transition-all duration-300 w-full sm:w-auto border border-amber-300/50"
          >
            Comenzar la experiencia
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02, backgroundColor: "rgba(48,43,99,0.8)" }}
            whileTap={{ scale: 0.98 }}
            onClick={onQuickInspiration}
            className="px-8 py-4 bg-[#24243E]/60 backdrop-blur-md text-indigo-100 border border-indigo-300/30 rounded-full font-medium text-lg shadow-[0_8px_20px_rgba(0,0,0,0.2)] transition-all duration-300 flex items-center justify-center gap-3 w-full sm:w-auto"
          >
            <ImageIcon className="w-5 h-5 text-amber-300" />
            Inspiración Rápida
          </motion.button>

          {hasIdeas && (
            <motion.button
              whileHover={{ scale: 1.02, backgroundColor: "rgba(48,43,99,0.8)" }}
              whileTap={{ scale: 0.98 }}
              onClick={onViewBoard}
              className="px-8 py-4 bg-[#24243E]/60 backdrop-blur-md text-indigo-100 border border-indigo-300/30 rounded-full font-medium text-lg shadow-[0_8px_20px_rgba(0,0,0,0.2)] transition-all duration-300 flex items-center justify-center gap-3 w-full sm:w-auto"
            >
              <LayoutDashboard className="w-5 h-5 text-amber-300" />
              Ver Tablero
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
