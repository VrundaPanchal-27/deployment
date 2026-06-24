// import Button from "../component/Button";

// function Home() {
//   return (
//     <section className="mx-auto max-w-7xl px-6 py-24">
//       <div className="grid items-center gap-12 md:grid-cols-2">
//         <div>
//           <p className="mb-4 text-cyan-400">
//             Frontend Developer
//           </p>

//           <h1 className="mb-6 text-5xl font-bold leading-tight md:text-7xl">
//             Hi, I'm vrunda panchal 
//             <span className="text-cyan-400"> Your Name</span>
//           </h1>

//           <p className="mb-8 text-lg text-slate-300">
//             I build beautiful, responsive, and modern web
//             applications using React, Tailwind CSS, and
//             JavaScript.
//           </p>

//           <div className="flex gap-4">
//             <Button>Hire Me</Button>
//             <Button>Download CV</Button>
//           </div>
//         </div>

//         <div className="flex justify-center">
//           <img
//             src="https://images.unsplash.com/photo-1500648767791-00dcc994a43d?w=500"
//             alt="profile"
//             className="h-96 w-96 rounded-full object-cover border-4 border-cyan-500 shadow-2xl"
//           />
//         </div>
//       </div>

//       <div className="mt-24 grid gap-6 md:grid-cols-3">
//         <div className="rounded-2xl bg-slate-900 p-6">
//           <h3 className="mb-3 text-xl font-semibold">
//             React Development
//           </h3>
//           <p className="text-slate-400">
//             Modern SPA development using React.
//           </p>
//         </div>

//         <div className="rounded-2xl bg-slate-900 p-6">
//           <h3 className="mb-3 text-xl font-semibold">
//             UI/UX Design
//           </h3>
//           <p className="text-slate-400">
//             Clean and responsive interfaces.
//           </p>
//         </div>

//         <div className="rounded-2xl bg-slate-900 p-6">
//           <h3 className="mb-3 text-xl font-semibold">
//             Performance
//           </h3>
//           <p className="text-slate-400">
//             Fast and optimized web applications.
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Home;




import Button from "../Component/Button";

function Home() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-24"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div>
          <p className="text-purple-400 font-semibold mb-3">
            Hello, Welcome to my Portfolio 👋
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            I'm
            <span className="block bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Vrunda Panchal
            </span>
          </h1>

          <h2 className="text-2xl md:text-3xl text-gray-300 mt-4">
            B.Tech CSE Student | React.js Intern
          </h2>

          <p className="text-gray-400 mt-6 leading-8 text-lg">
            I am an Computer Science Engineering student passionate about
            learning modern web technologies and creating responsive,
            user-friendly websites. Currently, I am gaining practical
            experience as a React.js Intern at TechSkills Solution while
            continuously improving my technical and problem-solving skills.
          </p>

          {/* <div className="flex flex-wrap gap-4 mt-8">
            <Button text="Contact Me" />
            <Button text="LinkedIn" />
          </div> */}

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            <div className="bg-slate-900 p-4 rounded-xl text-center">
              <h3 className="text-2xl font-bold text-purple-400">2028</h3>
              <p className="text-gray-400 text-sm">B.Tech Graduation</p>
            </div>

            <div className="bg-slate-900 p-4 rounded-xl text-center">
              <h3 className="text-2xl font-bold text-cyan-400">2025</h3>
              <p className="text-gray-400 text-sm">Diploma Completed</p>
            </div>

            <div className="bg-slate-900 p-4 rounded-xl text-center">
              <h3 className="text-2xl font-bold text-purple-400">CSE</h3>
              <p className="text-gray-400 text-sm">Student</p>
            </div>

            <div className="bg-slate-900 p-4 rounded-xl text-center">
              <h3 className="text-2xl font-bold text-cyan-400">React</h3>
              <p className="text-gray-400 text-sm">Intern</p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center">
          <div className="w-72 h-72 md:w-80 md:h-80 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center text-7xl font-bold shadow-2xl">
            VP
          </div>
        </div>

      </div>
    </section>
  );
}

export default Home;