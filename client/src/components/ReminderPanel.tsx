import { useState, type FormEvent, type CSSProperties } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Bell, BellOff } from "lucide-react";
import type { Reminder, RecurrenceInterval } from "@shared/schema";
import type { ThemeConfig } from "@/lib/themes";
import { playClickSound } from "@/lib/sounds";

interface Props {
  theme: ThemeConfig;
  reminders: Reminder[];
  soundEnabled: boolean;
  volume: number;
  onAdd: (data: { title: string; time: string; recurrence: RecurrenceInterval; enabled: boolean; sound: boolean }) => void;
  onRemove: (id: string) => void;
  onToggle: (id: string) => void;
}

export default function ReminderPanel({ theme, reminders, soundEnabled, volume, onAdd, onRemove, onToggle }: Props) {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("09:00");
  const [recurrence, setRecurrence] = useState<RecurrenceInterval>("daily");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({ title: title.trim(), time, recurrence, enabled: true, sound: true });
    setTitle("");
    setTime("09:00");
    setRecurrence("daily");
    setShowForm(false);
    if (soundEnabled) playClickSound(volume);
  };

  const inputStyle: CSSProperties = {
    background: `${theme.surface}`,
    color: theme.surfaceText,
    border: `1px solid ${theme.surfaceBorder}`,
    fontFamily: theme.labelFont,
    backdropFilter: theme.id === "glass" ? "blur(10px)" : undefined,
  };

  return (
    <div className="space-y-3" data-testid="reminder-panel">
      <div className="flex items-center justify-between">
        <h3
          className="text-sm font-semibold tracking-widest uppercase"
          style={{ color: theme.surfaceText, fontFamily: theme.labelFont }}
        >
          Reminders
        </h3>
        <motion.button
          className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium"
          style={{
            background: theme.buttonBg,
            color: theme.buttonText,
            boxShadow: theme.id === "neon" ? `0 0 10px ${theme.accent}30` : "0 2px 6px rgba(0,0,0,0.2)",
            border: theme.id === "glass" ? "1px solid rgba(255,255,255,0.15)" : "none",
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setShowForm(!showForm);
            if (soundEnabled) playClickSound(volume);
          }}
          data-testid="button-add-reminder"
        >
          <Plus size={14} />
          Add
        </motion.button>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.form
            className="space-y-2.5 p-3 rounded-xl"
            style={{
              background: theme.surface,
              border: `1px solid ${theme.surfaceBorder}`,
              backdropFilter: theme.id === "glass" ? "blur(15px)" : undefined,
            }}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleSubmit}
          >
            <input
              type="text"
              placeholder="Reminder title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-lg text-sm outline-none"
              style={inputStyle}
              data-testid="input-reminder-title"
            />
            <div className="flex gap-2">
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="flex-1 px-3 py-2 rounded-lg text-sm outline-none"
                style={inputStyle}
                data-testid="input-reminder-time"
              />
              <select
                value={recurrence}
                onChange={(e) => setRecurrence(e.target.value as RecurrenceInterval)}
                className="flex-1 px-3 py-2 rounded-lg text-sm outline-none appearance-none"
                style={inputStyle}
                data-testid="select-reminder-recurrence"
              >
                <option value="once">Once</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>
            <motion.button
              type="submit"
              className="w-full py-2 rounded-lg text-sm font-medium"
              style={{
                background: theme.buttonActiveBg,
                color: theme.accentText,
                boxShadow: theme.id === "neon" ? `0 0 15px ${theme.accent}40` : "0 2px 6px rgba(0,0,0,0.2)",
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              data-testid="button-save-reminder"
            >
              Save Reminder
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="space-y-1.5 max-h-48 overflow-y-auto" style={{ scrollbarWidth: "thin", scrollbarColor: `${theme.accent}40 transparent` }}>
        <AnimatePresence>
          {reminders.length === 0 && (
            <motion.p
              className="text-xs text-center py-4 opacity-50"
              style={{ color: theme.surfaceText, fontFamily: theme.labelFont }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
            >
              No reminders set
            </motion.p>
          )}
          {reminders.map((reminder) => (
            <motion.div
              key={reminder.id}
              className="flex items-center gap-2 p-2.5 rounded-lg"
              style={{
                background: reminder.enabled ? `${theme.accent}10` : "transparent",
                border: `1px solid ${theme.surfaceBorder}`,
                opacity: reminder.enabled ? 1 : 0.5,
              }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: reminder.enabled ? 1 : 0.5, x: 0 }}
              exit={{ opacity: 0, x: 20, height: 0 }}
              layout
              data-testid={`reminder-item-${reminder.id}`}
            >
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  onToggle(reminder.id);
                  if (soundEnabled) playClickSound(volume);
                }}
                data-testid={`button-toggle-reminder-${reminder.id}`}
              >
                {reminder.enabled ? (
                  <Bell size={14} style={{ color: theme.accent }} />
                ) : (
                  <BellOff size={14} style={{ color: theme.surfaceText }} />
                )}
              </motion.button>
              <div className="flex-1 min-w-0">
                <p
                  className="text-xs font-medium truncate"
                  style={{ color: theme.surfaceText }}
                >
                  {reminder.title}
                </p>
                <p className="text-[10px] opacity-60" style={{ color: theme.surfaceText }}>
                  {reminder.time} · {reminder.recurrence}
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  onRemove(reminder.id);
                  if (soundEnabled) playClickSound(volume);
                }}
                data-testid={`button-delete-reminder-${reminder.id}`}
              >
                <Trash2 size={14} style={{ color: theme.surfaceText, opacity: 0.5 }} />
              </motion.button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
