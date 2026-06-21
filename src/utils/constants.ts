export const CAROUSEL_CONFIG = {
  platformRadius: 5,
  platformHeight: 0.5,
  roofHeight: 6,
  roofRadius: 5.5,
  centralPoleRadius: 0.3,
  centralPoleHeight: 7,
  horseCount: 6,
  horseRadius: 3.8,
  horseBaseHeight: 1.2,
  horseBounceAmplitude: 0.8,
  horseBounceFrequency: 1.5,
  rotationSpeed: 0.15,
  lightCount: 24,
  lightRadius: 5.2,
  lightHeight: 5.6,
};

export const HORSE_COLORS = [
  { body: '#E74C3C', saddle: '#8B4513', mane: '#2C3E50' },
  { body: '#3498DB', saddle: '#DAA520', mane: '#1A1A2E' },
  { body: '#2ECC71', saddle: '#8B008B', mane: '#2C3E50' },
  { body: '#F39C12', saddle: '#2C3E50', mane: '#8B4513' },
  { body: '#9B59B6', saddle: '#FFD700', mane: '#2C3E50' },
  { body: '#E91E63', saddle: '#00BCD4', mane: '#1A1A2E' },
];

export const SCENE_THEMES = {
  day: {
    background: '#87CEEB',
    ambientColor: '#FFFFFF',
    ambientIntensity: 0.6,
    directionalColor: '#FFF8DC',
    directionalIntensity: 1.0,
    fogColor: '#B0E0E6',
    fogDensity: 0.02,
    lightColor: '#FFD700',
    lightIntensity: 0.8,
    platformColor: '#DEB887',
    roofColor: '#8B0000',
    poleColor: '#DAA520',
    particles: false,
  },
  night: {
    background: '#0A0A2A',
    ambientColor: '#4169E1',
    ambientIntensity: 0.3,
    directionalColor: '#483D8B',
    directionalIntensity: 0.4,
    fogColor: '#191970',
    fogDensity: 0.03,
    lightColor: '#FFA500',
    lightIntensity: 1.5,
    platformColor: '#654321',
    roofColor: '#4B0082',
    poleColor: '#B8860B',
    particles: true,
  },
};

export type SceneTheme = keyof typeof SCENE_THEMES;
