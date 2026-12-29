# My Portfolio

A modern, animated personal portfolio built by **Ahmed Hasan**, a BS Software Engineering student who also does video editing, photo editing and 3D animation. It's a full-stack **MERN** app: a React front end, an Express API, and MongoDB for storing contact messages.

## Features

- **Animated hero** with a rotating 3D cube, orbiting tech labels, a typewriter role line and an interactive particle background
- **About section** with animated stat counters
- **Skills** split into Engineering (progress bars) and Creative (video editing, photo editing, 3D animation)
- **Projects** with a Code / Creative filter and 3D tilt-on-hover cards
- **Contact form** saved to MongoDB, with optional email notification to the site owner
- **Social links** for GitHub, LinkedIn and Instagram
- Scroll progress bar, scroll-reveal animations, cursor spotlight
- Fully responsive, with reduced-motion support

## Tech stack

| Layer    | Tools                                              |
| -------- | -------------------------------------------------- |
| Frontend | React 18, Vite, plain CSS (no UI library)          |
| Backend  | Node.js, Express, express-rate-limit, Nodemailer   |
| Database | MongoDB with Mongoose                              |

## Project structure

```
portfolio/
├── client/           # React app (Vite)
│   └── src/
│       ├── data.js   # <- all personal content lives here
│       ├── components/
│       └── styles.css
└── server/           # Express API
    ├── index.js
    └── models/Message.js
```

## Getting started

**Prerequisites:** Node.js 18+ and a MongoDB database (local, or a free MongoDB Atlas cluster).

```bash
# 1. Install everything
npm run install:all

# 2. Configure the server
cp server/.env.example server/.env     # then set MONGO_URI

# 3. Run client and server together
npm run dev
```

- Site: http://localhost:5173
- API: http://localhost:5000

## Customising

Edit `client/src/data.js` to change your name, bio, skills, projects, email and social links. No other file needs touching for content changes.

## Contact form

- Input is validated on the server
- Rate limited to 5 messages per 15 minutes per IP
- A hidden honeypot field catches basic spam bots
- Messages are stored in the `messages` collection
- To get an email for each message, fill in the `SMTP_*` and `NOTIFY_TO` values in `server/.env` (for Gmail, use an App Password)

## Production

```bash
npm run build   # builds the client
npm start       # Express serves the built site and the API on one port
```

## License

Personal project, all rights reserved. Feel free to take inspiration, but please don't copy it as your own portfolio.
