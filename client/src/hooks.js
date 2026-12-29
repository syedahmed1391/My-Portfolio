import { useEffect, useRef, useState } from 'react';

// Adds "in" class when element scrolls into view
export function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('in');
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

// Counts up to `end` once visible
export function useCountUp(end, duration = 1400) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        setVal(Math.round(end * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [end, duration]);
  return [ref, val];
}

// Typewriter that cycles through words
export function useTypewriter(words, speed = 70, pause = 1400) {
  const [text, setText] = useState('');
  useEffect(() => {
    let i = 0, j = 0, deleting = false, t;
    const loop = () => {
      const word = words[i];
      setText(word.slice(0, j));
      if (!deleting && j === word.length) { deleting = true; t = setTimeout(loop, pause); return; }
      if (deleting && j === 0) { deleting = false; i = (i + 1) % words.length; }
      j += deleting ? -1 : 1;
      t = setTimeout(loop, deleting ? speed / 2 : speed);
    };
    loop();
    return () => clearTimeout(t);
  }, [words, speed, pause]);
  return text;
}
