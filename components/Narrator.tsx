
import React, { useState, useEffect } from 'react';

export const Narrator: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [text, setText] = useState('');
  const [phase, setPhase] = useState(0);
  const fullText = [
    "Welcome to the Infinite Board.",
    "I am a developer who plays for the long game.",
    "Strategic. Precise. Calculated.",
    "Think several moves ahead... with me."
  ];

  useEffect(() => {
    let currentLine = 0;
    let currentChar = 0;
    // Fix: Use any type to avoid 'NodeJS' namespace error in browser environment
    let timeout: any;

    const type = () => {
      if (currentLine >= fullText.length) {
        setTimeout(onComplete, 1000);
        return;
      }

      if (currentChar < fullText[currentLine].length) {
        setText(fullText[currentLine].substring(0, currentChar + 1));
        currentChar++;
        timeout = setTimeout(type, 50);
      } else {
        setTimeout(() => {
          currentChar = 0;
          currentLine++;
          setPhase(prev => prev + 1);
          type();
        }, 1500);
      }
    };

    type();
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black">
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-6xl font-light cinzel text-white tracking-widest animate-pulse">
          {text}
        </h2>
        <div className="text-yellow-400/50 text-sm tracking-[0.5em] uppercase font-bold">
          Strategic Systems Architect
        </div>
      </div>
    </div>
  );
};
