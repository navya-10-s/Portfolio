// All personal content lives here, sourced directly from the resume.
// Update this file to change anything shown on the site — no need to
// touch the components themselves.

export const personal = {
  name: 'Navyanshi Solanki',
  degree: 'B.Tech. in Computer Science & Engineering (AI), 2026',
  title: 'Full Stack Developer',
  summary:
    'Full Stack Developer skilled in building scalable full stack web applications. Developed multiple production-level projects including data-driven applications with real-world integrations. Actively seeking frontend/full-stack roles to build impactful user-centric products.',
  email: 'navyasolanki301@gmail.com',
  phone: '+919870747309',
  linkedin: 'https://linkedin.com/in/navya-solanki/',
  // NOTE: the GitHub URL in the resume reads "gigithub.com/navya-10-s",
  // which is not a valid domain (likely meant to be "github.com/navya-10-s").
  // Kept exactly as written on the resume — fix this once confirmed.
  github: 'https://gigithub.com/navya-10-s',
  githubIsMalformed: true,
  // Place your photo at /public/profile.jpg
  photo: '/profile.jpg',
  // Place your PDF resume at /public/Navyanshi-Solanki-Resume.pdf
  resumeFile: '/Navyanshi-Solanki-Resume.pdf',
}

export const experience = [
  {
    company: 'Qmet Parimana Fellowship (IIT Bombay)',
    location: 'Remote',
    role: 'Research & Simulation Fellow',
    period: 'Dec 2025 – Jun 2026',
    bullets: [
      'Developed MATLAB-based computational models for NV-center quantum sensing, implementing quantum thermometry and magnetometry techniques for temperature and magnetic-field signal analysis.',
      'Simulated ODMR spectra, temperature/magnetic response maps, and fluorescence contrast, applying lock-in FM derivative and zero-crossing analysis for enhanced signal detection.',
      'Designed and evaluated a dual-noise mitigation approach using ensemble averaging, differential detection, and lock-in techniques, performing parameterized simulations to assess detection sensitivity and SNR.',
    ],
  },
  {
    company: 'AICTE IDEA LAB, MIET',
    location: 'Meerut',
    role: 'Frontend Developer Intern',
    period: 'Aug 2025 – Sep 2025',
    bullets: [
      'Developed a responsive website for the uploading and result generation of retinal fundus images for RETINA, and gained hands-on experience.',
    ],
  },
]

// Project cards now live in src/data/projects.js so they're easy to
// find and edit separately from the rest of the resume content.

export const skills = [
  {
    category: 'Frontend',
    items: ['HTML', 'Tailwind CSS', 'React.js', 'JavaScript'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    category: 'Database',
    items: ['MongoDB', 'MySQL'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub'],
  },
  {
    category: 'Other',
    items: ['MATLAB', 'Deep Learning', 'Simulation'],
  },
]

export const education = [
  {
    school: 'Meerut Institute of Engineering & Technology, Meerut',
    degree: 'B.Tech. in Computer Science & Engineering (AI)',
    period: '2022 – 2026',
    detail: 'Percentage: 72%',
  },
  {
    school: 'Translam Academy International',
    degree: 'Class 12th',
    period: '2021 – 2022',
    detail: 'Percentage: 86.6%',
  },
]

export const certifications = [
  {
    name: 'Machine Learning Model Training Internship Program',
    issuer: 'AICTE IDEA Lab, MIET Meerut',
    url: 'https://drive.google.com/file/d/1DcxphC7IhfGV_f042grwiVi2QfYpoMk0/view?usp=sharing',
  },
  {
    name: 'Full Stack Development',
    issuer: 'Apna College',
    url: 'https://drive.google.com/file/d/1BuWaA2KkKUtD9NBgdRL9QIa6o-pB4PA9/view?usp=sharing',
  },
  {
    name: 'Fundamentals of Python for ML, Data Science & Web Dev',
    issuer: 'iHUB, IIT Roorkee',
    url: '',
  },
  {
    name: 'Introduction to MongoDB (for Students)',
    issuer: 'MongoDB University',
    url: 'https://drive.google.com/file/d/18ny-wElG6lUufc-LivBLG4R20upStlfX/view?usp=sharing',
  },
  {
    name: 'MATLAB Onramp',
    issuer: 'MathWorks',
    url: 'https://drive.google.com/file/d/1Drji4MAE5oPOu3-Pw_feENFNdF7A_Bh5/view?usp=sharing',
  },
]

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]
