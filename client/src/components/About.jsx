import { profile } from '../data.js';
import { useReveal, useCountUp } from '../hooks.js';

function Stat({ value, suffix, label }) {
  const [ref, n] = useCountUp(value);
  return (
    <div className="stat" ref={ref}>
      <b>{n}{suffix}</b>
      <span>{label}</span>
    </div>
  );
}

export default function About() {
  const ref = useReveal();
  return (
    <section id="about" className="section container">
      <div ref={ref} className="reveal about">
        <div>
          <p className="eyebrow">01 / About</p>
          <h2>Where <span className="grad">logic</span> meets <span className="grad">creativity</span></h2>
        </div>
        <div className="about__body">
          {profile.about.map((p, i) => <p key={i}>{p}</p>)}
          <p className="mono muted">📍 {profile.location} · 🎓 BS Software Engineering</p>
        </div>
        <div className="stats">
          {profile.stats.map((s) => <Stat key={s.label} {...s} />)}
        </div>
      </div>
    </section>
  );
}
