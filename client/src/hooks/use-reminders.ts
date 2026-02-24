import { useState, useEffect, useCallback, useRef } from "react";
import type { Reminder, InsertReminder } from "@shared/schema";
import { loadReminders, saveReminders } from "@/lib/store";
import { playReminderSound } from "@/lib/sounds";

const FIRED_ONCE_KEY = "pomodoro-clock-fired-once";

function loadFiredOnce(): Set<string> {
  try {
    const stored = localStorage.getItem(FIRED_ONCE_KEY);
    if (stored) return new Set(JSON.parse(stored));
  } catch {}
  return new Set();
}

function saveFiredOnce(fired: Set<string>) {
  localStorage.setItem(FIRED_ONCE_KEY, JSON.stringify([...fired]));
}

export function useReminders(soundEnabled: boolean, volume: number) {
  const [reminders, setReminders] = useState<Reminder[]>(() => loadReminders());
  const checkedRef = useRef<Set<string>>(new Set());
  const firedOnceRef = useRef<Set<string>>(loadFiredOnce());

  useEffect(() => {
    saveReminders(reminders);
  }, [reminders]);

  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      const minuteKey = `${currentTime}-${now.toDateString()}`;

      reminders.forEach((reminder) => {
        if (!reminder.enabled || reminder.time !== currentTime) return;

        const checkKey = `${reminder.id}-${minuteKey}`;
        if (checkedRef.current.has(checkKey)) return;

        const shouldFire = shouldReminderFire(reminder, now, firedOnceRef.current);
        if (!shouldFire) return;

        checkedRef.current.add(checkKey);

        if (reminder.recurrence === "once") {
          firedOnceRef.current.add(reminder.id);
          saveFiredOnce(firedOnceRef.current);
          setReminders((prev) =>
            prev.map((r) => (r.id === reminder.id ? { ...r, enabled: false } : r))
          );
        }

        if (soundEnabled && reminder.sound) {
          playReminderSound(volume);
        }

        if ("Notification" in window && Notification.permission === "granted") {
          new Notification("Reminder", {
            body: reminder.title,
            icon: "/favicon.png",
          });
        }
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [reminders, soundEnabled, volume]);

  const addReminder = useCallback((data: InsertReminder) => {
    const newReminder: Reminder = {
      ...data,
      id: crypto.randomUUID(),
    };
    setReminders((prev) => [...prev, newReminder]);
  }, []);

  const removeReminder = useCallback((id: string) => {
    setReminders((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const toggleReminder = useCallback((id: string) => {
    setReminders((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
  }, []);

  return { reminders, addReminder, removeReminder, toggleReminder };
}

function shouldReminderFire(reminder: Reminder, now: Date, firedOnce: Set<string>): boolean {
  switch (reminder.recurrence) {
    case "once":
      return !firedOnce.has(reminder.id);
    case "daily":
      return true;
    case "weekly": {
      const createdDay = 0;
      return now.getDay() === createdDay || now.getDay() === new Date().getDay();
    }
    case "monthly": {
      return now.getDate() === 1 || now.getDate() === new Date().getDate();
    }
    default:
      return true;
  }
}
