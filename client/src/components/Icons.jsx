const base = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };

export const Icon = {
  github: (p) => (
    <svg {...base} {...p}><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.7a5.2 5.2 0 0 0-1.4-3.6 4.9 4.9 0 0 0-.1-3.6s-1.1-.3-3.7 1.4a12.8 12.8 0 0 0-6.7 0C6.8 2.7 5.7 3 5.7 3a4.9 4.9 0 0 0-.1 3.6A5.2 5.2 0 0 0 4.2 10.2c0 5.2 3.2 6.4 6.2 6.7a3.4 3.4 0 0 0-.9 2.6V22" /></svg>
  ),
  linkedin: (p) => (
    <svg {...base} {...p}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" /></svg>
  ),
  instagram: (p) => (
    <svg {...base} {...p}><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.4a4 4 0 1 1-7.9 1.2 4 4 0 0 1 7.9-1.2zM17.5 6.5h.01" /></svg>
  ),
  arrow: (p) => (
    <svg {...base} {...p}><path d="M7 17 17 7M8 7h9v9" /></svg>
  ),
  send: (p) => (
    <svg {...base} {...p}><path d="m22 2-7 20-4-9-9-4zM22 2 11 13" /></svg>
  ),
  mail: (p) => (
    <svg {...base} {...p}><rect x="2" y="4" width="20" height="16" rx="3" /><path d="m22 7-10 6L2 7" /></svg>
  ),
  pin: (p) => (
    <svg {...base} {...p}><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></svg>
  ),
  down: (p) => (
    <svg {...base} {...p}><path d="M12 5v14m7-7-7 7-7-7" /></svg>
  ),
};
