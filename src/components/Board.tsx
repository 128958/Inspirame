import { motion } from 'motion/react';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { PastIdea } from '../types';

interface BoardProps {
  key?: string;
  ideas: PastIdea[];
  onBack: () => void;
}

export function Board({ ideas, onBack }: BoardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="min-h-screen text-indigo-100 p-8 md:p-12 relative z-10"
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-3xl md:text-4xl font-serif text-amber-100 flex items-center gap-3 drop-shadow-md">
            <Sparkles className="w-8 h-8 text-amber-400" />
            Tablero de Inspiración
          </h1>
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#24243E]/60 backdrop-blur-md hover:bg-[#302B63]/80 border border-indigo-300/30 transition-colors text-indigo-100 shadow-[0_4px_15px_rgba(0,0,0,0.2)] font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {ideas.map((idea) => (
            <motion.div
              key={idea.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-[#0F0C29]/60 backdrop-blur-xl p-8 rounded-[2rem] shadow-[0_8px_32px_rgba(0,0,0,0.3)] border border-indigo-300/20 flex flex-col gap-6"
            >
              <div className="flex flex-wrap gap-2">
                {idea.elements.map((el) => (
                  <span
                    key={el.id}
                    className="px-4 py-1.5 bg-[#302B63]/60 text-amber-200 border border-indigo-300/30 rounded-full text-sm flex items-center gap-1 font-medium shadow-sm"
                  >
                    {el.type === 'image' ? <span className="text-lg leading-none">{el.content}</span> : el.content}
                  </span>
                ))}
              </div>
              
              {idea.phrase && (
                <div className="p-6 bg-gradient-to-br from-[#302B63]/80 to-[#24243E]/80 rounded-2xl border border-amber-300/20 shadow-inner relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-orange-500 opacity-50" />
                  <p className="font-serif text-amber-200 italic text-xl leading-relaxed text-center">
                    "{idea.phrase}"
                  </p>
                </div>
              )}

              <div className="flex-grow">
                <p className="text-indigo-100 whitespace-pre-wrap leading-relaxed text-lg">
                  {idea.reflection}
                </p>
              </div>

              <div className="text-sm text-indigo-300/60 mt-2 text-right font-medium">
                {new Date(idea.date).toLocaleDateString(undefined, {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
