'use client';

import { motion } from 'framer-motion';

import {
  FaGithub,
  FaLinkedin,
  FaReact,
  FaPython,
  FaJava,
  FaDatabase,
} from 'react-icons/fa';

import {
  SiDjango,
  SiNextdotjs,
  SiMongodb,
  SiPostgresql,
  SiTailwindcss,
} from 'react-icons/si';

export default function Home() {
  const projects = [
    {
      title: 'AI Requirement to Test Case Generator',
      desc: 'AI-powered application that converts software requirements into structured test cases using NLP and Machine Learning.',
      tech: 'React.js • Django REST • MongoDB • NLP/ML',
    },
    {
      title: 'Deepfake Detection System',
      desc: 'Computer Vision web application that detects whether uploaded images are real or fake using pretrained deep learning models.',
      tech: 'React.js • Django • JWT • SQL • AI/ML',
    },
    {
      title: 'Vehicle Parking Slot Management',
      desc: 'Django-based parking management system with slot booking and real-time availability tracking.',
      tech: 'Django • SQL • HTML • CSS',
    },
  ];

  const skills = [
    {
      icon: <FaReact size={50} />,
      name: 'React.js',
    },
    {
      icon: <SiNextdotjs size={50} />,
      name: 'Next.js',
    },
    {
      icon: <SiDjango size={50} />,
      name: 'Django',
    },
    {
      icon: <FaPython size={50} />,
      name: 'Python',
    },
    {
      icon: <FaJava size={50} />,
      name: 'Java',
    },
    {
      icon: <FaDatabase size={50} />,
      name: 'SQL',
    },
    {
      icon: <SiMongodb size={50} />,
      name: 'MongoDB',
    },
    {
      icon: <SiPostgresql size={50} />,
      name: 'PostgreSQL',
    },
    {
      icon: <SiTailwindcss size={50} />,
      name: 'Tailwind CSS',
    },
  ];

  return (
    <main className="min-h-screen overflow-x-hidden">
      {/* HERO SECTION */}

      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
        <motion.h1
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="gradient-text text-6xl md:text-8xl font-extrabold drop-shadow-[0_0_35px_rgba(59,130,246,0.5)]"
        >
          ESHA ALI
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-8 text-xl md:text-2xl text-gray-300 max-w-3xl leading-10"
        >
          Full Stack Developer & AI Enthusiast building intelligent web
          applications using React, Django, Machine Learning, and REST APIs.
        </motion.p>

        <div className="flex gap-8 mt-10 text-5xl floating">
          <a
            href="https://github.com/esha8e"
            target="_blank"
            className="hover:text-blue-400 hover:scale-125 transition-all duration-300"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/esha-ali"
            target="_blank"
            className="hover:text-blue-400 hover:scale-125 transition-all duration-300"
          >
            <FaLinkedin />
          </a>
        </div>

        <a
          href="/resume.pdf"
          download
          className="btn-modern mt-12 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-blue-500/50 transition-all duration-500"
        >
          Download Resume
        </a>
      </section>

      {/* ABOUT */}

      <motion.section
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="px-6 md:px-20 py-24"
      >
        <div className="glass hover-card max-w-5xl mx-auto rounded-3xl p-10">
          <h2 className="text-5xl font-bold mb-8 gradient-text">
            About Me
          </h2>

          <p className="text-gray-300 text-lg leading-10">
            Motivated Full Stack Developer with experience in React,
            Next.js, Django, REST APIs, AI-powered applications,
            Machine Learning, and database management. Passionate
            about building scalable modern applications with clean UI
            and intelligent backend systems.
          </p>
        </div>
      </motion.section>

      {/* SKILLS */}

      <motion.section
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="px-6 md:px-20 py-24"
      >
        <h2 className="text-5xl font-bold text-center gradient-text mb-16">
          Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 max-w-7xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.08,
                y: -10,
              }}
              className="glass hover-card rounded-3xl p-8 flex flex-col items-center gap-5"
            >
              <div className="text-blue-400">
                {skill.icon}
              </div>

              <h3 className="text-xl font-semibold">
                {skill.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* PROJECTS */}

      <motion.section
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="px-6 md:px-20 py-24"
      >
        <h2 className="text-5xl font-bold text-center gradient-text mb-16">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.03,
                y: -10,
              }}
              className="glass hover-card rounded-3xl p-8"
            >
              <h3 className="text-3xl font-bold mb-6">
                {project.title}
              </h3>

              <p className="text-gray-300 leading-8 mb-6">
                {project.desc}
              </p>

              <p className="text-blue-400 font-medium">
                {project.tech}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* CONTACT */}

      <motion.section
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="px-6 md:px-20 py-24"
      >
        <div className="glass hover-card rounded-3xl p-12 max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold gradient-text mb-10">
            Contact
          </h2>

          <p className="text-gray-300 text-xl leading-10">
            Interested in collaborating, internships,
            freelance work, or discussing AI and Full Stack projects?
          </p>

          <div className="mt-10 space-y-4 text-xl">
            <p>📧 eshae8889@gmail.com</p>
            <p>📍 Trivandrum, Kerala</p>
          </div>

          <div className="flex justify-center gap-8 mt-10 text-5xl">
            <a
              href="https://github.com/esha8e"
              target="_blank"
              className="hover:text-blue-400 hover:scale-125 transition-all duration-300"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/esha-ali"
              target="_blank"
              className="hover:text-blue-400 hover:scale-125 transition-all duration-300"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>
      </motion.section>
    </main>
  );
}