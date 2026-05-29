# ⊙ Chronos — Stopwatch & Timer

A precision-crafted Stopwatch & Timer app built with React. Styled with a warm paper/brass aesthetic — like a high-end analog instrument meets clean digital utility.

## Features

### Stopwatch
- **Start / Pause / Resume / Reset** controls
- **Lap recording** with split times, total times
- **Fastest / Slowest lap** highlighted automatically
- **Live progress bar** showing elapsed time up to 1 hour
- Smooth `requestAnimationFrame` loop for fluid updates

### Timer
- **6 quick-set presets** (1m, 3m, 5m, 10m, 15m, 25m)
- **Custom HH:MM:SS input** for any duration
- **Animated SVG progress ring** with tick marks
- **Danger mode** — display turns red at ≤ 10 seconds
- **Audio alert** — triple beep via Web Audio API on completion
- Start / Pause / Resume / Reset controls

### Extras
- Animated tab switcher between modes
- Rotating brand glyph in header
- Fully keyboard accessible (focus styles throughout)
- Responsive — full-screen card on mobile
- No dependencies beyond React

## Getting Started

```bash
git clone https://github.com/your-username/stopwatch-timer.git
cd stopwatch-timer
npm install
npm start
```

Opens at [http://localhost:3000](http://localhost:3000).

### Build for Production

```bash
npm run build
```

## Project Structure

```
stopwatch-timer/
├── public/
│   └── index.html
├── src/
│   ├── hooks/
│   │   ├── useStopwatch.js   # RAF-based stopwatch state
│   │   └── useTimer.js       # RAF-based countdown state
│   ├── utils/
│   │   └── time.js           # Time formatting helpers
│   ├── components/
│   │   ├── StopwatchPanel.jsx/.css   # Stopwatch UI
│   │   ├── TimerPanel.jsx/.css       # Timer UI
│   │   ├── TimeDisplay.jsx/.css      # Big digit display
│   │   ├── ProgressRing.jsx/.css     # SVG countdown ring
│   │   ├── TimerInput.jsx/.css       # Preset + custom input
│   │   ├── Controls.jsx/.css         # Button components
│   │   ├── LapList.jsx/.css          # Lap table
│   │   └── Panel.css                 # Shared panel styles
│   ├── styles/
│   │   └── global.css        # CSS variables, reset, grain texture
│   ├── App.jsx               # Root with tab switcher
│   ├── App.css               # Card layout, tabs, header
│   └── index.js
├── package.json
└── README.md
```

## Tech Stack

- **React 18** — functional components, custom hooks
- **requestAnimationFrame** — smooth 60fps time updates (no `setInterval` drift)
- **Web Audio API** — timer completion beep (no audio files needed)
- **Plain CSS** with CSS custom properties — zero UI library dependencies
- **Google Fonts** — Playfair Display + DM Mono + Karla

## Design

Aesthetic: **Precision instrument** — warm ivory/cream paper tones, brass/amber accents, DM Mono for the clock face. Feels like a Leica or a cockpit altimeter — utilitarian beauty.




