import { useState, useRef, useCallback, useEffect } from "react";
import type { TimerPreset } from "@shared/schema";
import { playStartSound, playStopSound, playCompleteSound } from "@/lib/sounds";

export type TimerPhase = "work" | "break" | "longBreak" | "idle";

interface TimerState {
  phase: TimerPhase;
  timeLeft: number;
  totalTime: number;
  isRunning: boolean;
  sessionsCompleted: number;
}

export function useTimer(preset: TimerPreset, soundEnabled: boolean, volume: number) {
  const [state, setState] = useState<TimerState>({
    phase: "idle",
    timeLeft: preset.workMinutes * 60,
    totalTime: preset.workMinutes * 60,
    isRunning: false,
    sessionsCompleted: 0,
  });

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startPhase = useCallback((phase: TimerPhase, sessions: number) => {
    let duration: number;
    switch (phase) {
      case "work":
        duration = preset.workMinutes * 60;
        break;
      case "break":
        duration = preset.breakMinutes * 60;
        break;
      case "longBreak":
        duration = preset.longBreakMinutes * 60;
        break;
      default:
        duration = preset.workMinutes * 60;
    }
    setState({
      phase,
      timeLeft: duration,
      totalTime: duration,
      isRunning: true,
      sessionsCompleted: sessions,
    });
  }, [preset]);

  useEffect(() => {
    clearTimer();
    if (state.isRunning && state.timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setState(prev => {
          if (prev.timeLeft <= 1) {
            if (soundEnabled) playCompleteSound(volume);

            if (prev.phase === "work") {
              const newSessions = prev.sessionsCompleted + 1;
              const needsLongBreak = newSessions % preset.sessionsBeforeLongBreak === 0;
              const nextPhase = needsLongBreak ? "longBreak" : "break";
              const nextDuration = needsLongBreak
                ? preset.longBreakMinutes * 60
                : preset.breakMinutes * 60;
              return {
                phase: nextPhase,
                timeLeft: nextDuration,
                totalTime: nextDuration,
                isRunning: true,
                sessionsCompleted: newSessions,
              };
            } else {
              const nextDuration = preset.workMinutes * 60;
              return {
                phase: "work",
                timeLeft: nextDuration,
                totalTime: nextDuration,
                isRunning: true,
                sessionsCompleted: prev.sessionsCompleted,
              };
            }
          }
          return { ...prev, timeLeft: prev.timeLeft - 1 };
        });
      }, 1000);
    }
    return clearTimer;
  }, [state.isRunning, state.timeLeft > 0, clearTimer, preset, soundEnabled, volume]);

  const start = useCallback(() => {
    if (soundEnabled) playStartSound(volume);
    if (state.phase === "idle") {
      startPhase("work", 0);
    } else {
      setState(prev => ({ ...prev, isRunning: true }));
    }
  }, [state.phase, startPhase, soundEnabled, volume]);

  const pause = useCallback(() => {
    if (soundEnabled) playStopSound(volume);
    setState(prev => ({ ...prev, isRunning: false }));
  }, [soundEnabled, volume]);

  const reset = useCallback(() => {
    if (soundEnabled) playStopSound(volume);
    clearTimer();
    setState({
      phase: "idle",
      timeLeft: preset.workMinutes * 60,
      totalTime: preset.workMinutes * 60,
      isRunning: false,
      sessionsCompleted: 0,
    });
  }, [clearTimer, preset, soundEnabled, volume]);

  const skip = useCallback(() => {
    if (soundEnabled) playClickSound(volume);
    if (state.phase === "work") {
      const newSessions = state.sessionsCompleted + 1;
      const needsLongBreak = newSessions % preset.sessionsBeforeLongBreak === 0;
      startPhase(needsLongBreak ? "longBreak" : "break", newSessions);
    } else {
      startPhase("work", state.sessionsCompleted);
    }
  }, [state.phase, state.sessionsCompleted, startPhase, preset, soundEnabled, volume]);

  const progress = state.totalTime > 0 ? 1 - state.timeLeft / state.totalTime : 0;

  return {
    ...state,
    progress,
    start,
    pause,
    reset,
    skip,
  };
}

function playClickSound(volume: number) {
  const ctx = new AudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.frequency.value = 1200;
  osc.type = "square";
  gain.gain.setValueAtTime(volume * 0.1, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
  osc.start();
  osc.stop(ctx.currentTime + 0.05);
}
