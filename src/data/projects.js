// Edit your project cards here. To add a new project, copy one of the
// objects below and add it to the array — a new card appears automatically.
//
// image     — path to a screenshot in public/projects/ (e.g. "/projects/my-shot.png")
// github    — your repo URL, or "" to hide the GitHub button
// liveDemo  — your deployed URL, or "" to hide the Live Demo button

const projects = [
  {
    title: 'Resumind',
    description:
      'A web application that analyzes resumes and provides instant feedback on formatting, skills, and keyword optimization. Implements AI-driven parsing and scoring logic with a React-based interactive UI for real-time analysis.',
    technologies: ['React.js', 'TypeScript', 'Puter.js', 'Tailwind CSS'],
    image: '/projects/resumind.png',
    github: 'https://github.com/navya-10-s/ai-resume-analyzer',
    liveDemo: 'https://ai-resume-analyzer-mocha-psi.vercel.app/',
  },
  {
    title: 'Retina',
    description:
      'A diabetic retinopathy classification application. Trained a ResNet50-based deep learning model using PyTorch, achieving 89.3% classification accuracy across multiple severity stages. Built a modern, responsive front-end using Next.js and Tailwind CSS for image upload and result visualization.',
    technologies: ['Next.js', 'Tailwind CSS', 'JavaScript', 'Machine Learning', 'CNN', 'PyTorch'],
    image: '/projects/retina.png',
    github: 'https://github.com/navya-10-s/DR_PROJECT',
    liveDemo: 'https://drretina.vercel.app/',
  },
]

export default projects
