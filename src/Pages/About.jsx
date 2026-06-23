function About() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <h1 className="mb-10 text-5xl font-bold text-cyan-400">
        About Me
      </h1>

      <p className="mb-8 text-lg leading-8 text-slate-300">
        I'm a passionate web developer who enjoys creating
        beautiful and user-friendly applications. My focus is
        on React, Tailwind CSS, JavaScript, and modern web
        technologies.
      </p>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl bg-slate-900 p-6">
          <h2 className="mb-3 text-xl font-bold">
            Frontend
          </h2>
          <p className="text-slate-400">
            React, Tailwind CSS, JavaScript, HTML, CSS
          </p>
        </div>

        <div className="rounded-2xl bg-slate-900 p-6">
          <h2 className="mb-3 text-xl font-bold">
            Backend
          </h2>
          <p className="text-slate-400">
            Node.js, Express.js
          </p>
        </div>

        <div className="rounded-2xl bg-slate-900 p-6">
          <h2 className="mb-3 text-xl font-bold">
            Database
          </h2>
          <p className="text-slate-400">
            MongoDB, MySQL
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;