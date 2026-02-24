import { useState, useCallback, useRef, useEffect, type MouseEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { ThemeConfig } from "@/lib/themes";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  type: "ripple" | "spark" | "orb";
}

interface FloatingOrb {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
}

interface Props {
  theme: ThemeConfig;
}

export default function InteractiveBackground({ theme }: Props) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [floatingOrbs, setFloatingOrbs] = useState<FloatingOrb[]>([]);
  const counterRef = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const orbs: FloatingOrb[] = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 40 + Math.random() * 120,
      speed: 15 + Math.random() * 25,
      opacity: 0.03 + Math.random() * 0.05,
    }));
    setFloatingOrbs(orbs);
  }, []);

  const handleClick = useCallback(
    (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const newParticles: Particle[] = [];
      const baseId = counterRef.current;

      newParticles.push({
        id: baseId,
        x,
        y,
        size: 200,
        duration: 1,
        delay: 0,
        type: "ripple",
      });

      for (let i = 0; i < 12; i++) {
        newParticles.push({
          id: baseId + 1 + i,
          x: x + (Math.random() - 0.5) * 20,
          y: y + (Math.random() - 0.5) * 20,
          size: 3 + Math.random() * 6,
          duration: 0.6 + Math.random() * 0.8,
          delay: Math.random() * 0.15,
          type: "spark",
        });
      }

      for (let i = 0; i < 3; i++) {
        newParticles.push({
          id: baseId + 13 + i,
          x: x + (Math.random() - 0.5) * 40,
          y: y + (Math.random() - 0.5) * 40,
          size: 15 + Math.random() * 25,
          duration: 1.5 + Math.random() * 1,
          delay: Math.random() * 0.2,
          type: "orb",
        });
      }

      counterRef.current = baseId + 20;
      setParticles((prev) => [...prev, ...newParticles]);

      setTimeout(() => {
        setParticles((prev) =>
          prev.filter((p) => !newParticles.find((np) => np.id === p.id))
        );
      }, 3000);
    },
    []
  );

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0"
      onClick={handleClick}
      style={{
        background: theme.background,
        cursor: "crosshair",
      }}
      data-testid="interactive-background"
    >
      <div
        className="absolute inset-0"
        style={{ background: theme.backgroundPattern }}
      />
      {theme.textureOverlay !== "none" && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: theme.textureOverlay }}
        />
      )}

      {floatingOrbs.map((orb) => (
        <motion.div
          key={orb.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: orb.size,
            height: orb.size,
            background: `radial-gradient(circle, ${theme.particleColor} 0%, transparent 70%)`,
            opacity: orb.opacity,
            left: `${orb.x}%`,
            top: `${orb.y}%`,
            filter: "blur(20px)",
          }}
          animate={{
            x: [0, 50, -30, 20, 0],
            y: [0, -40, 30, -20, 0],
          }}
          transition={{
            duration: orb.speed,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      <AnimatePresence>
        {particles.map((particle) => {
          if (particle.type === "ripple") {
            return (
              <motion.div
                key={particle.id}
                className="absolute pointer-events-none"
                style={{
                  left: particle.x,
                  top: particle.y,
                  width: 0,
                  height: 0,
                  borderRadius: "50%",
                  border: `2px solid ${theme.particleColor}`,
                  transform: "translate(-50%, -50%)",
                }}
                initial={{ width: 0, height: 0, opacity: 0.6 }}
                animate={{
                  width: particle.size,
                  height: particle.size,
                  opacity: 0,
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: particle.duration,
                  delay: particle.delay,
                  ease: "easeOut",
                }}
              />
            );
          }

          if (particle.type === "spark") {
            const angle = Math.random() * Math.PI * 2;
            const distance = 40 + Math.random() * 80;
            return (
              <motion.div
                key={particle.id}
                className="absolute pointer-events-none rounded-full"
                style={{
                  left: particle.x,
                  top: particle.y,
                  width: particle.size,
                  height: particle.size,
                  background: theme.particleColor,
                  boxShadow: `0 0 ${particle.size * 2}px ${theme.particleColor}`,
                  transform: "translate(-50%, -50%)",
                }}
                initial={{ opacity: 1, scale: 1 }}
                animate={{
                  x: Math.cos(angle) * distance,
                  y: Math.sin(angle) * distance,
                  opacity: 0,
                  scale: 0,
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: particle.duration,
                  delay: particle.delay,
                  ease: "easeOut",
                }}
              />
            );
          }

          return (
            <motion.div
              key={particle.id}
              className="absolute pointer-events-none rounded-full"
              style={{
                left: particle.x,
                top: particle.y,
                width: particle.size,
                height: particle.size,
                background: `radial-gradient(circle, ${theme.particleColor}40, transparent)`,
                filter: "blur(4px)",
                transform: "translate(-50%, -50%)",
              }}
              initial={{ opacity: 0.5, scale: 0.5 }}
              animate={{
                y: -60 - Math.random() * 40,
                opacity: 0,
                scale: 1.5,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: particle.duration,
                delay: particle.delay,
                ease: "easeOut",
              }}
            />
          );
        })}
      </AnimatePresence>
    </div>
  );
}
