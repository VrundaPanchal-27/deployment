import { useState, useEffect } from "react";

function About() {
  const defaultSkills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "Tailwind CSS",
    "Git",
    "GitHub",
    "Responsive Design",
    "Vercel",
    "Deployment",
  ];

  const [skills, setSkills] = useState([]);

  // Load skills from localStorage
  useEffect(() => {
    const storedSkills = JSON.parse(localStorage.getItem("skills"));

    if (storedSkills) {
      setSkills(storedSkills);
    } else {
      localStorage.setItem("skills", JSON.stringify(defaultSkills));
      setSkills(defaultSkills);
    }
  }, []);

  useEffect(() => {
    const handleStorage = () => {
      const updatedSkills =
        JSON.parse(localStorage.getItem("skills")) || [];
      setSkills(updatedSkills);
    };

    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          About Me
        </h2>

        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 shadow-lg">
          <p className="text-gray-300 text-lg leading-8">
            I am Vrunda Panchal, currently pursuing B.Tech in Computer Science
            Engineering at JG University after completing my Diploma in
            Information Technology from LJ Polytechnic. I am currently working
            as a React.js Intern at TechSkills Solution, where I am learning
            React.js, building responsive user interfaces, and gaining practical
            experience in modern web development. I enjoy exploring new
            technologies and continuously improving my technical skills such as:
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-12">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-slate-800 hover:bg-purple-600 transition-all duration-300 p-4 rounded-xl text-center"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          <div className="bg-slate-900 p-8 rounded-3xl">
            <h3 className="text-2xl font-bold mb-4 text-purple-400">
              Education
            </h3>

            <p className="mb-4">
              <strong>B.Tech Computer Science Engineering</strong>
              <br />
              JG University
              <br />
              2025 - 2028
            </p>

            <p>
              <strong>Diploma Information Technology</strong>
              <br />
              LJ Polytechnic
              <br />
              Completed in 2025
            </p>
          </div>

          <div className="bg-slate-900 p-8 rounded-3xl">
            <h3 className="text-2xl font-bold mb-4 text-cyan-400">
              Experience
            </h3>

            <p>
              <strong>React.js Intern</strong>
              <br />
              TechSkills Solution
              <br />
              Working on React applications, UI development, responsive design,
              and reusable components.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

