import React from "react";
import {
  FaJava,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaGitAlt,
  FaDatabase,
} from "react-icons/fa";
import { SiMysql } from "react-icons/si";

function Skills() {
  const skills = [
    {
      title: "Programming",
      items: [
        { name: "Core Java", icon: <FaJava />, level: "90%" },
        { name: "C", icon: "💻", level: "80%" },
      ],
    },
    {
      title: "Frontend",
      items: [
        { name: "HTML", icon: <FaHtml5 />, level: "95%" },
        { name: "CSS", icon: <FaCss3Alt />, level: "90%" },
        { name: "JavaScript", icon: <FaJsSquare />, level: "85%" },
        { name: "React.js", icon: <FaReact />, level: "85%" },
      ],
    },
    {
      title: "Database & Tools",
      items: [
        { name: "MySQL", icon: <SiMysql />, level: "85%" },
        { name: "GitHub", icon: <FaGitAlt />, level: "90%" },
      ],
    },
    {
      title: "Core Subjects",
      items: [
        { name: "Data Structures & Algorithms", icon: "📘", level: "85%" },
        { name: "OOPs", icon: "⚙️", level: "90%" },
        { name: "DBMS", icon: <FaDatabase />, level: "85%" },
        { name: "Operating System", icon: "💾", level: "80%" },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center">
          My Skills
        </h2>

        <div className="w-28 h-1 bg-yellow-400 mx-auto mt-4 mb-16 rounded-full"></div>

        <div className="grid lg:grid-cols-2 gap-10">

          {skills.map((category, index) => (

            <div
              key={index}
              className="bg-slate-900 rounded-3xl p-8 shadow-xl hover:shadow-yellow-500/20 transition-all duration-300"
            >

              <h3 className="text-3xl font-bold text-yellow-400 mb-8">
                {category.title}
              </h3>

              {category.items.map((skill, i) => (

                <div key={i} className="mb-7">

                  <div className="flex justify-between items-center">

                    <div className="flex items-center gap-3 text-xl">

                      <span className="text-2xl text-yellow-400">
                        {skill.icon}
                      </span>

                      <span>{skill.name}</span>

                    </div>

                    <span className="text-yellow-400">
                      {skill.level}
                    </span>

                  </div>

                  <div className="w-full h-3 bg-slate-700 rounded-full mt-3 overflow-hidden">

                    <div
                      className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"
                      style={{ width: skill.level }}
                    ></div>

                  </div>

                </div>

              ))}

            </div>

          ))}

        </div>

        {/* Bottom Stats */}

        <div className="grid md:grid-cols-4 gap-6 mt-20">

          <div className="bg-slate-900 rounded-2xl p-8 text-center hover:scale-105 duration-300">
            <h3 className="text-5xl font-bold text-yellow-400">10+</h3>
            <p className="mt-3 text-gray-300">Technical Skills</p>
          </div>

          <div className="bg-slate-900 rounded-2xl p-8 text-center hover:scale-105 duration-300">
            <h3 className="text-5xl font-bold text-yellow-400">2+</h3>
            <p className="mt-3 text-gray-300">Projects</p>
          </div>

          <div className="bg-slate-900 rounded-2xl p-8 text-center hover:scale-105 duration-300">
            <h3 className="text-5xl font-bold text-yellow-400">3+</h3>
            <p className="mt-3 text-gray-300">Certifications</p>
          </div>

          <div className="bg-slate-900 rounded-2xl p-8 text-center hover:scale-105 duration-300">
            <h3 className="text-5xl font-bold text-yellow-400">1</h3>
            <p className="mt-3 text-gray-300">Internship</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Skills;