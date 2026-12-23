# FocalTime
# URL - https://focal-time.vercel.app/

A clean, distraction-free Pomodoro timer built with **React**, **TypeScript**, and **Vite**. Designed for accurate timekeeping—even in background tabs—with zero backend dependencies.

## Features

- **Drift-Free Timer:** Uses absolute target timestamps (`Date.now()`) and `visibilitychange` syncing instead of naive interval counting, preventing timer drift when browsers throttle inactive tabs.
- **Customizable Focus Cycles:** Switch seamlessly between **Focus**, **Short Break**, and **Long Break** sessions with configurable durations and intervals.
- **Live Tab Countdown:** Displays the remaining time and active mode directly in the browser tab title.
- **Audio & Desktop Notifications:** Plays a subtle chime and triggers browser notifications when a session wraps up.
- **Local Persistence:** Automatically saves user preferences and session tasks to `localStorage`.
- **Session Task List:** Keep track of what you're working on during each focus block.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Linting & Formatting:** ESLint + Prettier
- **Storage:** Browser `localStorage`

## Project Structure

```text
src/
├── assets/             # Audio files and static assets
├── components/
│   ├── timer/          # TimerDisplay, TimerControls, ModeSelector
│   ├── tasks/          # TaskList, TaskItem
│   └── settings/       # SettingsModal
├── hooks/
│   ├── usePomodoroTimer.ts
│   ├── useLocalStorage.ts
│   ├── useDocumentTitle.ts
│   └── useAudioNotification.ts
├── types/              # Shared TypeScript interfaces
├── utils/              # Time formatting helpers
└── constants/          # Default durations and storage keys



# Clone the repository
git clone 
cd focaltime

# Install dependencies
npm install

# Start the development server
npm run dev
