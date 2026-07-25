import React from "react";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaReact,
} from "react-icons/fa";
import { SiScikitlearn } from "react-icons/si";

function Projects() {
  const projects = [
    {
      title: "Heart Disease Detection System",
      image: "/heart.jpg",
      icon: <SiScikitlearn />,
      tech: [
        "Machine Learning",
        "Python",
        "Decision Tree",
        "Random Forest",
      ],
      description:
        "Developed a machine learning model to predict heart disease risk using patient health data. Implemented Decision Tree and Random Forest algorithms to improve prediction accuracy.",

      github: "#",
      live: "#",
    },

    {
      title: "FoodieExpress",
      image: "/food.png",
      icon: <FaReact />,
      tech: [
        "React.js",
        "HTML",
        "CSS",
        "JavaScript",
      ],
      description:
        "Designed and developed a responsive food ordering website using React. Built reusable components for menu display, cart management, and user-friendly navigation.",

      github: "#",
      live: "#",
    },
  ];

  return (
    <section
      id="projects"
      className="bg-slate-900 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center">
          My Projects
        </h2>

        <div className="w-28 h-1 bg-yellow-400 mx-auto mt-4 mb-16 rounded-full"></div>

        <div className="grid lg:grid-cols-2 gap-10">

          {projects.map((project, index) => (

            <div
              key={index}
              className="bg-slate-800 rounded-3xl overflow-hidden shadow-xl hover:-translate-y-3 hover:shadow-yellow-500/20 transition duration-300"
            >

              <img
                src={project.image}
                alt={project.title}
                className="w-full h-64 object-cover"
              />

              <div className="p-8">

                <div className="flex items-center gap-3">

                  <span className="text-yellow-400 text-3xl">
                    {project.icon}
                  </span>

                  <h3 className="text-3xl font-bold">
                    {project.title}
                  </h3>

                </div>

                <p className="mt-6 text-gray-300 leading-8">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3 mt-8">

                  {project.tech.map((tech, i) => (

                    <span
                      key={i}
                      className="bg-yellow-400 text-black px-4 py-2 rounded-full text-sm font-semibold"
                    >
                      {tech}
                    </span>

                  ))}

                </div>

                <div className="flex gap-5 mt-10">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 px-5 py-3 rounded-xl"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 bg-yellow-400 text-black hover:bg-yellow-300 px-5 py-3 rounded-xl font-semibold"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;