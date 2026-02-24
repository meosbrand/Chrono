import { type CSSProperties, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX, Eye, EyeOff, Clock, Type } from "lucide-react";
import type { UserSettings, ThemeId } from "@shared/schema";
import type { ThemeConfig } from "@/lib/themes";
import ThemeSelector from "./ThemeSelector";
import { playClickSound } from "@/lib/sounds";

interface Props {
  settings: UserSettings;
  theme: ThemeConfig;
  onUpdate: (updates: Partial<UserSettings>) => void;
}

export default function SettingsPanel({ settings, theme, onUpdate }: Props) {
  const inputStyle: CSSProperties = {
    background: theme.surface,
    color: theme.surfaceText,
    border: `1px solid ${theme.surfaceBorder}`,
    fontFamily: theme.labelFont,
    backdropFilter: theme.id === "glass" ? "blur(10px)" : undefined,
  };

  return (
    <div className="space-y-5" data-testid="settings-panel">
      <ThemeSelector
        currentTheme={settings.theme}
        activeTheme={theme}
        onSelect={(id: ThemeId) => onUpdate({ theme: id })}
      />

      <div className="space-y-3">
        <h3
          className="text-sm font-semibold tracking-widest uppercase"
          style={{ color: theme.surfaceText, fontFamily: theme.labelFont }}
        >
          Display
        </h3>

        <ToggleRow
          theme={theme}
          label="Show Seconds"
          icon={<Eye size={14} />}
          offIcon={<EyeOff size={14} />}
          value={settings.showSeconds}
          onChange={(v) => onUpdate({ showSeconds: v })}
          soundEnabled={settings.soundEnabled}
          volume={settings.volume}
          testId="toggle-seconds"
        />

        <ToggleRow
          theme={theme}
          label="24-Hour Format"
          icon={<Clock size={14} />}
          offIcon={<Clock size={14} />}
          value={settings.use24Hour}
          onChange={(v) => onUpdate({ use24Hour: v })}
          soundEnabled={settings.soundEnabled}
          volume={settings.volume}
          testId="toggle-24hour"
        />
      </div>

      <div className="space-y-3">
        <h3
          className="text-sm font-semibold tracking-widest uppercase"
          style={{ color: theme.surfaceText, fontFamily: theme.labelFont }}
        >
          Custom Text
        </h3>
        <div className="flex items-center gap-2">
          <Type size={14} style={{ color: theme.surfaceText, opacity: 0.6 }} />
          <input
            type="text"
            value={settings.customText}
            onChange={(e) => onUpdate({ customText: e.target.value })}
            placeholder="Add custom message..."
            className="flex-1 px-3 py-2 rounded-lg text-sm outline-none"
            style={inputStyle}
            maxLength={60}
            data-testid="input-custom-text"
          />
        </div>
      </div>

      <div className="space-y-3">
        <h3
          className="text-sm font-semibold tracking-widest uppercase"
          style={{ color: theme.surfaceText, fontFamily: theme.labelFont }}
        >
          Sound
        </h3>

        <ToggleRow
          theme={theme}
          label="Sound Effects"
          icon={<Volume2 size={14} />}
          offIcon={<VolumeX size={14} />}
          value={settings.soundEnabled}
          onChange={(v) => onUpdate({ soundEnabled: v })}
          soundEnabled={settings.soundEnabled}
          volume={settings.volume}
          testId="toggle-sound"
        />

        {settings.soundEnabled && (
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <VolumeX size={12} style={{ color: theme.surfaceText, opacity: 0.5 }} />
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={settings.volume}
              onChange={(e) => onUpdate({ volume: parseFloat(e.target.value) })}
              className="flex-1 h-1.5 rounded-full appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, ${theme.accent} 0%, ${theme.accent} ${settings.volume * 100}%, ${theme.progressTrack} ${settings.volume * 100}%, ${theme.progressTrack} 100%)`,
                accentColor: theme.accent,
              }}
              data-testid="slider-volume"
            />
            <Volume2 size={12} style={{ color: theme.surfaceText, opacity: 0.5 }} />
          </motion.div>
        )}
      </div>

      <div className="space-y-3">
        <h3
          className="text-sm font-semibold tracking-widest uppercase"
          style={{ color: theme.surfaceText, fontFamily: theme.labelFont }}
        >
          Timer
        </h3>
        <div className="grid grid-cols-2 gap-2">
          <NumberInput
            label="Work (min)"
            value={settings.timerPreset.workMinutes}
            onChange={(v) => onUpdate({ timerPreset: { ...settings.timerPreset, workMinutes: v } })}
            min={1}
            max={120}
            style={inputStyle}
            theme={theme}
            testId="input-work-minutes"
          />
          <NumberInput
            label="Break (min)"
            value={settings.timerPreset.breakMinutes}
            onChange={(v) => onUpdate({ timerPreset: { ...settings.timerPreset, breakMinutes: v } })}
            min={1}
            max={60}
            style={inputStyle}
            theme={theme}
            testId="input-break-minutes"
          />
          <NumberInput
            label="Long Break"
            value={settings.timerPreset.longBreakMinutes}
            onChange={(v) => onUpdate({ timerPreset: { ...settings.timerPreset, longBreakMinutes: v } })}
            min={1}
            max={120}
            style={inputStyle}
            theme={theme}
            testId="input-long-break"
          />
          <NumberInput
            label="Sessions"
            value={settings.timerPreset.sessionsBeforeLongBreak}
            onChange={(v) => onUpdate({ timerPreset: { ...settings.timerPreset, sessionsBeforeLongBreak: v } })}
            min={1}
            max={10}
            style={inputStyle}
            theme={theme}
            testId="input-sessions"
          />
        </div>
      </div>
    </div>
  );
}

