import useReveal from "../hooks/useReveal";

export default function About() {
  const ref = useReveal();

  return (
    <section
      id="about"
      className="py-20 px-6 border-t border-slate-100 dark:border-slate-800"
    >
      <div ref={ref} className="reveal max-w-content mx-auto">
        {/* <p className="section-eyebrow mb-3">about</p> */}
        <h2 className="font-display font-semibold text-3xl text-ink dark:text-white mb-6">
          About Me
        </h2>

        <div className="max-w-2xl text-slate-650 dark:text-slate-300 leading-relaxed space-y-4">
          <p>
            I've completed my B.Tech. in Computer Science & Engineering (AI),
            and most of my time goes into building full stack applications with
            React, JavaScript, Node.js and MongoDB — turning an idea into
            something that actually runs in a browser and holds up when someone
            else uses it.
          </p>
          <p>
            Alongside frontend and backend development, I've worked on projects
            that bring in machine learning and deep learning, and I recently
            completed a Research & Simulation Fellowship with IIT Bombay, where
            I worked on MATLAB-based signal analysis. I like the mix — building
            the interface someone interacts with, and understanding what's
            happening underneath it.
          </p>
          <p>
            Right now I'm focused on building practical, user-focused
            applications and looking for frontend or full-stack opportunities
            where I can keep doing that.
          </p>
        </div>
      </div>
    </section>
  );
}
