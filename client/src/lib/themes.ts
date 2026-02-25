import type { ThemeId } from "@shared/schema";

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  description: string;
  clockFont: string;
  labelFont: string;
  background: string;
  clockFace: string;
  clockText: string;
  clockGlow: string;
  accent: string;
  accentText: string;
  surface: string;
  surfaceText: string;
  surfaceBorder: string;
  buttonBg: string;
  buttonText: string;
  buttonActiveBg: string;
  progressTrack: string;
  progressFill: string;
  particleColor: string;
  backgroundPattern: string;
  clockShadow: string;
  textureOverlay: string;
}

export const themes: Record<ThemeId, ThemeConfig> = {
  wooden: {
    id: "wooden",
    name: "Wooden Clock",
    description: "Warm oak with carved details",
    clockFont: "'Playfair Display', serif",
    labelFont: "'Lora', serif",
    background: "linear-gradient(135deg, #3e2723 0%, #5d4037 30%, #4e342e 70%, #3e2723 100%)",
    clockFace: "linear-gradient(145deg, #8d6e63 0%, #6d4c41 50%, #5d4037 100%)",
    clockText: "#ffecd2",
    clockGlow: "rgba(255, 236, 210, 0.15)",
    accent: "#a1887f",
    accentText: "#3e2723",
    surface: "rgba(93, 64, 55, 0.85)",
    surfaceText: "#efebe9",
    surfaceBorder: "rgba(161, 136, 127, 0.4)",
    buttonBg: "linear-gradient(145deg, #8d6e63, #6d4c41)",
    buttonText: "#ffecd2",
    buttonActiveBg: "linear-gradient(145deg, #a1887f, #8d6e63)",
    progressTrack: "rgba(62, 39, 35, 0.6)",
    progressFill: "linear-gradient(90deg, #a1887f, #d7ccc8)",
    particleColor: "#d7ccc8",
    backgroundPattern: `radial-gradient(ellipse at 20% 50%, rgba(141, 110, 99, 0.15) 0%, transparent 50%),
      radial-gradient(ellipse at 80% 20%, rgba(161, 136, 127, 0.1) 0%, transparent 50%)`,
    clockShadow: "0 20px 60px rgba(0,0,0,0.5), inset 0 2px 4px rgba(255,236,210,0.1), inset 0 -2px 4px rgba(0,0,0,0.3)",
    textureOverlay: "repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)",
  },
  chrome: {
    id: "chrome",
    name: "Metallic Chrome",
    description: "Polished steel and silver",
    clockFont: "'Space Grotesk', sans-serif",
    labelFont: "'Inter', sans-serif",
    background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
    clockFace: "linear-gradient(145deg, #c0c0c0 0%, #8a8a8a 30%, #a0a0a0 60%, #d0d0d0 100%)",
    clockText: "#1a1a2e",
    clockGlow: "rgba(192, 192, 192, 0.3)",
    accent: "#e94560",
    accentText: "#ffffff",
    surface: "rgba(26, 26, 46, 0.9)",
    surfaceText: "#e0e0e0",
    surfaceBorder: "rgba(192, 192, 192, 0.2)",
    buttonBg: "linear-gradient(145deg, #c0c0c0, #808080)",
    buttonText: "#1a1a2e",
    buttonActiveBg: "linear-gradient(145deg, #e94560, #c73e54)",
    progressTrack: "rgba(192, 192, 192, 0.15)",
    progressFill: "linear-gradient(90deg, #c0c0c0, #e0e0e0)",
    particleColor: "#c0c0c0",
    backgroundPattern: `radial-gradient(ellipse at 30% 70%, rgba(233, 69, 96, 0.08) 0%, transparent 50%),
      radial-gradient(ellipse at 70% 30%, rgba(192, 192, 192, 0.05) 0%, transparent 50%)`,
    clockShadow: "0 20px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.4), inset 0 -1px 0 rgba(0,0,0,0.4)",
    textureOverlay: "linear-gradient(180deg, rgba(255,255,255,0.05) 0%, transparent 50%, rgba(0,0,0,0.05) 100%)",
  },
  retro: {
    id: "retro",
    name: "Retro Digital",
    description: "Classic LCD green on black",
    clockFont: "'JetBrains Mono', monospace",
    labelFont: "'Fira Code', monospace",
    background: "linear-gradient(135deg, #0a0a0a 0%, #111111 50%, #0d0d0d 100%)",
    clockFace: "linear-gradient(145deg, #0d1a0d 0%, #0a140a 50%, #081008 100%)",
    clockText: "#33ff33",
    clockGlow: "rgba(51, 255, 51, 0.4)",
    accent: "#33ff33",
    accentText: "#0a0a0a",
    surface: "rgba(13, 26, 13, 0.9)",
    surfaceText: "#33ff33",
    surfaceBorder: "rgba(51, 255, 51, 0.2)",
    buttonBg: "linear-gradient(145deg, #1a331a, #0d1a0d)",
    buttonText: "#33ff33",
    buttonActiveBg: "linear-gradient(145deg, #33ff33, #22cc22)",
    progressTrack: "rgba(51, 255, 51, 0.1)",
    progressFill: "linear-gradient(90deg, #22cc22, #33ff33)",
    particleColor: "#33ff33",
    backgroundPattern: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(51, 255, 51, 0.02) 2px, rgba(51, 255, 51, 0.02) 4px)`,
    clockShadow: "0 20px 60px rgba(51, 255, 51, 0.15), inset 0 2px 10px rgba(51, 255, 51, 0.05), inset 0 -2px 10px rgba(0,0,0,0.5)",
    textureOverlay: "repeating-linear-gradient(0deg, rgba(0,0,0,0.15) 0px, rgba(0,0,0,0.15) 1px, transparent 1px, transparent 3px)",
  },
  glass: {
    id: "glass",
    name: "Glass Morphism",
    description: "Frosted translucent elegance",
    clockFont: "'Plus Jakarta Sans', sans-serif",
    labelFont: "'DM Sans', sans-serif",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
    clockFace: "rgba(255, 255, 255, 0.12)",
    clockText: "#ffffff",
    clockGlow: "rgba(255, 255, 255, 0.2)",
    accent: "#f093fb",
    accentText: "#1a1a2e",
    surface: "rgba(255, 255, 255, 0.1)",
    surfaceText: "#ffffff",
    surfaceBorder: "rgba(255, 255, 255, 0.2)",
    buttonBg: "rgba(255, 255, 255, 0.15)",
    buttonText: "#ffffff",
    buttonActiveBg: "rgba(255, 255, 255, 0.3)",
    progressTrack: "rgba(255, 255, 255, 0.1)",
    progressFill: "linear-gradient(90deg, rgba(255,255,255,0.4), rgba(240,147,251,0.6))",
    particleColor: "#ffffff",
    backgroundPattern: `radial-gradient(ellipse at 20% 80%, rgba(240, 147, 251, 0.3) 0%, transparent 50%),
      radial-gradient(ellipse at 80% 20%, rgba(102, 126, 234, 0.3) 0%, transparent 50%)`,
    clockShadow: "0 20px 60px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.3), 0 0 40px rgba(240,147,251,0.15)",
    textureOverlay: "none",
  },
  vintage: {
    id: "vintage",
    name: "Vintage Analog",
    description: "Aged paper and classic charm",
    clockFont: "'Libre Baskerville', serif",
    labelFont: "'Merriweather', serif",
    background: "linear-gradient(135deg, #2c1810 0%, #3c2415 30%, #2c1810 70%, #1a0f0a 100%)",
    clockFace: "linear-gradient(145deg, #f5e6d0 0%, #e8d5b8 30%, #dcc8a5 70%, #d4bc94 100%)",
    clockText: "#2c1810",
    clockGlow: "rgba(244, 230, 208, 0.15)",
    accent: "#8b4513",
    accentText: "#f5e6d0",
    surface: "rgba(44, 24, 16, 0.85)",
    surfaceText: "#f5e6d0",
    surfaceBorder: "rgba(139, 69, 19, 0.4)",
    buttonBg: "linear-gradient(145deg, #d4bc94, #c4a87a)",
    buttonText: "#2c1810",
    buttonActiveBg: "linear-gradient(145deg, #8b4513, #6d3410)",
    progressTrack: "rgba(139, 69, 19, 0.2)",
    progressFill: "linear-gradient(90deg, #8b4513, #d4bc94)",
    particleColor: "#d4bc94",
    backgroundPattern: `radial-gradient(ellipse at 50% 50%, rgba(139, 69, 19, 0.1) 0%, transparent 70%)`,
    clockShadow: "0 20px 60px rgba(0,0,0,0.5), inset 0 2px 4px rgba(245,230,208,0.15), inset 0 -2px 4px rgba(0,0,0,0.2)",
    textureOverlay: "none",
  },
  neon: {
    id: "neon",
    name: "Neon Cyberpunk",
    description: "Electric glow in the dark",
    clockFont: "'Oxanium', sans-serif",
    labelFont: "'Space Grotesk', sans-serif",
    background: "linear-gradient(135deg, #0a0015 0%, #110022 30%, #0d001a 70%, #05000d 100%)",
    clockFace: "rgba(10, 0, 30, 0.8)",
    clockText: "#ff00ff",
    clockGlow: "rgba(255, 0, 255, 0.5)",
    accent: "#00ffff",
    accentText: "#0a0015",
    surface: "rgba(17, 0, 34, 0.85)",
    surfaceText: "#e0d0ff",
    surfaceBorder: "rgba(255, 0, 255, 0.25)",
    buttonBg: "rgba(255, 0, 255, 0.15)",
    buttonText: "#ff00ff",
    buttonActiveBg: "rgba(0, 255, 255, 0.2)",
    progressTrack: "rgba(255, 0, 255, 0.1)",
    progressFill: "linear-gradient(90deg, #ff00ff, #00ffff)",
    particleColor: "#ff00ff",
    backgroundPattern: `radial-gradient(ellipse at 20% 80%, rgba(255, 0, 255, 0.08) 0%, transparent 50%),
      radial-gradient(ellipse at 80% 20%, rgba(0, 255, 255, 0.06) 0%, transparent 50%),
      radial-gradient(ellipse at 50% 50%, rgba(255, 0, 255, 0.03) 0%, transparent 70%)`,
    clockShadow: "0 0 40px rgba(255,0,255,0.3), 0 0 80px rgba(255,0,255,0.15), 0 20px 60px rgba(0,0,0,0.5), inset 0 0 30px rgba(255,0,255,0.05)",
    textureOverlay: "none",
  },
  pitchblack: {
    id: "pitchblack",
    name: "Pitch Black",
    description: "Pure darkness, OLED-friendly",
    clockFont: "'Space Grotesk', sans-serif",
    labelFont: "'Inter', sans-serif",
    background: "#000000",
    clockFace: "rgba(255, 255, 255, 0.03)",
    clockText: "#ffffff",
    clockGlow: "rgba(255, 255, 255, 0.08)",
    accent: "#ffffff",
    accentText: "#000000",
    surface: "rgba(255, 255, 255, 0.04)",
    surfaceText: "#b0b0b0",
    surfaceBorder: "rgba(255, 255, 255, 0.08)",
    buttonBg: "rgba(255, 255, 255, 0.06)",
    buttonText: "#ffffff",
    buttonActiveBg: "rgba(255, 255, 255, 0.12)",
    progressTrack: "rgba(255, 255, 255, 0.06)",
    progressFill: "linear-gradient(90deg, #555555, #ffffff)",
    particleColor: "#ffffff",
    backgroundPattern: "none",
    clockShadow: "0 0 40px rgba(255,255,255,0.03), 0 20px 60px rgba(0,0,0,0.8)",
    textureOverlay: "none",
  },
};

export function getTheme(id: ThemeId): ThemeConfig {
  return themes[id];
}

export const themeList = Object.values(themes);
