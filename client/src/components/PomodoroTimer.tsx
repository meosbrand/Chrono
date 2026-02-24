import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { Play, Pause, RotateCcw, SkipForward } from "lucide-react";
import type { ThemeConfig } from "@/lib/themes";
import type { TimerPhase } from "@/hooks/use-timer";
import { playClickSound } from "@/lib/sounds";

interface Props {
  theme: ThemeConfig;
  phase: TimerPhase;
  timeLeft: number;
  progress: number;
  isRunning: boolean;
  sessionsCompleted: number;
  soundEnabled: boolean;
  volume: number;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onSkip: () => void;
}

export default function PomodoroTimer({
  theme,
  phase,
  timeLeft,
  progress,
  isRunning,
  sessionsCompleted,
  soundEnabled,
  volume,
  onStart,
  onPause,
  onReset,
  onSkip,
}: Props) {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const phaseLabel = {
    idle: "Ready to Focus",
    work: "Focus Time",
    break: "Short Break",
    longBreak: "Long Break",
  }[phase];

  const phaseColor = phase === "work" ? theme.accent : phase === "break" || phase === "longBreak" ? theme.clockText : theme.surfaceText;

  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  const handleClick = (fn: () => void) => {
    if (soundEnabled) playClickSound(volume);
    fn();
  };

  return (
    <motion.div
      className="flex flex-col items-center gap-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      data-testid="pomodoro-timer"
    >
      <motion.p
        className="text-sm font-medium tracking-widest uppercase"
        style={{
          color: phaseColor,
          fontFamily: theme.labelFont,
          textShadow: theme.id === "neon" ? `0 0 10px ${phaseColor}` : "none",
        }}
        data-testid="text-phase"
      >
        {phaseLabel}
      </motion.p>

      <div className="relative">
        <svg width="220" height="220" viewBox="0 0 220 220">
          <circle
            cx="110"
            cy="110"
            r={radius}
            fill="none"
            stroke={theme.progressTrack}
            strokeWidth="6"
          />
          <motion.circle
            cx="110"
            cy="110"
            r={radius}
            fill="none"
            stroke={phase === "idle" ? "transparent" : "url(#progressGradient)"}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 110 110)"
            style={{
              filter: theme.id === "neon" ? `drop-shadow(0 0 8px ${theme.accent})` : "none",
            }}
            initial={false}
            animate={{ strokeDashoffset }}
            transition={{ duration: 0.5, ease: "linear" }}
          />
          <defs>
            <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={theme.accent} />
              <stop offset="100%" stopColor={theme.clockText} />
            </linearGradient>
          </defs>
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className="text-4xl md:text-5xl font-bold tabular-nums"
            style={{
              color: theme.clockText,
              fontFamily: theme.clockFont,
              textShadow: theme.id === "neon" ? `0 0 15px ${theme.clockGlow}` : "none",
            }}
            data-testid="text-timer"
          >
            {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
          </motion.span>
          <span
            className="text-xs mt-1 opacity-60"
            style={{ color: theme.surfaceText, fontFamily: theme.labelFont }}
          >
            Session {sessionsCompleted + (phase === "work" ? 1 : 0)}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <TimerButton
          theme={theme}
          onClick={() => handleClick(onReset)}
          label="Reset"
          testId="button-reset"
        >
          <RotateCcw size={18} />
        </TimerButton>

        <motion.button
          className="relative flex items-center justify-center rounded-full"
          style={{
            width: 64,
            height: 64,
            background: isRunning ? theme.buttonBg : theme.buttonActiveBg,
            color: isRunning ? theme.buttonText : theme.accentText,
            boxShadow: theme.id === "neon"
              ? `0 0 20px ${theme.accent}60, 0 4px 15px rgba(0,0,0,0.3)`
              : "0 4px 15px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)",
            border: theme.id === "glass" ? "1px solid rgba(255,255,255,0.2)" : "none",
          }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => (isRunning ? handleClick(onPause) : handleClick(onStart))}
          data-testid="button-play-pause"
        >
          {isRunning ? <Pause size={24} /> : <Play size={24} className="ml-0.5" />}
        </motion.button>

        <TimerButton
          theme={theme}
          onClick={() => handleClick(onSkip)}
          label="Skip"
          testId="button-skip"
        >
          <SkipForward size={18} />
        </TimerButton>
      </div>

      <div className="flex gap-1.5" data-testid="session-dots">
        {Array.from({ length: 4 }).map((_, i) => (
          <motion.div
            key={i}
            className="rounded-full"
            style={{
              width: 8,
              height: 8,
              background: i < sessionsCompleted % 4
                ? theme.accent
                : `${theme.surfaceText}30`,
              boxShadow: i < sessionsCompleted % 4 && theme.id === "neon"
                ? `0 0 8px ${theme.accent}`
                : "none",
            }}
            animate={{
              scale: i < sessionsCompleted % 4 ? [1, 1.3, 1] : 1,
            }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>
    </motion.div>
  );
}

function TimerButton({
  theme,
  onClick,
  children,
  label,
  testId,
}: {
  theme: ThemeConfig;
  onClick: () => void;
  children: ReactNode;
  label: string;
  testId: string;
}) {
  return (
    <motion.button
      className="flex items-center justify-center rounded-full"
      style={{
        width: 44,
        height: 44,
        background: theme.buttonBg,
        color: theme.buttonText,
        boxShadow: theme.id === "neon"
          ? `0 0 10px ${theme.accent}30`
          : "0 2px 8px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.1)",
        border: theme.id === "glass" ? "1px solid rgba(255,255,255,0.15)" : "none",
        backdropFilter: theme.id === "glass" ? "blur(10px)" : undefined,
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.92 }}
      onClick={onClick}
      title={label}
      data-testid={testId}
    >
      {children}
    </motion.button>
  );
}
