import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import rateLimit from 'express-rate-limit';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';
import Message from './models/Message.js';

// Optional email notification (only active when SMTP_* vars are set)
const mailer =
  process.env.SMTP_USER && process.env.SMTP_PASS
    ? nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: Number(process.env.SMTP_PORT) || 465,
        secure: (Number(process.env.SMTP_PORT) || 465) === 465,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      })
    : null;

const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);


const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/portfolio';

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '10kb' }));

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many messages. Please try again in a few minutes.' },
});

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, db: mongoose.connection.readyState === 1 });
});

app.post('/api/contact', contactLimiter, async (req, res) => {
  const { name, email, subject = '', message, website } = req.body ?? {};

  // Honeypot: real users never fill this hidden field
  if (website) return res.json({ ok: true });

  if (typeof name !== 'string' || name.trim().length < 2)
    return res.status(400).json({ error: 'Please enter your name.' });
  if (typeof email !== 'string' || !EMAIL_RE.test(email.trim()))
    return res.status(400).json({ error: 'Please enter a valid email.' });
  if (typeof message !== 'string' || message.trim().length < 10)
    return res.status(400).json({ error: 'Message should be at least 10 characters.' });

  if (mongoose.connection.readyState !== 1)
    return res.status(503).json({ error: 'Service temporarily unavailable. Please try again later.' });

  try {
    await Message.create({
      name: name.trim().slice(0, 80),
      email: email.trim().slice(0, 120),
      subject: String(subject).trim().slice(0, 120),
      message: message.trim().slice(0, 2000),
      ip: req.ip,
    });
    if (mailer) {
      mailer
        .sendMail({
          from: process.env.SMTP_USER,
          to: process.env.NOTIFY_TO || process.env.SMTP_USER,
          replyTo: email.trim(),
          subject: `Portfolio: ${String(subject).trim().slice(0, 120) || 'New message'} (from ${name.trim().slice(0, 80)})`,
          html: `<p><b>${esc(name)}</b> &lt;${esc(email)}&gt;</p><p style="white-space:pre-wrap">${esc(message)}</p>`,
        })
        .catch((e) => console.warn('Email notification failed:', e.message));
    }
    res.status(201).json({ ok: true });
  } catch (err) {
    console.error('Failed to save message:', err.message);
    res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
});

// Serve the built client in production
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(__dirname, '../client/dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')));
}

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.warn('MongoDB not connected:', err.message));

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
