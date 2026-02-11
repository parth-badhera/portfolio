import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Text } from '@react-three/drei';
import * as THREE from 'three';
import { ChessPieceType } from '../types';

interface PieceProps {
  position: [number, number, number];
  type: ChessPieceType;
  pieceColor: 'white' | 'black';
  isActive?: boolean;
  onClick?: () => void;
  label?: string;
}

export const Piece: React.FC<PieceProps> = ({
  position,
  type,
  pieceColor,
  isActive = false,
  onClick,
  label,
}) => {
  const meshRef = useRef<THREE.Group>(null);

  const baseColor =
    pieceColor === 'white' ? '#f5f5f5' : '#111111';

  const highlightColor = '#FFD700';

  const materialColor = isActive ? highlightColor : baseColor;

  useFrame(() => {
    if (isActive && meshRef.current) {
      meshRef.current.rotation.y += 0.02;
    }
  });

  const renderShape = () => {
    switch (type) {
      case ChessPieceType.KING:
        return <cylinderGeometry args={[0.3, 0.5, 1.3, 32]} />;

      case ChessPieceType.QUEEN:
        return <cylinderGeometry args={[0.25, 0.45, 1.1, 32]} />;

      case ChessPieceType.ROOK:
        return <boxGeometry args={[0.6, 0.8, 0.6]} />;

      case ChessPieceType.KNIGHT:
        return <boxGeometry args={[0.5, 0.9, 0.4]} />;

      case ChessPieceType.BISHOP:
        return <cylinderGeometry args={[0.25, 0.4, 1.0, 32]} />;

      case ChessPieceType.PAWN:
        return <sphereGeometry args={[0.3, 32, 32]} />;

      default:
        return null;
    }
  };

  return (
    <Float
      speed={isActive ? 3 : 1.5}
      rotationIntensity={isActive ? 1 : 0.3}
      floatIntensity={isActive ? 1.2 : 0.4}
    >
      <group
        position={[position[0], position[1] + 0.2, position[2]]}
        onClick={(e) => {
          e.stopPropagation();
          onClick?.();
        }}
      >
        <mesh ref={meshRef} castShadow receiveShadow>
          {renderShape()}
          <meshStandardMaterial
            color={materialColor}
            metalness={pieceColor === 'white' ? 0.7 : 0.4}
            roughness={0.3}
          />
        </mesh>

        {label && (
          <Text
            position={[0, -1.1, 0]}
            fontSize={0.25}
            color={isActive ? highlightColor : 'white'}
          >
            {label}
          </Text>
        )}
      </group>
    </Float>
  );
};
