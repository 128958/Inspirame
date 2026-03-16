import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Type, Box, Image as ImageIcon, ArrowRight } from 'lucide-react';
import { CreativeElement, ElementType } from '../types';
import { WORDS, OBJECTS, IMAGES } from '../constants';

interface BrainstormProps {
  key?: string;
  onContinue: (selectedElements: CreativeElement[]) => void;
}

export function Brainstorm({ onContinue }: BrainstormProps) {
  const [elements, setElements] = useState<CreativeElement[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const addElement = (type: ElementType) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const padding = 50;
    const x = Math.random() * (rect.width - padding * 2) + padding;
    const y = Math.random() * (rect.height - padding * 2) + padding;
    
    let content = '';
    if (type === 'word') content = WORDS[Math.floor(Math.random() * WORDS.length)];
    else if (type === 'object') content = OBJECTS[Math.floor(Math.random() * OBJECTS.length)];
    else if (type === 'image') content = IMAGES[Math.floor(Math.random() * IMAGES.length)];

    const newElement: CreativeElement = {
      id: Math.random().toString(36).substring(7),
      type,
      content,
      x,
      y,
      selected: false,
    };

    setElements((prev) => [...prev, newElement]);
  };

  const toggleSelect = (id: string) => {
    if (isDragging.current) return;
    setElements((prev) =>
      prev.map((el) => (el.id === id ? { ...el, selected: !el.selected } : el))
    );
  };

  const selectedCount = elements.filter(el => el.selected).length;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="flex flex-col h-screen overflow-hidden"
    >
      <div className="p-6 text-center z-10 bg-[#0F0C29]/40 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
        <h2 className="text-2xl font-serif text-amber-100 tracking-wide">Lluvia de Ideas</h2>
        <p className="text-indigo-200/80 mt-2 font-medium">Añade elementos, agrúpalos y selecciona los que más te inspiren.</p>
      </div>

      <div className="flex-1 relative" ref={containerRef}>
        <AnimatePresence>
          {elements.map((el) => (
            <motion.div
              key={el.id}
              drag
              dragMomentum={true}
              dragElastic={0.1}
              onDragStart={() => { isDragging.current = true; }}
              onDragEnd={() => { 
                setTimeout(() => { isDragging.current = false; }, 100); 
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={() => toggleSelect(el.id)}
              whileDrag={{ scale: 1.05, zIndex: 50 }}
              className={`absolute cursor-grab active:cursor-grabbing p-5 rounded-[2rem] shadow-[0_8px_32px_rgba(0,0,0,0.3)] border transition-colors duration-300 select-none backdrop-blur-md ${
                el.selected 
                  ? 'bg-amber-500/80 border-amber-300 text-white shadow-[0_8px_20px_rgba(245,158,11,0.4)]' 
                  : 'bg-[#302B63]/60 border-indigo-300/30 text-indigo-100 hover:bg-[#302B63]/80'
              }`}
              style={{
                left: el.x,
                top: el.y,
                fontSize: el.type === 'image' ? '2.5rem' : '1.125rem',
                fontWeight: el.type === 'word' ? 600 : 500,
                fontFamily: el.type === 'word' ? 'serif' : 'sans-serif',
              }}
            >
              {el.content}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="p-6 bg-[#0F0C29]/40 backdrop-blur-xl border-t border-white/10 flex items-center justify-between z-10 shadow-[0_-4px_20px_rgba(0,0,0,0.2)]">
        <div className="flex gap-4">
          <button
            onClick={() => addElement('word')}
            className="flex items-center gap-3 px-6 py-4 bg-[#24243E]/60 hover:bg-[#302B63]/80 rounded-full text-indigo-100 transition-all duration-300 text-lg font-medium shadow-sm border border-indigo-300/20"
          >
            <Type size={24} className="text-amber-300" />
            <span>Palabra</span>
          </button>
          <button
            onClick={() => addElement('object')}
            className="flex items-center gap-3 px-6 py-4 bg-[#24243E]/60 hover:bg-[#302B63]/80 rounded-full text-indigo-100 transition-all duration-300 text-lg font-medium shadow-sm border border-indigo-300/20"
          >
            <Box size={24} className="text-purple-300" />
            <span>Objeto</span>
          </button>
          <button
            onClick={() => addElement('image')}
            className="flex items-center gap-3 px-6 py-4 bg-[#24243E]/60 hover:bg-[#302B63]/80 rounded-full text-indigo-100 transition-all duration-300 text-lg font-medium shadow-sm border border-indigo-300/20"
          >
            <ImageIcon size={24} className="text-pink-300" />
            <span>Imagen</span>
          </button>
        </div>

        <AnimatePresence>
          {selectedCount >= 3 && (
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              onClick={() => onContinue(elements.filter(el => el.selected))}
              className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full font-medium text-lg hover:from-amber-400 hover:to-orange-400 transition-all shadow-[0_8px_20px_rgba(245,158,11,0.3)] border border-amber-300/50"
            >
              <span>Conectar Ideas ({selectedCount})</span>
              <ArrowRight size={24} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
