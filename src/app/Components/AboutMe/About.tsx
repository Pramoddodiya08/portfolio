"use client";
import React from "react";
import { FaCode, FaLaptop, FaPaintBrush, FaGitAlt } from "react-icons/fa";
import { motion } from "framer-motion";

function About() {
  const technicalExpertise = [
    {
      icon: <FaCode />,
      title: "Frameworks",
      description: "Angular, React, Next.js",
    },
    {
      icon: <FaLaptop />,
      title: "Core Tech",
      description: "HTML5, CSS3, JavaScript (ES6+)",
    },
    {
      icon: <FaPaintBrush />,
      title: "Styling",
      description: "Tailwind CSS, SCSS, UI/UX Design",
    },
    {
      icon: <FaGitAlt />,
      title: "Workflow",
      description: "Git, GitHub, CI/CD, Agile",
    },
  ];

  return (
    <div
      className="min-h-screen py-32 bg-[#050505] text-foreground flex items-center overflow-hidden"
      id="aboutMe"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column - Big Text & Story */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <span className="font-black uppercase tracking-widest text-primary text-sm mb-4 block">
              Background
            </span>
            <h2 className="text-5xl md:text-7xl font-black mb-8 text-white uppercase tracking-tighter leading-none">
              About <span className="text-secondary">Me</span>
            </h2>
            <p className="text-lg md:text-xl font-light leading-relaxed text-foreground/70 mb-6">
              I am a passionate Front-End Developer specializing in building immersive, high-performance web experiences. My approach blends technical precision with a strong eye for luxury aesthetics.
            </p>
            <p className="text-base text-foreground/50 leading-relaxed max-w-2xl mb-10">
              I don&apos;t just write code; I design systems and interactions that leave a lasting impression. With expertise in modern frameworks like React and Next.js, I turn complex requirements into seamless, pixel-perfect reality.
            </p>
            
            {/* Stats or Mini Grid */}
            <div className="grid grid-cols-2 gap-6 border-t border-white/10 pt-8">
              <div>
                <span className="block text-4xl font-black text-primary mb-2">4+</span>
                <span className="text-xs uppercase tracking-wider text-foreground/50">Years Experience</span>
              </div>
              <div>
                <span className="block text-4xl font-black text-secondary mb-2">50+</span>
                <span className="text-xs uppercase tracking-wider text-foreground/50">Projects Delivered</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Creative Element / Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {technicalExpertise.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`bg-card p-6 rounded-none border border-border/50 hover:border-primary/50 transition-all duration-500 group cursor-pointer ${
                  index % 2 === 1 ? "sm:translate-y-6" : ""
                }`}
              >
                <div className="mb-4 text-3xl text-secondary group-hover:text-primary group-hover:scale-110 transition-all duration-300">
                  {item.icon}
                </div>
                <h4 className="text-lg font-bold text-white mb-2 uppercase tracking-wide">
                  {item.title}
                </h4>
                <p className="text-foreground/50 text-sm">{item.description}</p>
                
                {/* Subtle line effect */}
                <div className="w-0 h-0.5 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-500 mt-4"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
