import { create } from 'zustand';
import { SceneTheme, SCENE_THEMES, CAROUSEL_CONFIG } from '@/utils/constants';

interface SceneState {
  theme: SceneTheme;
  rotationSpeed: number;
  bounceSpeed: number;
  lightsEnabled: boolean;
  autoRotate: boolean;
  setTheme: (theme: SceneTheme) => void;
  toggleTheme: () => void;
  setRotationSpeed: (speed: number) => void;
  setBounceSpeed: (speed: number) => void;
  toggleLights: () => void;
  toggleAutoRotate: () => void;
  resetSettings: () => void;
}

export const useSceneStore = create<SceneState>((set, get) => ({
  theme: 'day',
  rotationSpeed: CAROUSEL_CONFIG.rotationSpeed,
  bounceSpeed: CAROUSEL_CONFIG.horseBounceFrequency,
  lightsEnabled: true,
  autoRotate: true,

  setTheme: (theme) => set({ theme }),

  toggleTheme: () => {
    const current = get().theme;
    set({ theme: current === 'day' ? 'night' : 'day' });
  },

  setRotationSpeed: (speed) => set({ rotationSpeed: speed }),

  setBounceSpeed: (speed) => set({ bounceSpeed: speed }),

  toggleLights: () => set((state) => ({ lightsEnabled: !state.lightsEnabled })),

  toggleAutoRotate: () => set((state) => ({ autoRotate: !state.autoRotate })),

  resetSettings: () =>
    set({
      rotationSpeed: CAROUSEL_CONFIG.rotationSpeed,
      bounceSpeed: CAROUSEL_CONFIG.horseBounceFrequency,
      lightsEnabled: true,
      autoRotate: true,
    }),
}));

export const useCurrentTheme = () => {
  const theme = useSceneStore((state) => state.theme);
  return SCENE_THEMES[theme];
};
