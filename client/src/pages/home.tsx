import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Settings, X, Download } from "lucide-react";
import { type UserSettings, type ThemeId, defaultSettings } from "@shared/schema";
import { getTheme } from "@/lib/themes";
import { loadSettings, saveSettings } from "@/lib/store";
import { useTimer } from "@/hooks/use-timer";
import { useReminders } from "@/hooks/use-reminders";
import InteractiveBackground from "@/components/InteractiveBackground";
import DigitalClock from "@/components/DigitalClock";
import PomodoroTimer from "@/components/PomodoroTimer";
import ReminderPanel from "@/components/ReminderPanel";
import SettingsPanel from "@/components/SettingsPanel";
import { playClickSound } from "@/lib/sounds";

export default function Home() {
  const [settings, setSettings] = useState<UserSettings>(() => loadSettings());
  const [showPanel, setShowPanel] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<any>(null);

  const theme = getTheme(settings.theme);

  const timer = useTimer(settings.timerPreset, settings.soundEnabled, settings.volume);
  const { reminders, addReminder, removeReminder, toggleReminder } = useReminders(
    settings.soundEnabled,
    settings.volume
  );

  const updateSettings = useCallback((updates: Partial<UserSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...updates };
      saveSettings(next);
      return next;
    });
  }, []);

  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (installPrompt) {
      installPrompt.prompt();
      await installPrompt.userChoice;
      setInstallPrompt(null);
    }
  };

  return (
    <div className="relative min-h-screen select-none" data-testid="home-page">
      <InteractiveBackground theme={theme} />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-8">
        <div className="flex flex-col items-center gap-8 max-w-lg w-full">
          <DigitalClock
            theme={theme}
            showSeconds={settings.showSeconds}
            use24Hour={settings.use24Hour}
            customText={settings.customText}
          />

          <PomodoroTimer
            theme={theme}
            phase={timer.phase}
            timeLeft={timer.timeLeft}
            progress={timer.progress}
            isRunning={timer.isRunning}
            sessionsCompleted={timer.sessionsCompleted}
            soundEnabled={settings.soundEnabled}
            volume={settings.volume}
            onStart={timer.start}
            onPause={timer.pause}
            onReset={timer.reset}
            onSkip={timer.skip}
          />
        </div>

        <div className="fixed bottom-6 right-6 flex flex-col gap-2 z-50">
          {installPrompt && (
            <motion.button
              className="flex items-center justify-center rounded-full"
              style={{
                width: 48,
                height: 48,
                background: theme.buttonActiveBg,
                color: theme.accentText,
                boxShadow: theme.id === "neon"
                  ? `0 0 20px ${theme.accent}60, 0 4px 15px rgba(0,0,0,0.3)`
                  : "0 4px 15px rgba(0,0,0,0.3)",
                border: theme.id === "glass" ? "1px solid rgba(255,255,255,0.2)" : "none",
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleInstall}
              title="Install App"
              data-testid="button-install"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
            >
              <Download size={20} />
            </motion.button>
          )}
          <motion.button
            className="flex items-center justify-center rounded-full"
            style={{
              width: 48,
              height: 48,
              background: theme.buttonBg,
              color: theme.buttonText,
              boxShadow: theme.id === "neon"
                ? `0 0 15px ${theme.accent}40, 0 4px 15px rgba(0,0,0,0.3)`
                : "0 4px 15px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)",
              border: theme.id === "glass" ? "1px solid rgba(255,255,255,0.2)" : "none",
              backdropFilter: theme.id === "glass" ? "blur(10px)" : undefined,
            }}
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setShowPanel(!showPanel);
              if (settings.soundEnabled) playClickSound(settings.volume);
            }}
            data-testid="button-settings"
          >
            {showPanel ? <X size={20} /> : <Settings size={20} />}
          </motion.button>
        </div>

        <AnimatePresence>
          {showPanel && (
            <motion.div
              className="fixed top-0 right-0 h-full z-40 flex"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div
                className="w-80 h-full overflow-y-auto p-5 space-y-4"
                style={{
                  background: theme.id === "glass"
                    ? "rgba(0,0,0,0.4)"
                    : theme.surface,
                  borderLeft: `1px solid ${theme.surfaceBorder}`,
                  backdropFilter: "blur(30px)",
                  WebkitBackdropFilter: "blur(30px)",
                  scrollbarWidth: "thin",
                  scrollbarColor: `${theme.accent}40 transparent`,
                }}
                data-testid="panel-settings"
              >
                <SettingsPanel
                  settings={settings}
                  theme={theme}
                  onUpdate={updateSettings}
                />

                <div
                  className="border-t pt-4"
                  style={{ borderColor: theme.surfaceBorder }}
                >
                  <ReminderPanel
                    theme={theme}
                    reminders={reminders}
                    soundEnabled={settings.soundEnabled}
                    volume={settings.volume}
                    onAdd={addReminder}
                    onRemove={removeReminder}
                    onToggle={toggleReminder}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
