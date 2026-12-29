import { skills } from '../data.js';
import { useReveal } from '../hooks.js';

export default function Skills() {
  const ref = useReveal();
  return (
    <section id="skills" className="section container">
      <div ref={ref} className="reveal">
        <p className="eyebrow">02 / Skills</p>
        <h2>Two worlds, <span className="grad">one toolkit</span></h2>

        <div className="skills">
          <div className="card glass">
            <h3><span className="mono grad">{'</>'}</span> Engineering</h3>
            {skills.code.map((s) => (
              <div key={s.name} className="bar">
                <div className="bar__top"><span>{s.name}</span><span className="mono muted">{s.level}%</span></div>
                <div className="bar__track"><i style={{ '--w': `${s.level}%` }} /></div>
              </div>
            ))}
            <div className="tags">
              {skills.tools.map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
          </div>

          <div className="creative">
            {skills.creative.map((s) => (
              <div key={s.name} className="card glass tilt creative__item">
                <div className="creative__icon">{s.icon}</div>
                <div>
                  <h3>{s.name}</h3>
                  <p className="muted">{s.tools}</p>
                  <div className="bar__track"><i style={{ '--w': `${s.level}%` }} /></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
