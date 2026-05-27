# 🛵 Vidial Drop - Premium Hostel Food Delivery Reimagined

[![Live on Vercel](https://img.shields.io/badge/Live-Vercel-FF6B00?style=for-the-badge&logo=vercel&logoColor=white)](https://vidial-drop.vercel.app)
[![Tech Stack](https://img.shields.io/badge/Built--With-Next.js%2015%20%7C%20Tailwind%20v4%20%7C%20Framer%20Motion-FF2E00?style=for-the-badge)](https://github.com/Sidhalingeshwaran/vidial-drop)

Currently, hostel girls place food orders by calling hotels directly—leading to confusing, unorganized, and delayed deliveries because riders aren't allowed inside boundaries. **Vidial Drop** solves this real-world bottleneck. 

Our platform restricts delivery drop-offs exclusively to **designated numbered gate counters (Counter 1 to 5)** and incorporates a **10-Minute Smart Pooling Batch Delivery System** to group nearby orders, reducing rider congestion and keeping delivery rates completely free!

---

## 🌐 Live Production Deployment
The platform is fully live, compiled with zero errors, and hosted at:
👉 **[https://vidial-drop.vercel.app](https://vidial-drop.vercel.app)**

---

## 🛠️ Tech Stack & Architecture

- **Frontend Core**: Next.js App Router (React 19) styled with a dark glassmorphic food tech aesthetic.
- **Styling**: Tailwind CSS v4 utilizing HSL color tokens (Primary Orange `#FF6B00`, Deep Black `#050505`).
- **Animations**: Buttery smooth card hops, overlay transitions, and motorcycle GPS mapping powered by `framer-motion` and `canvas-confetti`.
- **State Engine (`src/context/AppStateContext.tsx`)**: Synchronizes shopping carts, orders, and running 10-minute pooling dispatch timers.
- **Git Continuous Integration**: Fully integrated into Vercel. Pushing to `main` redeploys the site automatically!

---

## 🧑‍💻 Unified Developer Sandbox Roles

To allow immediate, credential-free testing in a single browser window, we have injected a floating **Dev Role Switcher Panel** at the bottom-right of the viewport:

1. **Customer Dashboard**: Browses foods, filters categories, specifies hostel Gate Counter (Counter 1-5), processes mock Razorpay secure checkouts, and tracks riders on active vector maps.
2. **Hotel Partner Dashboard**: Receives active bell alerts for tickets, manages chef cooking checklists, updates menu items, and tracks gross sales.
3. **Delivery Partner Dashboard**: Automatically combines cooking/prepared tickets into unified batch runs, displays optimised routes, and logs gate drops.
4. **Admin Dashboard**: Adjusts platform commission cuts (8% to 10%) per kitchen dynamically via sliders, monitors global orders, and downloads scan-to-order flyers.

---

## 🚀 How to Run Locally

### 1. Installation
Clone the repository and install the dependencies:
```bash
git clone https://github.com/Sidhalingeshwaran/vidial-drop.git
cd vidial-drop
npm install
```

### 2. Run Development Server
Spins up the hot-reloading dev client:
```bash
npm run dev
# Open http://localhost:3000 in your browser
```

### 3. Production Build
Compiles a standard, warning-free Next.js static bundle:
```bash
npm run build
```
