import { useEffect, useState } from 'react';
import { profile } from '../data.js';

const links = ['about', 'skills', 'work', 'contact'];

export default function Navbar() {
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(scrollY > 20);
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? (scrollY / max) * 100 : 0);
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    links.forEach((id) => { const el = document.getElementById(id); el && io.observe(el); });
    return () => { removeEventListener('scroll', onScroll); io.disconnect(); };
  }, []);

  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
      <div className="nav__progress" style={{ width: `${progress}%` }} />
      <div className="container nav__inner">
        <a href="#top" className="logo" aria-label="Home">
          <span className="logo__mark">{profile.initials}</span>
          <span className="logo__text">{profile.name}</span>
        </a>
        <nav className={`nav__links ${open ? 'open' : ''}`}>
          {links.map((l) => (
            <a key={l} href={`#${l}`} className={active === l ? 'active' : ''} onClick={() => setOpen(false)}>
              {l}
            </a>
          ))}
          <a href="#contact" className="btn btn--sm" onClick={() => setOpen(false)}>Hire me</a>
        </nav>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
    </header>
  );
}
