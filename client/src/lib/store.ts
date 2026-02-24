import { type UserSettings, type Reminder, defaultSettings } from "@shared/schema";

const SETTINGS_KEY = "pomodoro-clock-settings";
const REMINDERS_KEY = "pomodoro-clock-reminders";

export function loadSettings(): UserSettings {
  try {
    const stored = localStorage.getItem(SETTINGS_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return { ...defaultSettings, ...parsed };
    }
  } catch {}
  return { ...defaultSettings };
}

export function saveSettings(settings: UserSettings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function loadReminders(): Reminder[] {
  try {
    const stored = localStorage.getItem(REMINDERS_KEY);
    if (stored) return JSON.parse(stored);
  } catch {}
  return [];
}

export function saveReminders(reminders: Reminder[]) {
  localStorage.setItem(REMINDERS_KEY, JSON.stringify(reminders));
}
