import React, { useState } from "react";
import {
  FaBars,
  FaTimes,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "About", link: "#about" },
    { name: "Skills", link: "#skills" },
    { name: "Projects", link: "#projects" },
    { name: "Contact", link: "#contact" },
  ];

  return (
    <>
      {/* Navbar */}

      <header className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 backdrop-blur-md shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

          <h1 className="text-3xl font-bold text-yellow-400 cursor-pointer">
            Priyanka.
          </h1>

          {/* Desktop Menu */}

          <ul className="hidden md:flex gap-10 text-white font-medium">

            {navLinks.map((item) => (
              <li key={item.name}>
                <a
                  href={item.link}
                  className="hover:text-yellow-400 duration-300"
                >
                  {item.name}
                </a>
              </li>
            ))}

          </ul>

          {/* Mobile */}

          <div
            className="md:hidden text-white text-2xl cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-slate-900">

            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.link}
                onClick={() => setMenuOpen(false)}
                className="block px-8 py-4 text-white hover:bg-slate-800"
              >
                {item.name}
              </a>
            ))}

          </div>
        )}
      </header>

      {/* Hero */}

      <section className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 flex items-center">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 px-8">

          {/* Left */}

          <div className="flex flex-col justify-center">

            <p className="text-yellow-400 text-xl mb-4">
              Hello, I'm
            </p>

            <h1 className="text-6xl font-bold text-white leading-tight">

              Priyanka
              <span className="text-yellow-400">
                {" "}
                Chaudhary
              </span>

            </h1>

            <h2 className="mt-6 text-2xl text-gray-300">

              MCA Student • Frontend Developer • Java Programmer

            </h2>

            <p className="mt-8 text-gray-400 leading-8 text-lg">

              Passionate about creating beautiful,
              responsive websites and solving
              real-world problems using Java,
              React and modern web technologies.

            </p>

            <div className="mt-10 flex gap-5">

              <a
                href="#projects"
                className="bg-yellow-400 hover:bg-yellow-300 text-black px-8 py-4 rounded-xl font-bold"
              >
                View Projects
              </a>

              <a
                href="/resume.pdf"
                className="border-2 border-yellow-400 text-yellow-400 px-8 py-4 rounded-xl hover:bg-yellow-400 hover:text-black duration-300"
              >
                Download CV
              </a>

            </div>

            {/* Social */}

            <div className="flex gap-6 mt-12 text-3xl text-white">

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin className="hover:text-blue-500 duration-300" />
              </a>

              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub className="hover:text-yellow-400 duration-300" />
              </a>

              <a
                href="https://leetcode.com/"
                target="_blank"
                rel="noreferrer"
              >
                <SiLeetcode className="hover:text-orange-500 duration-300" />
              </a>

            </div>

          </div>

          {/* Right */}

          <div className="flex justify-center items-center">

            <div className="relative">

              <div className="absolute inset-0 rounded-full bg-yellow-400 blur-3xl opacity-20"></div>

              <img
                src="/profile.png"
                alt="Profile"
                className="relative w-[420px] h-[420px] object-cover rounded-full border-8 border-yellow-400 shadow-2xl"
              />

            </div>

          </div>

        </div>

      </section>
    </>
  );
}

export default Header;