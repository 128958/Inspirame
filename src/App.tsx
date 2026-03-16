/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { Phase, CreativeElement, PastIdea } from './types';
import { Home } from './components/Home';
import { Brainstorm } from './components/Brainstorm';
import { Animate } from './components/Animate';
import { Reflect } from './components/Reflect';
import { Board } from './components/Board';
import { BackgroundShapes } from './components/BackgroundShapes';
import { QuickInspiration } from './components/QuickInspiration';

export default function App() {
  const [phase, setPhase] = useState<Phase>('home');
  const [selectedElements, setSelectedElements] = useState<CreativeElement[]>([]);
  const [pastIdeas, setPastIdeas] = useState<PastIdea[]>([]);
  const [showInspiration, setShowInspiration] = useState(false);

  const handleStart = () => {
    setPhase('brainstorm');
  };

  const handleContinue = (elements: CreativeElement[]) => {
    setSelectedElements(elements);
    setPhase('animate');
  };

  const handleCompleteAnimation = () => {
    setPhase('reflect');
  };

  const handleSaveIdea = (reflection: string, phrase: string) => {
    const newIdea: PastIdea = {
      id: Math.random().toString(36).substr(2, 9),
      elements: selectedElements,
      phrase,
      reflection,
      date: new Date().toISOString()
    };
    setPastIdeas(prev => [newIdea, ...prev]);
    setSelectedElements([]);
    setPhase('home');
  };

  const handleRestart = () => {
    setSelectedElements([]);
    setPhase('home');
  };

  const handleViewBoard = () => {
    setPhase('board');
  };

  return (
    <div className="min-h-screen font-sans relative overflow-hidden bg-transparent">
      <BackgroundShapes />
      <div className="relative z-10 h-full">
        <AnimatePresence mode="wait">
          {phase === 'home' && <Home key="home" onStart={handleStart} onViewBoard={handleViewBoard} hasIdeas={pastIdeas.length > 0} onQuickInspiration={() => setShowInspiration(true)} />}
          {phase === 'brainstorm' && <Brainstorm key="brainstorm" onContinue={handleContinue} />}
          {phase === 'animate' && <Animate key="animate" elements={selectedElements} onComplete={handleCompleteAnimation} />}
          {phase === 'reflect' && <Reflect key="reflect" elements={selectedElements} onSave={handleSaveIdea} onRestart={handleRestart} />}
          {phase === 'board' && <Board key="board" ideas={pastIdeas} onBack={() => setPhase('home')} />}
        </AnimatePresence>

        <AnimatePresence>
          {showInspiration && (
            <QuickInspiration onClose={() => setShowInspiration(false)} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
