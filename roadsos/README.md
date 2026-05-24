# 🚨 RoadSoS AI — Emergency Response System

A hackathon-ready UI prototype for an AI-powered road emergency response system. Built with **React + Vite + Tailwind CSS**.

---

## ⚡ Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open browser at http://localhost:5173
```

---

## 🗺️ App Flow

```
Login
├── Victim  → SOS Page → AI Result → Tracking
├── Ambulance → Dashboard → Accept Case → Active Case
└── Hospital  → Dashboard (view incoming cases)
```

---

## 🔐 Demo Login

Use the **Quick Access buttons** on the login page, or:

| Role       | Email                      | Password  |
|------------|----------------------------|-----------|
| Victim     | demo@victim.roadsos.ai     | demo1234  |
| Ambulance  | demo@ambulance.roadsos.ai  | demo1234  |
| Hospital   | demo@hospital.roadsos.ai   | demo1234  |

---

## 🗂️ Project Structure

```
src/
├── components/
│   ├── Navbar.jsx       — Fixed top bar with role indicator
│   ├── Card.jsx         — Reusable card with Header/Body/Footer
│   ├── Button.jsx       — primary | secondary | success | warning | ghost
│   └── StatusBadge.jsx  — emergency | critical | incoming | active | completed
│
├── pages/
│   ├── Login.jsx
│   ├── Victim/
│   │   ├── SOS.jsx       — Big SOS button + image upload
│   │   ├── Result.jsx    — AI injury analysis + first aid steps
│   │   └── Tracking.jsx  — Live ambulance tracking + ETA countdown
│   ├── Ambulance/
│   │   ├── Dashboard.jsx — Emergency queue with priority sorting
│   │   └── ActiveCase.jsx — Active case with navigation map
│   └── Hospital/
│       └── Dashboard.jsx — Incoming cases + resource status panel
│
├── data/
│   └── mockData.js      — All dummy data (victim, AI result, ambulance, hospital)
│
├── App.jsx              — React Router routes
├── main.jsx             — Entry point
└── index.css            — Tailwind + custom classes
```

---

## 🎨 Design System

### Colors
| Token          | Hex       | Usage               |
|----------------|-----------|---------------------|
| `sos-red`      | `#e63946` | Emergency / Primary |
| `sos-green`    | `#2dc653` | Success / Online    |
| `sos-yellow`   | `#ffd60a` | Warning / En Route  |
| `sos-accent`   | `#38bdf8` | Info / Hospital     |
| `sos-bg`       | `#0a0e17` | Background          |
| `sos-card`     | `#161d2e` | Card surface        |

### Fonts
- **Display**: Bebas Neue (headings)
- **Body**: DM Sans (text)
- **Mono**: JetBrains Mono (data/labels)

### Button Variants
```jsx
<Button variant="primary">Red — Emergency action</Button>
<Button variant="secondary">Gray — Secondary action</Button>
<Button variant="success">Green — Confirm/accept</Button>
<Button variant="warning">Yellow — Alert action</Button>
<Button variant="ghost">Minimal — Subtle action</Button>
<Button variant="accent">Blue — Info action</Button>
```

### StatusBadge Statuses
```jsx
<StatusBadge status="emergency" />
<StatusBadge status="critical" />
<StatusBadge status="high" />
<StatusBadge status="incoming" />
<StatusBadge status="active" />
<StatusBadge status="en route" />
<StatusBadge status="completed" />
```

---

## 📦 Tech Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3**
- **React Router DOM 6**
- Google Fonts: Bebas Neue, DM Sans, JetBrains Mono

---

## 🔮 Extending for Production

To add real backend/AI:

1. **SOS Page** → Replace dummy location with `navigator.geolocation`
2. **Result Page** → Connect to AI vision API (injury classification model)
3. **Tracking Page** → Use WebSockets or polling for real-time ambulance GPS
4. **Ambulance Dashboard** → Connect to a dispatch queue (Firebase / Socket.io)
5. **Hospital Dashboard** → Subscribe to real-time case stream

---

## 🏆 Hackathon Checklist

- [x] Role-based login with routing
- [x] Victim SOS flow (SOS → AI Result → Tracking)
- [x] Ambulance dispatch flow (Queue → Accept → Navigate)
- [x] Hospital command center (Incoming + Resources)
- [x] Fully dark emergency UI theme
- [x] Reusable component library
- [x] Mock data for all flows
- [x] Responsive design
- [x] Animated interactions

---

Built for **RoadSoS AI** · Hackathon Demo · Chennai Emergency Network
