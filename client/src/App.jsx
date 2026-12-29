import { useEffect } from 'react';
import { profile, socials } from './data.js';
import Background from './components/Background.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import { Icon } from './components/Icons.jsx';

export default function App() {
  // soft spotlight that follows the cursor
  useEffect(() => {
    const move = (e) => {
      document.documentElement.style.setProperty('--mx', e.clientX + 'px');
      document.documentElement.style.setProperty('--my', e.clientY + 'px');
    };
    addEventListener('mousemove', move);
    return () => removeEventListener('mousemove', move);
  }, []);

  return (
    <>
      <Background />
      <div className="spotlight" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container footer__inner">
          <span className="muted">© {new Date().getFullYear()} {profile.name}. Built with MongoDB, Express, React & Node.</span>
          <div className="footer__social">
            {socials.map((s) => {
              const I = Icon[s.id];
              return <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}><I width={20} height={20} /></a>;
            })}
          </div>
        </div>
      </footer>
    </>
  );
}
