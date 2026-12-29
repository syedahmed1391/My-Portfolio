import { profile, socials } from '../data.js';
import { useTypewriter } from '../hooks.js';
import { Icon } from './Icons.jsx';

export default function Hero() {
  const typed = useTypewriter(profile.roles);

  return (
    <section id="top" className="hero container">
      <div className="hero__copy">
        <span className="chip"><i className="pulse" /> Open to internships & collaborations</span>
        <h1>
          Hi, I'm <span className="grad">{profile.name}</span>
        </h1>
        <p className="hero__type">
          <span className="mono">&gt;</span> {typed}<span className="caret" />
        </p>
        <p className="hero__tag">{profile.tagline}</p>

        <div className="hero__cta">
          <a href="#work" className="btn">View my work <Icon.arrow width={18} height={18} /></a>
          <a href="#contact" className="btn btn--ghost">Let's talk</a>
        </div>

        <div className="hero__social">
          {socials.map((s) => {
            const I = Icon[s.id];
            return (
              <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="social-dot">
                <I />
              </a>
            );
          })}
          <span className="hero__line" />
          <span className="mono muted">{profile.role}</span>
        </div>
      </div>

      <div className="hero__visual" aria-hidden="true">
        <div className="scene">
          <div className="cube">
            {['front', 'back', 'right', 'left', 'top', 'bottom'].map((f) => (
              <div key={f} className={`face face--${f}`}>
                <span>{{ front: '</>', back: '🎬', right: '📸', left: '🧊', top: '{ }', bottom: '▶' }[f]}</span>
              </div>
            ))}
          </div>
          <div className="orbit orbit--1"><b>React</b></div>
          <div className="orbit orbit--2"><b>Node</b></div>
          <div className="orbit orbit--3"><b>Blender</b></div>
          <div className="glow" />
        </div>
      </div>

      <a href="#about" className="scroll-hint" aria-label="Scroll down"><Icon.down width={18} height={18} /></a>
    </section>
  );
}
