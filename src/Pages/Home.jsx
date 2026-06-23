import Button from "../component/Button";

function Home() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <p className="mb-4 text-cyan-400">
            Frontend Developer
          </p>

          <h1 className="mb-6 text-5xl font-bold leading-tight md:text-7xl">
            Hi, I'm vrunda panchal 
            <span className="text-cyan-400"> Your Name</span>
          </h1>

          <p className="mb-8 text-lg text-slate-300">
            I build beautiful, responsive, and modern web
            applications using React, Tailwind CSS, and
            JavaScript.
          </p>

          <div className="flex gap-4">
            <Button>Hire Me</Button>
            <Button>Download CV</Button>
          </div>
        </div>

        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43d?w=500"
            alt="profile"
            className="h-96 w-96 rounded-full object-cover border-4 border-cyan-500 shadow-2xl"
          />
        </div>
      </div>

      <div className="mt-24 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl bg-slate-900 p-6">
          <h3 className="mb-3 text-xl font-semibold">
            React Development
          </h3>
          <p className="text-slate-400">
            Modern SPA development using React.
          </p>
        </div>

        <div className="rounded-2xl bg-slate-900 p-6">
          <h3 className="mb-3 text-xl font-semibold">
            UI/UX Design
          </h3>
          <p className="text-slate-400">
            Clean and responsive interfaces.
          </p>
        </div>

        <div className="rounded-2xl bg-slate-900 p-6">
          <h3 className="mb-3 text-xl font-semibold">
            Performance
          </h3>
          <p className="text-slate-400">
            Fast and optimized web applications.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Home;