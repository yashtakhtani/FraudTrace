# FraudTrace — Real-Time Fraud Detection Dashboard
TODO: Document your project here
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
A cyberpunk-themed, interactive fraud investigation dashboard built with React. Visualize suspicious fund flows, track shell accounts, and generate FIU compliance reports — all in real-time.
---
## ✨ Features
- **Interactive Fund Flow Graph** — HTML5 Canvas-powered network visualization with animated particle flows, node hover tooltips, and click-to-select
- **3 Investigation Views** — Switch between Fraud Ring, Layering, and Dormant Account patterns
- **Live Risk Scoring** — Network-wide risk meter (0–100) with per-account risk classification (Critical / High / Medium / Low)
- **Alert Management** — Filterable alert feed with severity tabs (All / Critical / High)
- **FIU Report Generator** — Modal-based evidence report with transaction chains, detected patterns, and PDF download simulation
- **Real-Time Monitoring** — Animated transaction counters and live status indicators
## 📸 Preview
The dashboard features a dark, data-dense UI with three panels:
| Left Panel | Center Canvas | Right Panel |
|---|---|---|
| Risk meter & flagged accounts | Animated fund flow graph | Alert feed & FIU reporting |
## 🛠 Tech Stack
| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Build Tool | Vite 5 |
| Styling | Tailwind CSS 3 |
| Routing | React Router DOM 6 |
| State | React hooks (`useState`, `useCallback`, `useRef`) |
| Visualization | HTML5 Canvas (custom renderer) |
| Fonts | Share Tech Mono, Rajdhani, Exo 2 |
## 🚀 Getting Started
### Prerequisites
- Node.js 18+ or Bun
### Installation
```bash
# Clone the repository
git clone https://github.com/<your-username>/fraudtrace.git
cd fraudtrace
# Install dependencies
npm install
# Start the dev server
npm run dev
```
The app will be available at `http://localhost:8080`.
### Build for Production
```bash
npm run build
npm run preview
```
## 📁 Project Structure
```
src/
├── components/
│   ├── TopBar.tsx          # Header with live KPIs
│   ├── LeftPanel.tsx       # Risk meter + account list
│   ├── GraphCanvas.tsx     # Canvas-based network graph
│   ├── RightPanel.tsx      # Alert feed + filters
│   ├── FIUModal.tsx        # FIU evidence report modal
│   └── ui/                 # Reusable UI primitives
├── data/
│   └── fraudData.ts        # Mock data, types & graph definitions
├── pages/
│   └── Index.tsx           # Main layout orchestrator
├── index.css               # Theme tokens & global styles
└── App.tsx                 # Router setup
```
## 🎨 Design System
The UI uses a custom dark theme with HSL-based CSS variables:
| Token | Value | Usage |
|---|---|---|
| `--ft-cyan` | `#00E5FF` | Primary accent, borders, labels |
| `--ft-red` | `#FF2D55` | Critical alerts, shell accounts |
| `--ft-amber` | `#FFB800` | High-risk indicators |
| `--ft-purple` | `#BF5FFF` | Medium-risk indicators |
| `--ft-green` | `#00FF9D` | Low-risk / normal status |
## 📄 License
MIT
---
