import React from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaLinkedin,
  FaGithub,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center">
          Contact Me
        </h2>

        <div className="w-28 h-1 bg-yellow-400 mx-auto mt-4 mb-16 rounded-full"></div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left */}

          <div>

            <h3 className="text-3xl font-bold mb-8">
              Let's Connect 👋
            </h3>

            <p className="text-gray-300 leading-8 text-lg">
              I'm always open to internship opportunities,
              collaborations and exciting projects.
              Feel free to reach out.
            </p>

            <div className="space-y-6 mt-10">

              <div className="flex items-center gap-5">

                <div className="bg-yellow-400 p-4 rounded-full text-black">
                  <FaEnvelope />
                </div>

                <div>
                  <p className="text-gray-400">Email</p>
                  <p>priyankachaudhary09112004@gmail.com</p>
                </div>

              </div>

              <div className="flex items-center gap-5">

                <div className="bg-yellow-400 p-4 rounded-full text-black">
                  <FaPhoneAlt />
                </div>

                <div>
                  <p className="text-gray-400">Phone</p>
                  <p>+91 8865854784</p>
                </div>

              </div>

              <div className="flex items-center gap-5">

                <div className="bg-yellow-400 p-4 rounded-full text-black">
                  <FaMapMarkerAlt />
                </div>

                <div>
                  <p className="text-gray-400">Location</p>
                  <p>Greater Noida, India</p>
                </div>

              </div>

            </div>

            {/* Social */}

            <div className="flex gap-6 mt-12 text-3xl">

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

          {/* Right */}

          <div className="bg-slate-900 p-8 rounded-3xl">

            <form className="space-y-6">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-4 rounded-xl bg-slate-800 outline-none"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-4 rounded-xl bg-slate-800 outline-none"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full p-4 rounded-xl bg-slate-800 outline-none"
              />

              <textarea
                rows="6"
                placeholder="Your Message"
                className="w-full p-4 rounded-xl bg-slate-800 outline-none"
              ></textarea>

              <button
                className="bg-yellow-400 text-black font-bold px-8 py-4 rounded-xl hover:bg-yellow-300"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;