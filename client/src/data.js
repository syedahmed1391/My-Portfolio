// ✏️ EDIT THIS FILE — everything personal on the site comes from here.

export const profile = {
  name: 'Ahmed Hasan',                       // <-- change me
  initials: 'AH',
  email: 'syedah4532@gmail.com',                               // <-- your public contact email (shown on the site)
  role: 'BS Software Engineering Student',
  roles: [
    'Software Engineer',
    'Full-Stack Developer',
    'Video Editor',
    'Photo Editor',
    '3D Animator',
  ],
  tagline:
    'I build clean, fast software and craft visuals that move people — from MERN apps to cinematic edits and 3D animation.',
  location: 'Pakistan',                    // <-- change me
  about: [
    "I'm a Software Engineering student who loves turning ideas into working products. I enjoy the logic of programming and the emotion of visual storytelling, and I treat both as the same craft: solving problems beautifully.",
    'Outside of code, I edit videos, retouch photos and bring scenes to life in 3D. That mix lets me build interfaces that are not just functional but memorable.',
  ],
  stats: [
    { value: 3, suffix: '+', label: 'Years coding' },
    { value: 15, suffix: '+', label: 'Projects built' },
    { value: 3, suffix: '', label: 'Creative disciplines' },
    { value: 100, suffix: '%', label: 'Curiosity' },
  ],
};

// Replace the "#" links with your real profile URLs
export const socials = [
  { id: 'github', label: 'GitHub', handle: '@syedahmed1391', url: 'https://github.com/syedahmed1391' },
  { id: 'linkedin', label: 'LinkedIn', handle: 'Ahmed Hasan', url: 'https://www.linkedin.com/in/ahmed-hasan-61584639b/' },
  { id: 'instagram', label: 'Instagram', handle: '@ahmed.x.06', url: 'https://www.instagram.com/ahmed.x.06/' },
];

export const skills = {
  code: [
    { name: 'JavaScript / TypeScript', level: 88 },
    { name: 'React & Next.js', level: 85 },
    { name: 'Node.js & Express', level: 82 },
    { name: 'MongoDB', level: 80 },
    { name: 'C++ / Data Structures', level: 78 },
    { name: 'Python', level: 75 },
  ],
  creative: [
    { name: 'Video Editing', icon: '🎬', tools: 'Premiere Pro · DaVinci Resolve · After Effects', level: 90 },
    { name: 'Photo Editing', icon: '📸', tools: 'Photoshop · Lightroom', level: 88 },
    { name: '3D Animation', icon: '🧊', tools: 'Blender', level: 80 },
  ],
  tools: ['Git', 'GitHub', 'REST APIs', 'Tailwind', 'Figma', 'Postman', 'Linux', 'Agile'],
};

export const projects = [
  {
    title: 'Project One',
    kind: 'Full-Stack',
    desc: 'A MERN application with authentication, dashboards and a clean REST API. Replace this with your best project.',
    tags: ['React', 'Node', 'MongoDB'],
    gradient: ['#7c5cff', '#22d3ee'],
    live: '#',
    code: '#',
  },
  {
    title: 'Project Two',
    kind: 'Web App',
    desc: 'Real-time features, polished UI and thoughtful UX. Describe the problem you solved and the impact.',
    tags: ['React', 'Socket.io', 'Express'],
    gradient: ['#f472b6', '#7c5cff'],
    live: '#',
    code: '#',
  },
  {
    title: 'Cinematic Reel',
    kind: 'Video Editing',
    desc: 'Colour grading, motion graphics and sound design stitched into a story. Link your reel here.',
    tags: ['Premiere', 'After Effects'],
    gradient: ['#fb923c', '#f43f5e'],
    live: 'https://www.youtube.com/@AHMEDx06-y3d',
    code: null,
  },
  {
    title: '3D Animation Short',
    kind: '3D Animation',
    desc: 'Modelled, rigged, lit and rendered in Blender. Add your render or breakdown video.',
    tags: ['Blender', 'Cycles'],
    gradient: ['#34d399', '#22d3ee'],
    live: '#',
    code: null,
  },
];
