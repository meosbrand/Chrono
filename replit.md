# Focus Clock - Pomodoro Timer PWA

## Overview
A Progressive Web App featuring a beautiful digital clock with Pomodoro timer functionality, 6 skeuomorphic themes, recurring reminders, and interactive micro-animations.

## Architecture
- **Frontend-only app** - All state persisted in localStorage
- **No database** - No server-side persistence needed
- **Backend** - Minimal Express server serving the Vite-built frontend

## Tech Stack
- React + TypeScript (Vite)
- Tailwind CSS for base styling
- Framer Motion for animations and micro-interactions
- Web Audio API for procedural sound effects
- Web Notifications API for reminders
- PWA manifest for installability

## File Structure
- `shared/schema.ts` - TypeScript types and Zod schemas for settings, reminders, themes
- `client/src/lib/themes.ts` - 7 theme definitions (Wooden, Chrome, Retro, Glass, Vintage, Neon, Pitch Black)
- `client/src/lib/quotes.ts` - 31 productivity quotes with daily rotation
- `client/src/lib/sounds.ts` - Web Audio API sound generators
- `client/src/lib/store.ts` - localStorage helpers
- `client/src/hooks/use-timer.ts` - Pomodoro timer logic
- `client/src/hooks/use-reminders.ts` - Reminder management with notifications
- `client/src/components/InteractiveBackground.tsx` - Click particles and floating orbs
- `client/src/components/DigitalClock.tsx` - Main clock display with animated digits
- `client/src/components/PomodoroTimer.tsx` - Timer circle with controls
- `client/src/components/ReminderPanel.tsx` - Reminder CRUD
- `client/src/components/SettingsPanel.tsx` - Settings + theme selector
- `client/src/components/ThemeSelector.tsx` - Theme grid picker
- `client/src/pages/home.tsx` - Main page composing all components

## Themes
1. Wooden Clock - warm browns, wood grain
2. Metallic Chrome - silver/steel, reflective
3. Retro Digital - green LCD on black
4. Glass Morphism - frosted translucent
5. Vintage Analog - sepia tones, serif fonts
6. Neon Cyberpunk - glowing neon colors
7. Pitch Black - pure OLED black with white accents

## Features
- Real-time digital clock with animated digit transitions
- Pomodoro timer (work/break/long break cycles)
- Recurring reminders (once/daily/weekly/monthly)
- Browser notifications for reminders
- Sound effects (start, stop, complete, reminder, click)
- Customizable text overlay
- 24-hour/12-hour toggle
- Show/hide seconds
- Interactive background with click particle effects
- Floating ambient orbs
- PWA installable
- Daily productivity quote that changes every day
- All settings saved to localStorage
