import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { CreativeElement } from '../types';
import { SHAPES, OrigamiShape, EMOJI_MEANINGS } from '../constants';

interface AnimateProps {
  key?: string;
  elements: CreativeElement[];
  onComplete: () => void;
}

const generateIdea = (elements: CreativeElement[], index: number) => {
  const contents = elements.map(e => {
    if (e.type === 'image' && EMOJI_MEANINGS[e.content]) {
      return EMOJI_MEANINGS[e.content];
    }
    return e.content;
  });
  const c1 = contents[0] || 'Idea';
  const c2 = contents[1] || contents[0] || 'Concepto';
  const c3 = contents[2] || contents[0] || 'Visión';
  
  const templates = [
    `Explorar ${c1}`,
    `Arte de ${c1}`,
    `${c1} + ${c2}`,
    `Visión: ${c1}`,
    `Viaje de ${c2}`,
    `Magia de ${c1}`,
    `Ecosistema ${c3}`,
    `Diseño ${c1}`,
    `Fusión ${c1}-${c2}`,
    `Raíz de ${c3}`,
    `Evolución de ${c2}`,
    `Sinergia con ${c1}`
  ];
  return templates[index % templates.length];
};

export function Animate({ elements, onComplete }: AnimateProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rect, setRect] = useState({ width: 1000, height: 800 });
  const [nodes, setNodes] = useState<{ id: string, startX: number, startY: number, isOuter: boolean, outerIndex: number, idea: string | null, angle: number }[]>([]);
  const [lines, setLines] = useState<{ id: string, from: string, to: string }[]>([]);
  const [phase, setPhase] = useState<'initial' | 'connecting' | 'forming'>('initial');
  const [selectedShape, setSelectedShape] = useState<OrigamiShape>(SHAPES.cosmicStar);

  // Handle window resize for responsive rendering
  useEffect(() => {
    const updateRect = () => {
      if (containerRef.current) {
        setRect(containerRef.current.getBoundingClientRect());
      }
    };
    updateRect();
    window.addEventListener('resize', updateRect);
    return () => window.removeEventListener('resize', updateRect);
  }, []);

  // Animation sequence setup
  useEffect(() => {
    const shape = SHAPES.cosmicStar;
    setSelectedShape(shape);

    // Identify outer nodes (distance from center > 0.35)
    const outerNodesInfo = shape.points
      .map((p, i) => {
        const dx = p.x - 0.5;
        const dy = p.y - 0.5;
        const dist = Math.hypot(dx, dy);
        const angle = Math.atan2(dy, dx);
        return { i, p, dist, angle };
      })
      .filter(item => item.dist > 0.35);
    
    const outerIndices = outerNodesInfo.map(item => item.i);

    // Prepare nodes
    const targetNodes = shape.points.map((p, i) => {
      const outerIndex = outerIndices.indexOf(i);
      const isOuter = outerIndex !== -1;
      const dx = p.x - 0.5;
      const dy = p.y - 0.5;
      const angle = Math.atan2(dy, dx);
      
      return {
        id: `node-${i}`,
        startX: Math.random(),
        startY: Math.random(),
        isOuter,
        outerIndex,
        idea: isOuter ? generateIdea(elements, outerIndex) : null,
        angle
      };
    });

    setNodes(targetNodes);

    // Create lines connecting structural edges from mandala
    const newLines = shape.edges.map(([u, v]) => ({
      id: `line-${u}-${v}`,
      from: targetNodes[u].id,
      to: targetNodes[v].id,
    }));
    
    setLines(newLines);

    // Sequence
    const sequence = async () => {
      await new Promise(r => setTimeout(r, 1000));
      setPhase('connecting');
      await new Promise(r => setTimeout(r, 2000));
      setPhase('forming');
      // Removed the long timeout and automatic onComplete
    };

    sequence();
  }, [elements]);

  // Calculate target positions for the mandala shape (Centered)
  const getTargetPosition = (index: number) => {
    const shape = selectedShape;
    const point = shape.points[index % shape.points.length];
    
    // Mandala takes up less space to avoid overlapping with top/bottom bars
    const size = Math.min(rect.width * 0.28, rect.height * 0.35);
    const offsetX = (rect.width - size) / 2;
    // Shift slightly up to account for the taller bottom bar
    const offsetY = (rect.height - size) / 2 - 30;

    return {
      x: offsetX + point.x * size,
      y: offsetY + point.y * size,
    };
  };

  // Calculate positions for the ideas radiating outwards
  const getIdeaPosition = (nodeIndex: number) => {
    const node = nodes[nodeIndex];
    const target = getTargetPosition(nodeIndex);
    
    // Push the idea out from the node along its angle from the center
    // Responsive distance to keep it clean and spacious
    const distance = Math.min(rect.width, rect.height) * 0.12 + 30;
    
    return {
      x: target.x + Math.cos(node.angle) * distance,
      y: target.y + Math.sin(node.angle) * distance,
    };
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
      className="relative w-full h-screen bg-transparent overflow-hidden flex flex-col items-center justify-center"
      ref={containerRef}
    >
      <div className="absolute top-8 text-center w-full z-20">
        <motion.h2 
          animate={{ opacity: phase === 'forming' ? 1 : 0.5 }}
          className="text-2xl font-serif text-amber-200 tracking-widest uppercase drop-shadow-md"
        >
          {phase === 'initial' && 'Observando...'}
          {phase === 'connecting' && 'Conectando energías...'}
          {phase === 'forming' && 'Descubriendo patrones cósmicos...'}
        </motion.h2>
      </div>

      {/* SVG for lines */}
      <svg className="absolute inset-0 w-full h-full z-0 pointer-events-none">
        <defs>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        
        {/* Mandala Structural Lines */}
        {lines.map(line => {
          const fromIndex = nodes.findIndex(n => n.id === line.from);
          const toIndex = nodes.findIndex(n => n.id === line.to);
          if (fromIndex === -1 || toIndex === -1) return null;

          const fromNode = nodes[fromIndex];
          const toNode = nodes[toIndex];

          const fromTarget = getTargetPosition(fromIndex);
          const toTarget = getTargetPosition(toIndex);

          return (
            <motion.line
              key={line.id}
              initial={{ 
                x1: fromNode.startX * rect.width, y1: fromNode.startY * rect.height, 
                x2: toNode.startX * rect.width, y2: toNode.startY * rect.height,
                opacity: 0 
              }}
              animate={{
                x1: phase === 'forming' ? fromTarget.x : fromNode.startX * rect.width,
                y1: phase === 'forming' ? fromTarget.y : fromNode.startY * rect.height,
                x2: phase === 'forming' ? toTarget.x : toNode.startX * rect.width,
                y2: phase === 'forming' ? toTarget.y : toNode.startY * rect.height,
                opacity: phase === 'initial' ? 0 : (phase === 'forming' ? 0.7 : 0.3)
              }}
              transition={{ 
                duration: phase === 'forming' ? 4 : 1.5, 
                ease: "easeInOut" 
              }}
              stroke="#FBBF24" // Amber 400
              strokeWidth="1.5"
              filter="url(#glow)"
            />
          );
        })}

        {/* Connection Lines from Mandala to Ideas */}
        {nodes.map((node, index) => {
          if (!node.isOuter) return null;
          
          const fromTarget = getTargetPosition(index);
          const toTarget = getIdeaPosition(index);

          return (
            <motion.line
              key={`idea-line-${node.id}`}
              initial={{ 
                x1: fromTarget.x, y1: fromTarget.y, 
                x2: fromTarget.x, y2: fromTarget.y,
                opacity: 0 
              }}
              animate={{
                x1: fromTarget.x, y1: fromTarget.y,
                x2: toTarget.x, y2: toTarget.y,
                opacity: phase === 'forming' ? 0.5 : 0
              }}
              transition={{ 
                duration: 2.5, 
                delay: phase === 'forming' ? 2 : 0, 
                ease: "easeInOut" 
              }}
              stroke="#FCD34D" // Amber 300
              strokeWidth="1"
              strokeDasharray="4 6"
            />
          );
        })}
      </svg>

      {/* Nodes and Ideas */}
      {nodes.map((node, index) => {
        const target = getTargetPosition(index);
        const ideaPos = node.isOuter ? getIdeaPosition(index) : { x: 0, y: 0 };

        // Determine text alignment based on angle
        const isRightSide = Math.cos(node.angle) > 0;

        return (
          <React.Fragment key={node.id}>
            {/* Mandala Node */}
            <motion.div
              initial={{ x: node.startX * rect.width, y: node.startY * rect.height, opacity: 0, scale: 0 }}
              animate={{
                x: phase === 'forming' ? target.x : node.startX * rect.width,
                y: phase === 'forming' ? target.y : node.startY * rect.height,
                opacity: 1,
                scale: phase === 'initial' ? 0 : 1,
              }}
              transition={{ 
                duration: phase === 'forming' ? 4 : 1.5, 
                ease: "easeInOut" 
              }}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center z-10 w-2 h-2 rounded-full bg-amber-300 shadow-[0_0_20px_rgba(252,211,77,0.8)]"
            />

            {/* Idea Text (Radiating Outwards) */}
            {node.isOuter && phase === 'forming' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 3 + node.outerIndex * 0.15, duration: 1 }}
                className="absolute flex items-center gap-2 z-20"
                style={{
                  left: ideaPos.x,
                  top: ideaPos.y,
                  transform: `translate(${isRightSide ? '0' : '-100%'}, -50%)`,
                  flexDirection: isRightSide ? 'row' : 'row-reverse'
                }}
              >
                <div className="w-1.5 h-1.5 shrink-0 rounded-full bg-amber-300 shadow-[0_0_10px_rgba(252,211,77,0.8)]" />
                <span className="text-sm sm:text-base text-indigo-100 font-medium tracking-wide whitespace-nowrap bg-[#302B63]/60 px-4 py-2 rounded-[2rem] backdrop-blur-md border border-indigo-300/30 shadow-[0_4px_15px_rgba(0,0,0,0.2)]">
                  {node.idea}
                </span>
              </motion.div>
            )}
          </React.Fragment>
        );
      })}

      {/* Bottom Bar with Selected Elements and Continue Button */}
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="absolute bottom-0 left-0 right-0 p-6 bg-[#0F0C29]/60 backdrop-blur-xl border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 z-30 shadow-[0_-4px_20px_rgba(0,0,0,0.3)]"
      >
        <div className="flex justify-center gap-4 flex-wrap">
          {elements.map(el => (
            <div key={el.id} className="px-5 py-3 bg-[#24243E]/80 backdrop-blur-md rounded-[2rem] text-indigo-100 flex items-center gap-2 shadow-sm border border-indigo-300/20">
              {el.type === 'image' ? <span className="text-2xl leading-none">{el.content}</span> : <span className="font-medium">{el.content}</span>}
            </div>
          ))}
        </div>

        <AnimatePresence>
          {phase === 'forming' && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 4, duration: 0.8 }}
              onClick={onComplete}
              className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full font-medium text-lg hover:from-amber-400 hover:to-orange-400 transition-all shadow-[0_8px_20px_rgba(245,158,11,0.3)] border border-amber-300/50 shrink-0"
            >
              <span>Ir a Reflexión</span>
              <ArrowRight size={24} />
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
