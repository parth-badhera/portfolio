import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, Text } from '@react-three/drei';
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

const modelMap: Record<ChessPieceType, string> = {
  [ChessPieceType.NONE]: '',
  [ChessPieceType.KING]: 'king.glb',
  [ChessPieceType.QUEEN]: 'queen.glb',
  [ChessPieceType.ROOK]: 'rook.glb',
  [ChessPieceType.KNIGHT]: 'knight.glb',
  [ChessPieceType.BISHOP]: 'bishop.glb',
  [ChessPieceType.PAWN]: 'pawn.glb',
};

export const Piece: React.FC<PieceProps> = ({
  position,
  type,
  pieceColor,
  isActive = false,
  onClick,
  label,
}) => {
  const rotateRef = useRef<THREE.Group>(null);

  const file = modelMap[type];
  if (!file) return null;

  const { scene } = useGLTF(`/models/${file}`);

  const model = useMemo(() => {
    const cloned = scene.clone(true);

    // Reset transforms
    cloned.position.set(0, 0, 0);
    cloned.rotation.set(0, 0, 0);
    cloned.scale.set(1, 1, 1);

    // First bounding box
    const box = new THREE.Box3().setFromObject(cloned);
    const size = new THREE.Vector3();
    box.getSize(size);

    // Normalize scale
    const maxDim = Math.max(size.x, size.y, size.z);
    const scaleFactor = 1.2 / maxDim;
    cloned.scale.setScalar(scaleFactor);

    // Recalculate AFTER scaling
    const scaledBox = new THREE.Box3().setFromObject(cloned);

    // Snap base to Y=0
    cloned.position.y -= scaledBox.min.y;

    // Center XZ
    const center = new THREE.Vector3();
    scaledBox.getCenter(center);
    cloned.position.x -= center.x;
    cloned.position.z -= center.z;

    // Material override
    cloned.traverse((child: any) => {
      if (child.isMesh) {
        child.material = new THREE.MeshStandardMaterial({
          color: pieceColor === 'white' ? '#f5f5f5' : '#111111',
          metalness: 0.6,
          roughness: 0.35,
        });
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    return cloned;
  }, [scene, pieceColor]);

  useFrame(() => {
    if (isActive && rotateRef.current) {
      rotateRef.current.rotation.y += 0.02;
    }
  });

  return (
    <group
      position={[position[0], 0.01, position[2]]} // 0.01 prevents z-fighting
      onClick={(e) => {
        e.stopPropagation();
        onClick?.();
      }}
    >
      <group ref={rotateRef}>
        <primitive object={model} />
      </group>

      {label && (
        <Text
          position={[0, -1.3, 0]}
          fontSize={0.25}
          color={isActive ? '#FFD700' : 'white'}
        >
          {label}
        </Text>
      )}
    </group>
  );
};

useGLTF.preload('/models/king.glb');
useGLTF.preload('/models/queen.glb');
useGLTF.preload('/models/rook.glb');
useGLTF.preload('/models/knight.glb');
useGLTF.preload('/models/bishop.glb');
useGLTF.preload('/models/pawn.glb');
