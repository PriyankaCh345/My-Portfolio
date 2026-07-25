import React from "react";
import { FaGraduationCap, FaBriefcase, FaBullseye } from "react-icons/fa";

function About() {
  const education = [
    {
      degree: "Master of Computer Applications (MCA)",
      college: "GL Bajaj Institute of Technology and Management",
      year: "2025 - Present",
      score: "CGPA: 8.13",
    },
    {
      degree: "B.Sc Computer Science (Data Science)",
      college: "Galgotias University",
      year: "2022 - 2025",
      score: "CGPA: 9.08",
    },
    {
      degree: "Class XII",
      college: "Pragyan Public School",
      year: "2022",
      score: "87%",
    },
    {
      degree: "Class X",
      college: "Pragyan Public School",
      year: "2020",
      score: "89.6%",
    },
  ];

  return (
    <section
      id="about"
      className="bg-slate-900 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <h2 className="text-5xl font-bold text-center">
          About Me
        </h2>

        <div className="w-28 h-1 bg-yellow-400 mx-auto mt-4 mb-12 rounded-full"></div>

        {/* About */}

        <div className="grid md:grid-cols-2 gap-10">

          <div className="bg-slate-800 rounded-3xl p-8 shadow-xl">

            <h3 className="text-3xl font-semibold mb-6 text-yellow-400">
              Who Am I?
            </h3>

            <p className="text-gray-300 leading-8 text-lg">

              Hello! I'm <span className="text-yellow-400 font-semibold">Priyanka Chaudhary</span>,
              currently pursuing my Master of Computer Applications.

            </p>

            <p className="text-gray-300 leading-8 mt-6">

              I love building responsive websites,
              learning new technologies,
              solving Data Structures &
              Algorithms problems,
              and creating user-friendly applications.

            </p>

            <p className="text-gray-300 leading-8 mt-6">

              My interests include Frontend Development,
              Java Programming,
              React.js,
              and Software Development.

            </p>

          </div>

          {/* Career Objective */}

          <div className="bg-slate-800 rounded-3xl p-8 shadow-xl">

            <div className="flex items-center gap-4">

              <FaBullseye className="text-yellow-400 text-3xl" />

              <h3 className="text-3xl font-semibold">
                Career Objective
              </h3>

            </div>

            <p className="mt-8 text-gray-300 leading-8 text-lg">

              Looking to contribute my technical skills
              in a dynamic and growth-oriented organization,
              solve real-world challenges,
              and continuously enhance my knowledge
              while growing as a software developer.

            </p>

          </div>

        </div>

        {/* Education */}

        <div className="mt-20">

          <div className="flex items-center gap-3 mb-10">

            <FaGraduationCap className="text-4xl text-yellow-400" />

            <h2 className="text-4xl font-bold">
              Education
            </h2>

          </div>

          <div className="grid md:grid-cols-2 gap-8">

            {education.map((item, index) => (

              <div
                key={index}
                className="bg-slate-800 rounded-2xl p-6 shadow-lg hover:scale-105 duration-300"
              >

                <h3 className="text-2xl font-bold text-yellow-400">

                  {item.degree}

                </h3>

                <p className="mt-4 text-gray-300">

                  {item.college}

                </p>

                <div className="flex justify-between mt-6 text-gray-400">

                  <span>{item.year}</span>

                  <span>{item.score}</span>

                </div>

              </div>

            ))}

          </div>

        </div>

        {/* Internship */}

        <div className="mt-24">

          <div className="flex items-center gap-4 mb-8">

            <FaBriefcase className="text-4xl text-yellow-400" />

            <h2 className="text-4xl font-bold">
              Internship Experience
            </h2>

          </div>

          <div className="bg-slate-800 rounded-3xl p-8 shadow-xl">

            <h3 className="text-3xl text-yellow-400 font-semibold">

              Automation Testing Intern

            </h3>

            <h4 className="text-xl mt-3 text-gray-300">

              RoboWaves

            </h4>

            <ul className="mt-6 space-y-4 text-lg text-gray-300 list-disc ml-6">

              <li>Worked on Fire Flink Automation Platform.</li>

              <li>Executed automation test cases.</li>

              <li>Performed UI Automation Testing.</li>

              <li>Reported software bugs and issues.</li>

            </ul>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;