import React from 'react';

export default function Chessboard() {
  const size = 8;
  const squares = [];

  for (let x = 0; x < size; x++) {
    for (let z = 0; z < size; z++) {
      const isDark = (x + z) % 2 === 1;

      squares.push(
        <mesh
          key={`${x}-${z}`}
          position={[x - 3.5, 0, z - 3.5]}
          rotation={[-Math.PI / 2, 0, 0]}
          receiveShadow
        >
          <planeGeometry args={[1, 1]} />
          <meshStandardMaterial
            color={isDark ? '#1f2933' : '#e5e7eb'}
            roughness={0.7}
            metalness={0.1}
          />
        </mesh>
      );
    }
  }

  return (
    <group>
      {squares}

      {/* Base glow */}
      <mesh
        position={[0, -0.05, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[8.4, 8.4]} />
        <meshStandardMaterial
          color="#FFD700"
          transparent
          opacity={0.25}
        />
      </mesh>
    </group>
  );
}
