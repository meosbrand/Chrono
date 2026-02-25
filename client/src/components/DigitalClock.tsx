import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { ThemeConfig } from "@/lib/themes";
import { getDailyQuote } from "@/lib/quotes";

interface Props {
  theme: ThemeConfig;
  showSeconds: boolean;
  use24Hour: boolean;
  customText: string;
}

export default function DigitalClock({ theme, showSeconds, use24Hour, customText }: Props) {
  const [time, setTime] = useState(new Date());
  const quote = useMemo(() => getDailyQuote(), []);

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const hours = use24Hour ? time.getHours() : time.getHours() % 12 || 12;
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();
  const period = time.getHours() >= 12 ? "PM" : "AM";

  const dateStr = time.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const formatDigit = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="flex flex-col items-center gap-4" data-testid="digital-clock">
      <motion.div
        className="relative flex items-center justify-center rounded-2xl px-8 py-6 md:px-12 md:py-8"
        style={{
          background: theme.clockFace,
          boxShadow: theme.clockShadow,
          fontFamily: theme.clockFont,
          backdropFilter: theme.id === "glass" ? "blur(20px)" : undefined,
          border: theme.id === "glass" ? "1px solid rgba(255,255,255,0.2)" : theme.id === "neon" ? `1px solid ${theme.clockGlow}` : "none",
        }}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        {theme.id === "retro" && (
          <div
            className="absolute inset-0 rounded-2xl pointer-events-none"
            style={{
              background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.15) 0px, rgba(0,0,0,0.15) 1px, transparent 1px, transparent 3px)",
            }}
          />
        )}

        <div className="flex items-baseline gap-1" data-testid="clock-display">
          <DigitGroup digits={formatDigit(hours)} color={theme.clockText} glow={theme.clockGlow} themeId={theme.id} />
          <Separator color={theme.clockText} glow={theme.clockGlow} themeId={theme.id} />
          <DigitGroup digits={formatDigit(minutes)} color={theme.clockText} glow={theme.clockGlow} themeId={theme.id} />
          {showSeconds && (
            <>
              <Separator color={theme.clockText} glow={theme.clockGlow} themeId={theme.id} />
              <DigitGroup digits={formatDigit(seconds)} color={theme.clockText} glow={theme.clockGlow} themeId={theme.id} />
            </>
          )}
          {!use24Hour && (
            <motion.span
              className="ml-2 text-lg md:text-xl font-medium opacity-70"
              style={{ color: theme.clockText }}
              data-testid="text-period"
            >
              {period}
            </motion.span>
          )}
        </div>

        {theme.id === "neon" && (
          <div
            className="absolute inset-0 rounded-2xl pointer-events-none"
            style={{
              boxShadow: `inset 0 0 30px ${theme.clockGlow}`,
            }}
          />
        )}
      </motion.div>

      <motion.p
        className="text-sm md:text-base tracking-wide opacity-75"
        style={{
          color: theme.surfaceText,
          fontFamily: theme.labelFont,
        }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 0.75, y: 0 }}
        transition={{ delay: 0.3 }}
        data-testid="text-date"
      >
        {dateStr}
      </motion.p>

      <AnimatePresence>
        {customText && (
          <motion.p
            className="text-sm md:text-base italic tracking-wide"
            style={{
              color: theme.surfaceText,
              fontFamily: theme.labelFont,
              opacity: 0.6,
            }}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 0.6, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            data-testid="text-custom"
          >
            {customText}
          </motion.p>
        )}
      </AnimatePresence>

      <motion.div
        className="flex flex-col items-center gap-1 max-w-md text-center mt-2"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        data-testid="daily-quote"
      >
        <p
          className="text-xs md:text-sm italic leading-relaxed"
          style={{
            color: theme.surfaceText,
            fontFamily: theme.labelFont,
            opacity: 0.5,
          }}
        >
          "{quote.text}"
        </p>
        <p
          className="text-[10px] md:text-xs tracking-wider uppercase"
          style={{
            color: theme.surfaceText,
            fontFamily: theme.labelFont,
            opacity: 0.35,
          }}
        >
          -- {quote.author}
        </p>
      </motion.div>
    </div>
  );
}

function DigitGroup({ digits, color, glow, themeId }: { digits: string; color: string; glow: string; themeId: string }) {
  return (
    <div className="flex">
      {digits.split("").map((digit, i) => (
        <AnimatePresence mode="popLayout" key={i}>
          <motion.span
            key={digit + i}
            className="inline-block text-5xl md:text-7xl lg:text-8xl font-bold tabular-nums"
            style={{
              color,
              textShadow: themeId === "neon" || themeId === "retro" ? `0 0 20px ${glow}, 0 0 40px ${glow}` : "none",
              minWidth: "0.6em",
              textAlign: "center",
            }}
            initial={{ y: -20, opacity: 0, rotateX: -90 }}
            animate={{ y: 0, opacity: 1, rotateX: 0 }}
            exit={{ y: 20, opacity: 0, rotateX: 90 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            {digit}
          </motion.span>
        </AnimatePresence>
      ))}
    </div>
  );
}

function Separator({ color, glow, themeId }: { color: string; glow: string; themeId: string }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => setVisible((v) => !v), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.span
      className="text-5xl md:text-7xl lg:text-8xl font-bold mx-1"
      style={{
        color,
        textShadow: themeId === "neon" || themeId === "retro" ? `0 0 20px ${glow}` : "none",
      }}
      animate={{ opacity: visible ? 1 : 0.3 }}
      transition={{ duration: 0.3 }}
    >
      :
    </motion.span>
  );
}
