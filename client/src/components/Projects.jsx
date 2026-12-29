import { useState } from 'react';
import { projects } from '../data.js';
import { useReveal } from '../hooks.js';
import { Icon } from './Icons.jsx';

const filters = ['All', 'Code', 'Creative'];
const isCreative = (p) => /video|3d|photo/i.test(p.kind);

function Card({ p }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`;
  };
  const onLeave = (e) => (e.currentTarget.style.transform = '');

  return (
    <article className="project glass" onMouseMove={onMove} onMouseLeave={onLeave}>
      <div className="project__art" style={{ background: `linear-gradient(135deg, ${p.gradient[0]}, ${p.gradient[1]})` }}>
        <span>{p.kind}</span>
      </div>
      <div className="project__body">
        <h3>{p.title}</h3>
        <p className="muted">{p.desc}</p>
        <div className="tags">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
        <div className="project__links">
          {p.live && <a href={p.live}>{isCreative(p) ? 'Watch' : 'Live'} <Icon.arrow width={16} height={16} /></a>}
          {p.code && <a href={p.code}>Code <Icon.github width={16} height={16} /></a>}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const ref = useReveal();
  const [f, setF] = useState('All');
  const list = projects.filter((p) => f === 'All' || (f === 'Creative' ? isCreative(p) : !isCreative(p)));

  return (
    <section id="work" className="section container">
      <div ref={ref} className="reveal">
        <p className="eyebrow">03 / Work</p>
        <div className="work__head">
          <h2>Selected <span className="grad">projects</span></h2>
          <div className="filters" role="tablist">
            {filters.map((x) => (
              <button key={x} className={f === x ? 'on' : ''} onClick={() => setF(x)}>{x}</button>
            ))}
          </div>
        </div>
        <div className="grid">
          {list.map((p) => <Card key={p.title} p={p} />)}
        </div>
      </div>
    </section>
  );
}
