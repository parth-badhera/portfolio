import React, { useState, useEffect } from 'react';
import { Scene } from './components/Scene';

import { Overlay } from './components/Overlay';
import { Narrator } from './components/Narrator';
import { ChessPieceType } from './types';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<ChessPieceType>(ChessPieceType.NONE);
  const [showIntro, setShowIntro] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black">
      {showIntro ? (
        <Narrator onComplete={() => setShowIntro(false)} />
      ) : (
        <>
          {/* 3D SCENE — MUST FILL SCREEN */}
          <div className="absolute inset-0">
            <Scene
              activeSection={activeSection}
              onPieceClick={setActiveSection}
            />
          </div>

          {/* TOP BAR */}
          <div className="fixed top-0 left-0 w-full p-6 flex justify-between items-center z-10 pointer-events-none">
            <div className="pointer-events-auto">
              <h1 className="text-2xl font-bold cinzel text-yellow-400 tracking-tighter">
                STRATEGIST.IO
              </h1>
            </div>

            <div className="pointer-events-auto">
              <button
                onClick={() => setActiveSection(ChessPieceType.NONE)}
                className="glass-panel px-6 py-2 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-yellow-400/20 transition"
              >
                Reset Board
              </button>
            </div>
          </div>

          {/* SIDEBAR */}
          <div className="fixed left-6 top-1/2 -translate-y-1/2 z-10 flex flex-col gap-6 pointer-events-auto">
            <a className="p-3 glass-panel rounded-full hover:text-yellow-400"><Github size={20} /></a>
            <a className="p-3 glass-panel rounded-full hover:text-yellow-400"><Linkedin size={20} /></a>
            <a className="p-3 glass-panel rounded-full hover:text-yellow-400"><Twitter size={20} /></a>
            <a className="p-3 glass-panel rounded-full hover:text-yellow-400"><Mail size={20} /></a>
          </div>

          {/* GUIDE */}
          {activeSection === ChessPieceType.NONE && (
            <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-10 text-center pointer-events-none">
              <p className="text-yellow-400 uppercase tracking-[0.4em] text-xs font-bold mb-2 animate-bounce">
                Click a piece
              </p>
              <div className="flex gap-6 text-[10px] uppercase tracking-widest text-gray-400">
                <span>Drag</span>
                <span>Scroll</span>
              </div>
            </div>
          )}

          <Overlay
            activeSection={activeSection}
            onClose={() => setActiveSection(ChessPieceType.NONE)}
          />
        </>
      )}
    </div>
  );
};

export default App;