function ToggleRow({
  theme,
  label,
  icon,
  offIcon,
  value,
  onChange,
  soundEnabled,
  volume,
  testId,
}: {
  theme: ThemeConfig;
  label: string;
  icon: ReactNode;
  offIcon: ReactNode;
  value: boolean;
  onChange: (v: boolean) => void;
  soundEnabled: boolean;
  volume: number;
  testId: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span style={{ color: theme.surfaceText, opacity: 0.6 }}>{value ? icon : offIcon}</span>
        <span className="text-xs" style={{ color: theme.surfaceText, fontFamily: theme.labelFont }}>
          {label}
        </span>
      </div>
      <motion.button
        className="relative rounded-full"
        style={{
          width: 40,
          height: 22,
          background: value ? theme.accent : `${theme.surfaceText}30`,
          boxShadow: value && theme.id === "neon" ? `0 0 8px ${theme.accent}60` : "inset 0 1px 3px rgba(0,0,0,0.2)",
        }}
        onClick={() => {
          onChange(!value);
          if (soundEnabled) playClickSound(volume);
        }}
        whileTap={{ scale: 0.95 }}
        data-testid={testId}
      >
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 18,
            height: 18,
            top: 2,
            background: value ? theme.accentText : theme.surfaceText,
            boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
          }}
          animate={{ left: value ? 20 : 2 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      </motion.button>
    </div>
  );
}

function NumberInput({
  label,
  value,
  onChange,
  min,
  max,
  style,
  theme,
  testId,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  style: CSSProperties;
  theme: ThemeConfig;
  testId: string;
}) {
  return (
    <div className="space-y-1">
      <label className="text-[10px] opacity-60" style={{ color: theme.surfaceText, fontFamily: theme.labelFont }}>
        {label}
      </label>
      <input
        type="number"
        value={value}
        onChange={(e) => {
          const v = parseInt(e.target.value);
          if (v >= min && v <= max) onChange(v);
        }}
        min={min}
        max={max}
        className="w-full px-3 py-1.5 rounded-lg text-sm outline-none"
        style={style}
        data-testid={testId}
      />
    </div>
  );
}
