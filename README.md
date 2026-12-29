# Ahmed Hasan — Personal Portfolio (MERN Stack)

![React](https://img.shields.io/badge/React_18-20232A?style=flat&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=flat&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=flat&logo=mongodb&logoColor=white)

A modern, animated personal portfolio built by **Ahmed Hasan**—a BS Software Engineering student specializing in full-stack development alongside video editing, photo editing, and 3D animation. Powered by a **MERN** backend that validates, rate-limits, stores, and optionally emails contact form submissions.

> **Live Demo:** `[Add your deployed link here]`  
> **Preview:** `![Portfolio Preview](path/to/screenshot.png)`

---

## Key Features

- **Animated Hero:** Rotating 3D cube, orbiting tech labels, typewriter role headline, and an interactive particle background.
- **About Section:** Highlight overview with animated stat counters.
- **Dual-Track Skills:** Split between **Engineering** (animated progress bars) and **Creative** (video editing, photo editing, 3D animation).
- **Filterable Projects:** Toggle between **Code** and **Creative** work, presented on 3D tilt-on-hover cards.
- **Interactive UX:** Scroll progress bar, scroll-reveal animations, and a dynamic cursor spotlight.
- **Accessibility & Responsiveness:** Mobile-first layout with `prefers-reduced-motion` support.
- **Full-Stack Contact Form:** Saves messages to MongoDB with optional SMTP email notifications, spam protection, and rate limiting.
- **Social Links:** Direct links to GitHub, LinkedIn, and Instagram.

## Tech Stack

| Layer    | Tools                                                |
| -------- | ---------------------------------------------------- |
| Frontend | React 18, Vite, Plain CSS (no UI library)            |
| Backend  | Node.js, Express.js, `express-rate-limit`, Nodemailer |
| Database | MongoDB with Mongoose                                |

## Project Structure

```text
portfolio/
├── client/                  # React app (Vite)
│   └── src/
│       ├── components/      # Reusable UI components
│       ├── data.js          # Centralized personal content & project data
│       └── styles.css       # Custom styling & animations
└── server/                  # Express API
    ├── models/
    │   └── Message.js       # Mongoose schema for contact messages
    └── index.js             # Server entry point, middleware & routes
