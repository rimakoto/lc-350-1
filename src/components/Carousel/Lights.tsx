import { useMemo } from 'react';
import { useLightFlicker } from '@/hooks/useAnimation';
import { CAROUSEL_CONFIG } from '@/utils/constants';
import { useCurrentTheme } from '@/store/useSceneStore';

interface LightProps {
  index: number;
  angle: number;
}

const SingleLight = ({ index, angle }: LightProps) => {
  const lightRef = useLightFlicker(index);
  const theme = useCurrentTheme();
  const x = Math.cos(angle) * CAROUSEL_CONFIG.lightRadius;
  const z = Math.sin(angle) * CAROUSEL_CONFIG.lightRadius;

  return (
    <group position={[x, CAROUSEL_CONFIG.lightHeight, z]}>
      <pointLight
        ref={lightRef}
        color={theme.lightColor}
        intensity={theme.lightIntensity}
        distance={8}
        decay={2}
      />
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.08, 0.1, 0.3, 12]} />
        <meshStandardMaterial
          color="#FFD700"
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
      <mesh position={[0, -0.05, 0]}>
        <sphereGeometry args={[0.12, 12, 12]} />
        <meshStandardMaterial
          color={theme.lightColor}
          emissive={theme.lightColor}
          emissiveIntensity={0.8}
          transparent
          opacity={0.9}
        />
      </mesh>
      <mesh position={[0, -0.05, 0]}>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive="#FFFFFF"
          emissiveIntensity={1}
          transparent
          opacity={0.95}
        />
      </mesh>
    </group>
  );
};

export const Lights = () => {
  const lights = useMemo(() => {
    const l: { index: number; angle: number }[] = [];
    for (let i = 0; i < CAROUSEL_CONFIG.lightCount; i++) {
      l.push({
        index: i,
        angle: (i / CAROUSEL_CONFIG.lightCount) * Math.PI * 2,
      });
    }
    return l;
  }, []);

  return (
    <group>
      {lights.map((light) => (
        <SingleLight key={light.index} {...light} />
      ))}
    </group>
  );
};
