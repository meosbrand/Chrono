import { z } from "zod";

export const ThemeId = z.enum([
  "wooden",
  "chrome",
  "retro",
  "glass",
  "vintage",
  "neon",
  "pitchblack",
]);
export type ThemeId = z.infer<typeof ThemeId>;

export const RecurrenceInterval = z.enum(["once", "daily", "weekly", "monthly"]);
export type RecurrenceInterval = z.infer<typeof RecurrenceInterval>;

export const reminderSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  time: z.string(),
  recurrence: RecurrenceInterval,
  enabled: z.boolean(),
  sound: z.boolean(),
});
export type Reminder = z.infer<typeof reminderSchema>;

export const insertReminderSchema = reminderSchema.omit({ id: true });
export type InsertReminder = z.infer<typeof insertReminderSchema>;

export const timerPreset = z.object({
  workMinutes: z.number().min(1).max(120),
  breakMinutes: z.number().min(1).max(60),
  longBreakMinutes: z.number().min(1).max(120),
  sessionsBeforeLongBreak: z.number().min(1).max(10),
});
export type TimerPreset = z.infer<typeof timerPreset>;

export const userSettings = z.object({
  theme: ThemeId,
  customText: z.string(),
  showSeconds: z.boolean(),
  use24Hour: z.boolean(),
  timerPreset: timerPreset,
  soundEnabled: z.boolean(),
  volume: z.number().min(0).max(1),
});
export type UserSettings = z.infer<typeof userSettings>;

export const defaultSettings: UserSettings = {
  theme: "neon",
  customText: "",
  showSeconds: true,
  use24Hour: false,
  timerPreset: {
    workMinutes: 25,
    breakMinutes: 5,
    longBreakMinutes: 15,
    sessionsBeforeLongBreak: 4,
  },
  soundEnabled: true,
  volume: 0.7,
};
