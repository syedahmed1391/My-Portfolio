import { useState } from 'react';
import { profile, socials } from '../data.js';
import { useReveal } from '../hooks.js';
import { Icon } from './Icons.jsx';

const empty = { name: '', email: '', subject: '', message: '', website: '' };

export default function Contact() {
  const ref = useReveal();
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'loading', text: '' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Could not send message.');
      setStatus({ type: 'ok', text: "Message sent! I'll get back to you soon." });
      setForm(empty);
    } catch (err) {
      setStatus({ type: 'err', text: err.message });
    }
  };

  return (
    <section id="contact" className="section container">
      <div ref={ref} className="reveal contact">
        <div>
          <p className="eyebrow">04 / Contact</p>
          <h2>Let's build something <span className="grad">great</span></h2>
          <p className="muted lead">
            Have a project, internship or collaboration in mind? Send a message and I'll reply as soon as I can.
          </p>

          <ul className="contact__list">
            {profile.email && (
              <li><Icon.mail /> <a href={`mailto:${profile.email}`} className="mail-link">{profile.email}</a></li>
            )}
            <li><Icon.pin /> <span>{profile.location}</span></li>
          </ul>

          <div className="contact__socials">
            {socials.map((s) => {
              const I = Icon[s.id];
              return (
                <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer" className="social-card glass">
                  <I />
                  <div><b>{s.label}</b><span className="muted mono">{s.handle}</span></div>
                  <Icon.arrow width={18} height={18} className="social-card__go" />
                </a>
              );
            })}
          </div>
        </div>

        <form className="form glass" onSubmit={submit} noValidate>
          <div className="row">
            <label>Name<input value={form.name} onChange={set('name')} placeholder="Jane Doe" required minLength={2} maxLength={80} /></label>
            <label>Email<input type="email" value={form.email} onChange={set('email')} placeholder="jane@email.com" required /></label>
          </div>
          <label>Subject<input value={form.subject} onChange={set('subject')} placeholder="Project inquiry" maxLength={120} /></label>
          <label>Message<textarea rows="5" value={form.message} onChange={set('message')} placeholder="Tell me about your idea…" required minLength={10} maxLength={2000} /></label>
          {/* honeypot */}
          <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={set('website')} name="website" />

          <button className="btn" disabled={status.type === 'loading'}>
            {status.type === 'loading' ? 'Sending…' : <>Send message <Icon.send width={18} height={18} /></>}
          </button>
          {status.text && <p className={`notice notice--${status.type}`} role="status">{status.text}</p>}
        </form>
      </div>
    </section>
  );
}
