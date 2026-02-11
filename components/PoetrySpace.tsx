
import React from 'react';
import { Text, Float } from '@react-three/drei';
import { POEMS } from '../constants';

export const PoetrySpace: React.FC<{ active: boolean }> = ({ active }) => {
  if (!active) return null;

  return (
    <group position={[10, 5, -10]}>
      {POEMS.map((poem, idx) => (
        <Float key={idx} speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
          <Text
            fontSize={0.5}
            maxWidth={10}
            lineHeight={1.5}
            textAlign="left"
            color="#FFFFFF"
            font="https://fonts.gstatic.com/s/dancingscript/v16/If9cXURqL0WyS-vW898-S8LKN_EX.woff"
          >
            {poem.text}
            {`\n\n— ${poem.author}`}
          </Text>
        </Float>
      ))}
    </group>
  );
};
