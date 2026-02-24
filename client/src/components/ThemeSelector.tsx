import { motion } from "framer-motion";
import { Check } from "lucide-react";
import type { ThemeId } from "@shared/schema";
import { themeList, type ThemeConfig } from "@/lib/themes";

interface Props {
  currentTheme: ThemeId;
  activeTheme: ThemeConfig;
  onSelect: (id: ThemeId) => void;
}

export default function ThemeSelector({ currentTheme, activeTheme, onSelect }: Props) {
  return (
    <div className="space-y-3" data-testid="theme-selector">
      <h3
        className="text-sm font-semibold tracking-widest uppercase"
        style={{ color: activeTheme.surfaceText, fontFamily: activeTheme.labelFont }}
      >
        Themes
      </h3>
      <div className="grid grid-cols-2 gap-2">
        {themeList.map((t) => {
          const isActive = currentTheme === t.id;
          return (
            <motion.button
              key={t.id}
              className="relative flex flex-col items-start gap-1 p-3 rounded-xl text-left"
              style={{
                background: isActive ? `${activeTheme.accent}25` : activeTheme.surface,
                border: isActive ? `2px solid ${activeTheme.accent}` : `1px solid ${activeTheme.surfaceBorder}`,
                backdropFilter: activeTheme.id === "glass" ? "blur(10px)" : undefined,
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelect(t.id)}
              data-testid={`button-theme-${t.id}`}
            >
              <div className="flex items-center gap-2 w-full">
                <div
                  className="w-5 h-5 rounded-full flex-shrink-0"
                  style={{
                    background: t.clockFace,
                    boxShadow: `0 0 8px ${t.clockGlow}`,
                    border: `2px solid ${t.clockText}`,
                  }}
                />
                <span
                  className="text-xs font-medium truncate"
                  style={{ color: activeTheme.surfaceText }}
                >
                  {t.name}
                </span>
                {isActive && (
                  <motion.div
                    className="ml-auto flex-shrink-0"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <Check size={14} style={{ color: activeTheme.accent }} />
                  </motion.div>
                )}
              </div>
              <span
                className="text-[10px] opacity-60"
                style={{ color: activeTheme.surfaceText }}
              >
                {t.description}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
