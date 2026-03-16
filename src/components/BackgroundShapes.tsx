import { motion } from 'motion/react';
import { useMemo } from 'react';
import { 
  Palette, Lightbulb, PenTool, Sparkles, Shapes, 
  Wand2, Image as ImageIcon, Brush, Layers, Type, 
  Compass, Hexagon, Triangle, Circle, Square, MousePointer2
} from 'lucide-react';

const ICONS = [
  Palette, Lightbulb, PenTool, Sparkles, Shapes, 
  Wand2, ImageIcon, Brush, Layers, Type, 
  Compass, Hexagon, Triangle, Circle, Square, MousePointer2
];

export function BackgroundShapes() {
  // Generate random stars
  const stars = useMemo(() => {
    return Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2
    }));
  }, []);

  // Generate random floating vector icons
  const floatingIcons = useMemo(() => {
    return Array.from({ length: 24 }).map((_, i) => {
      const IconComponent = ICONS[Math.floor(Math.random() * ICONS.length)];
      return {
        id: `icon-${i}`,
        Icon: IconComponent,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 40 + 24, // 24px to 64px
        rotation: Math.random() * 360,
        duration: Math.random() * 25 + 25, // 25s to 50s
        delay: Math.random() * -20, // Negative delay so they start at different points
        opacity: Math.random() * 0.08 + 0.04 // 0.04 to 0.12 opacity
      };
    });
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-[#0F0C29]">
      {/* Deep cosmic gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0F0C29] via-[#302B63] to-[#24243E] opacity-90" />

      {/* Floating Vector Icons */}
      {floatingIcons.map((item) => {
        const { Icon } = item;
        return (
          <motion.div
            key={item.id}
            className="absolute text-indigo-200/80"
            style={{
              left: `${item.x}%`,
              top: `${item.y}%`,
              opacity: item.opacity,
            }}
            animate={{
              y: [0, -60, 0],
              x: [0, 40, 0],
              rotate: [item.rotation, item.rotation + 120, item.rotation],
            }}
            transition={{
              duration: item.duration,
              repeat: Infinity,
              delay: item.delay,
              ease: "easeInOut"
            }}
          >
            <Icon size={item.size} strokeWidth={1.5} />
          </motion.div>
        );
      })}

      {/* Twinkling Stars */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            boxShadow: `0 0 ${star.size * 2}px rgba(255,255,255,0.8)`
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [1, 1.5, 1]
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Cosmic Nebulas */}
      <motion.div
        animate={{
          x: [0, 50, -30, 0],
          y: [0, -60, 40, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-[#8A2387]/40 mix-blend-screen filter blur-[100px]"
      />
      <motion.div
        animate={{
          x: [0, -50, 40, 0],
          y: [0, 40, -40, 0],
          scale: [1, 1.2, 0.8, 1],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#E94057]/30 mix-blend-screen filter blur-[120px]"
      />
      <motion.div
        animate={{
          x: [0, 30, -50, 0],
          y: [0, 60, -30, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{ duration: 35, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-15%] left-[15%] w-[65vw] h-[65vw] rounded-full bg-[#F27121]/30 mix-blend-screen filter blur-[120px]"
      />
    </div>
  );
}
