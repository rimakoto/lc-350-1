import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CAROUSEL_CONFIG } from '@/utils/constants';
import { useSceneStore } from '@/store/useSceneStore';

export const useCarouselRotation = () => {
  const groupRef = useRef<THREE.Group>(null);
  const { rotationSpeed, autoRotate } = useSceneStore();

  useFrame((_, delta) => {
    if (groupRef.current && autoRotate) {
      groupRef.current.rotation.y += rotationSpeed * delta;
    }
  });

  return groupRef;
};

export const useHorseBounce = (index: number, total: number) => {
  const horseRef = useRef<THREE.Group>(null);
  const { bounceSpeed } = useSceneStore();
  const phase = useMemo(() => (index / total) * Math.PI * 2, [index, total]);

  useFrame((state) => {
    if (horseRef.current) {
      const time = state.clock.getElapsedTime();
      const bounce =
        Math.sin(time * bounceSpeed + phase) *
        CAROUSEL_CONFIG.horseBounceAmplitude;
      horseRef.current.position.y =
        CAROUSEL_CONFIG.horseBaseHeight + bounce;
    }
  });

  return horseRef;
};

export const useLightFlicker = (index: number) => {
  const lightRef = useRef<THREE.PointLight>(null);
  const { lightsEnabled } = useSceneStore();
  const baseIntensity = useMemo(() => 0.8 + Math.random() * 0.4, []);

  useFrame((state) => {
    if (lightRef.current) {
      const time = state.clock.getElapsedTime();
      const flicker = Math.sin(time * 3 + index * 0.5) * 0.2 + 0.8;
      lightRef.current.intensity = lightsEnabled
        ? baseIntensity * flicker
        : 0;
    }
  });

  return lightRef;
};

export const useParticles = (count: number) => {
  const particlesRef = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = Math.random() * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (particlesRef.current) {
      const time = state.clock.getElapsedTime();
      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < count; i++) {
        positions[i * 3 + 1] += Math.sin(time * 0.5 + i) * 0.002;
        if (positions[i * 3 + 1] > 20) positions[i * 3 + 1] = 0;
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return { particlesRef, positions };
};
