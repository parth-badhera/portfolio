import React, { useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import gsap from 'gsap';

import { ChessPieceType } from '../types';
import Chessboard from './Chessboard';
import { Piece } from './ChessPieces';

interface SceneProps {
  activeSection: ChessPieceType;
  onPieceClick: (type: ChessPieceType) => void;
}

/* ================= CAMERA CONTROLLER ================= */

const CameraController: React.FC<{ activeSection: ChessPieceType }> = ({ activeSection }) => {
  const { camera, controls } = useThree() as any;

  useEffect(() => {
    if (!controls) return;

    const camPositions: Record<ChessPieceType, [number, number, number]> = {
      NONE: [8, 6, 10],

      KING: [2, 3, 4],
      QUEEN: [4, 3, 3],
      ROOK: [-5, 3, -3],
      KNIGHT: [6, 4, 2],
      PAWN: [0, 3, 6],
      BISHOP: [-2, 3, 4],
    };

    const targets: Record<ChessPieceType, [number, number, number]> = {
      NONE: [0, 0, 0],

      KING: [-0.5, 0, -0.5],
      QUEEN: [1.5, 0, -0.5],
      ROOK: [-3.5, 0, -3.5],
      KNIGHT: [3.5, 0, 1.5],
      PAWN: [-0.5, 0, 2.5],
      BISHOP: [-1.5, 0, 1.5],
    };

    gsap.to(camera.position, {
      x: camPositions[activeSection][0],
      y: camPositions[activeSection][1],
      z: camPositions[activeSection][2],
      duration: 1.4,
      ease: 'power3.inOut',
    });

    gsap.to(controls.target, {
      x: targets[activeSection][0],
      y: targets[activeSection][1],
      z: targets[activeSection][2],
      duration: 1.4,
      ease: 'power3.inOut',
    });

  }, [activeSection, camera, controls]);

  return null;
};

/* ================= MAIN SCENE ================= */

export const Scene: React.FC<SceneProps> = ({
  activeSection,
  onPieceClick,
}) => {
  return (
    <Canvas
      shadows
      camera={{ position: [8, 6, 10], fov: 50 }}
      style={{ width: '100%', height: '100%' }}
    >
      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.08}
        maxPolarAngle={Math.PI / 2.05}
        minDistance={4}
        maxDistance={30}
      />

      <CameraController activeSection={activeSection} />

      {/* Lighting */}
      <ambientLight intensity={0.8} />
      <directionalLight
        position={[6, 10, 6]}
        intensity={1.4}
        castShadow
      />

      {/* Board */}
      <Chessboard />

      {/* ================= PORTFOLIO PIECES ================= */}
      {/* All pieces aligned to board squares */}

      {/* KING → About */}
      <Piece
        position={[-0.5, 0, -0.5]}
        type={ChessPieceType.KING}
        pieceColor="white"
        isActive={activeSection === ChessPieceType.KING}
        onClick={() => onPieceClick(ChessPieceType.KING)}
        label="About"
      />

      {/* QUEEN → Skills */}
      <Piece
        position={[1.5, 0, -0.5]}
        type={ChessPieceType.QUEEN}
        pieceColor="white"
        isActive={activeSection === ChessPieceType.QUEEN}
        onClick={() => onPieceClick(ChessPieceType.QUEEN)}
        label="Skills"
      />

      {/* ROOK → Projects */}
      <Piece
        position={[-3.5, 0, -3.5]}
        type={ChessPieceType.ROOK}
        pieceColor="white"
        isActive={activeSection === ChessPieceType.ROOK}
        onClick={() => onPieceClick(ChessPieceType.ROOK)}
        label="Projects"
      />

      {/* KNIGHT → Hobbies */}
      <Piece
        position={[3.5, 0, 1.5]}
        type={ChessPieceType.KNIGHT}
        pieceColor="white"
        isActive={activeSection === ChessPieceType.KNIGHT}
        onClick={() => onPieceClick(ChessPieceType.KNIGHT)}
        label="Hobbies"
      />

      {/* PAWN → Growth */}
      <Piece
        position={[-0.5, 0, 2.5]}
        type={ChessPieceType.PAWN}
        pieceColor="white"
        isActive={activeSection === ChessPieceType.PAWN}
        onClick={() => onPieceClick(ChessPieceType.PAWN)}
        label="Growth"
      />

      {/* BISHOP → TBD */}
      <Piece
        position={[-1.5, 0, 1.5]}
        type={ChessPieceType.BISHOP}
        pieceColor="white"
        isActive={activeSection === ChessPieceType.BISHOP}
        onClick={() => onPieceClick(ChessPieceType.BISHOP)}
        label="Bishop"
      />

    </Canvas>
  );
};
