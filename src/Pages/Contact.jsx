function Contact() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="mb-10 text-center text-5xl font-bold text-cyan-400">
        Contact Me
      </h1>

      <form className="rounded-2xl bg-slate-900 p-8 shadow-lg">
        <div className="mb-5">
          <label className="mb-2 block">Name</label>

          <input
            type="text"
            placeholder="Enter your name"
            className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 outline-none focus:border-cyan-400"
          />
        </div>

        <div className="mb-5">
          <label className="mb-2 block">Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 outline-none focus:border-cyan-400"
          />
        </div>

        <div className="mb-5">
          <label className="mb-2 block">Message</label>

          <textarea
            rows="5"
            placeholder="Your message"
            className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 outline-none focus:border-cyan-400"
          ></textarea>
        </div>

        <button
          className="w-full rounded-lg bg-cyan-500 py-3 font-semibold transition hover:bg-cyan-600"
          type="submit"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}

export default Contact;