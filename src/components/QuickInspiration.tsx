import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronRight, ChevronLeft, Palette, Dices, Loader2 } from 'lucide-react';
import { GENERATED_INSPIRATIONS } from '../data/inspirations';

interface QuickInspirationProps {
  onClose: () => void;
}

export function QuickInspiration({ onClose }: QuickInspirationProps) {
  // Start at a random index
  const [currentIndex, setCurrentIndex] = useState(() => Math.floor(Math.random() * GENERATED_INSPIRATIONS.length));
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    setImageLoaded(false);
  }, [currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % GENERATED_INSPIRATIONS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + GENERATED_INSPIRATIONS.length) % GENERATED_INSPIRATIONS.length);
  };

  const handleRandom = () => {
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * GENERATED_INSPIRATIONS.length);
    } while (nextIndex === currentIndex);
    setCurrentIndex(nextIndex);
  };

  const currentInspiration = GENERATED_INSPIRATIONS[currentIndex];
  const nextInspiration = GENERATED_INSPIRATIONS[(currentIndex + 1) % GENERATED_INSPIRATIONS.length];
  const prevInspiration = GENERATED_INSPIRATIONS[(currentIndex - 1 + GENERATED_INSPIRATIONS.length) % GENERATED_INSPIRATIONS.length];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md"
    >
      {/* Preload adjacent images for instant navigation */}
      <div className="hidden">
        <img src={nextInspiration.imageUrl} alt="preload next" />
        <img src={prevInspiration.imageUrl} alt="preload prev" />
      </div>

      <motion.div
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 20 }}
        className="w-full max-w-5xl bg-[#0F0C29] border border-indigo-300/20 rounded-[2rem] shadow-2xl overflow-hidden flex flex-col md:flex-row relative"
      >
        <button
          onClick={onClose}
          className="absolute top-4 left-4 z-30 flex items-center gap-2 px-4 py-2 bg-black/40 hover:bg-black/60 text-white rounded-full backdrop-blur-md transition-colors border border-white/10"
        >
          <ChevronLeft size={20} />
          <span className="text-sm font-medium">Volver al inicio</span>
        </button>

        {/* Image Section */}
        <div className="w-full md:w-1/2 h-64 md:h-[600px] relative bg-[#1A1A2E] flex items-center justify-center overflow-hidden">
          {!imageLoaded && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-indigo-300/50 gap-3 z-0 p-6 text-center">
              <Loader2 className="w-8 h-8 animate-spin text-amber-400/80 mb-2" />
              <span className="text-sm font-medium text-indigo-100">Cargando imagen en alta calidad...</span>
            </div>
          )}
          <AnimatePresence mode="wait">
            <motion.img
              key={currentInspiration.id}
              src={currentInspiration.imageUrl}
              alt={currentInspiration.title}
              referrerPolicy="no-referrer"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onLoad={() => setImageLoaded(true)}
              onError={(e) => {
                setImageLoaded(true);
                // Fallback a una imagen genérica si falla
                e.currentTarget.src = `https://picsum.photos/seed/${currentInspiration.id}/1000/800`;
              }}
              className="absolute inset-0 w-full h-full object-cover z-10"
            />
          </AnimatePresence>

          {/* Capas de fusión de color para garantizar que la imagen concuerde 100% con la paleta */}
          <div 
            className="absolute inset-0 z-[15] pointer-events-none mix-blend-color opacity-50 transition-colors duration-500"
            style={{
              background: `linear-gradient(135deg, ${currentInspiration.palette[0].hex}, ${currentInspiration.palette[2].hex})`
            }}
          />
          <div 
            className="absolute inset-0 z-[15] pointer-events-none mix-blend-overlay opacity-40 transition-colors duration-500"
            style={{
              background: `linear-gradient(45deg, ${currentInspiration.palette[1].hex}, ${currentInspiration.palette[3].hex})`
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#0F0C29] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#0F0C29] z-20 pointer-events-none" />
          
          {/* Banner de título en la parte inferior de la imagen */}
          <div className="absolute bottom-0 left-0 right-0 bg-[#0F0C29]/80 backdrop-blur-md border-t border-indigo-300/20 p-4 z-30">
            <h2 className="text-xl md:text-2xl font-serif text-white text-center drop-shadow-md">
              {currentInspiration.title}
            </h2>
          </div>
        </div>

        {/* Palette Section */}
        <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col justify-center bg-[#0F0C29] relative z-10">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Palette className="w-6 h-6 text-amber-400" />
              <h3 className="text-xl font-medium text-indigo-100">Paleta de Color</h3>
            </div>
            <button
              onClick={handleRandom}
              className="flex items-center gap-2 px-4 py-2 bg-[#24243E] hover:bg-[#302B63] text-amber-300 rounded-full text-sm font-medium transition-colors border border-indigo-300/20"
            >
              <Dices size={16} />
              Aleatorio
            </button>
          </div>

          <div className="space-y-4 flex-grow">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentInspiration.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                {currentInspiration.palette.map((color, idx) => (
                  <div key={idx} className="flex items-center gap-4 bg-[#24243E]/50 p-3 rounded-2xl border border-indigo-300/10 hover:border-indigo-300/30 transition-colors">
                    <div 
                      className="w-16 h-16 rounded-xl shadow-inner border border-white/10 flex-shrink-0"
                      style={{ backgroundColor: color.hex }}
                    />
                    <div className="flex-grow">
                      <h4 className="text-amber-100 font-medium mb-1">{color.name}</h4>
                      <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-indigo-300/70 font-mono">
                        <div><span className="text-indigo-400/50">HEX:</span> {color.hex}</div>
                        <div><span className="text-indigo-400/50">RGB:</span> {color.rgb.replace('RGB', '')}</div>
                        <div className="col-span-2"><span className="text-indigo-400/50">CMYK:</span> {color.cmyk.replace('CMYK', '')}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-indigo-300/10">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full bg-[#24243E] hover:bg-[#302B63] text-indigo-200 transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="text-indigo-300/50 font-medium text-sm">
              {currentIndex + 1} / {GENERATED_INSPIRATIONS.length}
            </div>
            <button
              onClick={handleNext}
              className="p-3 rounded-full bg-[#24243E] hover:bg-[#302B63] text-indigo-200 transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
