
import React from 'react';
import { ChessPieceType } from '../types';
import { PROJECTS, SKILLS, PIECE_METAPHORS } from '../constants';
import { X, ExternalLink, Code2, User, Layers, Rocket, Sparkles } from 'lucide-react';

interface OverlayProps {
  activeSection: ChessPieceType;
  onClose: () => void;
}

export const Overlay: React.FC<OverlayProps> = ({ activeSection, onClose }) => {
  if (activeSection === ChessPieceType.NONE) return null;

  const renderContent = () => {
    switch (activeSection) {
      case ChessPieceType.KING:
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-gold-500">
              <User size={32} className="text-yellow-400" />
              <h2 className="text-4xl font-bold tracking-wider text-yellow-400">The Grandmaster</h2>
            </div>
            <p className="text-xl leading-relaxed text-gray-300 font-light italic">
              "In software as in chess, the greatest strength lies in seeing the board three moves ahead."
            </p>
            <p className="text-lg leading-relaxed text-gray-200">
              I am a MERN Stack Developer specializing in strategic architecture. 
              With over 5 years of experience building high-stakes applications, I don't just write code; 
              I architect digital ecosystems designed for long-term scalability and fault-tolerance.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="glass-panel p-4 rounded-lg">
                <h4 className="text-yellow-400 font-bold mb-1">Vision</h4>
                <p className="text-sm">Scalability-first approach to all backend microservices.</p>
              </div>
              <div className="glass-panel p-4 rounded-lg">
                <h4 className="text-yellow-400 font-bold mb-1">Execution</h4>
                <p className="text-sm">Pixel-perfect React interfaces with strategic state management.</p>
              </div>
            </div>
          </div>
        );

      case ChessPieceType.QUEEN:
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Sparkles size={32} className="text-yellow-400" />
              <h2 className="text-4xl font-bold tracking-wider text-yellow-400">The Queen's Gambit</h2>
            </div>
            <p className="text-gray-300">Versatility is the ultimate advantage. My tech stack spans the entire board.</p>
            <div className="space-y-4">
              {SKILLS.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-1">
                    <span className="font-semibold">{skill.name}</span>
                    <span className="text-yellow-400">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-yellow-400 h-full transition-all duration-1000" 
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case ChessPieceType.ROOK:
        return (
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <Layers size={32} className="text-yellow-400" />
              <h2 className="text-4xl font-bold tracking-wider text-yellow-400">The Fortifications</h2>
            </div>
            <div className="grid gap-6">
              {PROJECTS.map((project) => (
                <div key={project.title} className="glass-panel p-6 rounded-xl hover:border-yellow-400/50 transition-colors group">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-2xl font-bold text-white group-hover:text-yellow-400 transition-colors">{project.title}</h3>
                    <a href={project.link} className="text-gray-400 hover:text-white transition-colors">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                  <p className="text-gray-300 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs px-2 py-1 bg-yellow-400/10 text-yellow-400 border border-yellow-400/20 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case ChessPieceType.KNIGHT:
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Rocket size={32} className="text-yellow-400" />
              <h2 className="text-4xl font-bold tracking-wider text-yellow-400">Unconventional Jumps</h2>
            </div>
            <p className="text-lg text-gray-300">
              Creativity isn't linear. Outside of the code editor, I find inspiration in poetry and the strategic depth of rapid chess.
            </p>
            <div className="relative p-8 border-l-2 border-yellow-400/30 font-serif italic text-gray-200">
               "Logic is the board, creativity the move. Between the lines of code, I find my groove."
            </div>
            <div className="aspect-video glass-panel rounded-xl flex items-center justify-center text-gray-500 overflow-hidden relative">
               <img src="https://picsum.photos/800/450?grayscale&blur=2" alt="Chess Visual" className="absolute inset-0 w-full h-full object-cover opacity-30" />
               <span className="relative z-10 font-bold uppercase tracking-widest text-white/50">Strategic Playback</span>
            </div>
          </div>
        );

      case ChessPieceType.PAWN:
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Code2 size={32} className="text-yellow-400" />
              <h2 className="text-4xl font-bold tracking-wider text-yellow-400">Constant Progression</h2>
            </div>
            <p className="text-lg text-gray-300">
              The smallest pieces make the biggest difference in the end game. Continuous learning is my daily move.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <div className="mt-1 w-2 h-2 rounded-full bg-yellow-400" />
                <div>
                  <h4 className="font-bold text-white">AI/ML Integration</h4>
                  <p className="text-sm text-gray-400">Currently exploring GenAI for automated code refactoring.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-1 w-2 h-2 rounded-full bg-yellow-400" />
                <div>
                  <h4 className="font-bold text-white">WebAssembly</h4>
                  <p className="text-sm text-gray-400">Mastering high-performance computation in the browser.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-1 w-2 h-2 rounded-full bg-yellow-400" />
                <div>
                  <h4 className="font-bold text-white">Cloud Architecture</h4>
                  <p className="text-sm text-gray-400">Deep diving into Serverless and Edge computing strategies.</p>
                </div>
              </li>
            </ul>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end p-4 md:p-12 pointer-events-none">
      <div className="w-full max-w-2xl h-[85vh] glass-panel rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-y-auto pointer-events-auto border-yellow-400/20">
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 text-gray-400 hover:text-white transition-colors"
        >
          <X size={32} />
        </button>
        
        <div className="mb-6">
          <span className="text-xs uppercase tracking-widest text-yellow-500 font-bold">
            {activeSection} PIECE • {PIECE_METAPHORS[activeSection as keyof typeof PIECE_METAPHORS]}
          </span>
        </div>

        {renderContent()}
      </div>
    </div>
  );
};
