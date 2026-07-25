import React from "react";
import {
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-10">

      <div className="max-w-7xl mx-auto px-6">

        <div className="flex flex-col md:flex-row justify-between items-center">

          <div>

            <h2 className="text-3xl font-bold text-yellow-400">
              Priyanka.
            </h2>

            <p className="text-gray-400 mt-2">
              Frontend Developer • Java Programmer • MCA Student
            </p>

          </div>

          <div className="flex gap-6 text-2xl mt-6 md:mt-0">

            <a
              href="https://www.linkedin.com/in/priyanka-chaudhary-9a2789268"
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-500"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-yellow-400"
            >
              <FaGithub />
            </a>

            <a
              href="https://leetcode.com/u/priyankach345/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-orange-500"
            >
              <SiLeetcode />
            </a>

          </div>

        </div>

        <hr className="my-8 border-slate-700" />

        <p className="text-center text-gray-400">
          © 2026 Priyanka Chaudhary | All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;