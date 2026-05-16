"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FaExternalLinkAlt } from "react-icons/fa";

const Projects = () => {
  const projectList = [
    {
      title: "BlitzAR",
      description: "AR solutions for business and marketing. Providing a powerful way for businesses to create more engaging and interactive experiences for their customers.",
      tech: ["AngularJS", "AR", "Bootstrap"],
      link: "https://blitzar.app/",
      image: "/projects/blitzar.png",
    },
    {
      title: "ShareKayak",
      description: "Effortless self-service rentals for Kayaks, SUPs, & Bikes. Book, unlock & enjoy your adventure anytime.",
      tech: ["React", "Next.js", "UI/UX"],
      link: "https://sharekayak.com/en",
      image: "/projects/sharekayak.png",
    },
    {
      title: "Xipp.AI",
      description: "AI-Powered Hiring for Recruiters & Job Seekers. Delivers smarter hires and zero admin hassle with instant CV insights.",
      tech: ["React", "Next.js", "AI", "Tailwind"],
      link: "https://xipp.ai/en",
      image: "/projects/xippai.png",
    },
  ];

  return (
    <div id="projects" className="bg-[#050505] py-32 min-h-screen flex items-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10 w-full">
        
        <div className="text-center mb-20">
          <span className="font-black uppercase tracking-widest text-primary text-sm mb-4 block">
            Portfolio
          </span>
          <h2 className="text-5xl md:text-7xl font-black mb-6 text-white uppercase tracking-tighter leading-none">
            Featured <span className="text-secondary">Projects</span>
          </h2>
          <p className="text-lg text-foreground/50 max-w-2xl mx-auto font-light">
            A showcase of high-performance web applications built with cutting-edge technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {projectList.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="bg-card border border-border/50 hover:border-primary/50 transition-all duration-500 group cursor-pointer overflow-hidden flex flex-col h-full"
            >
              {/* Image Container */}
              <div className="relative h-64 w-full overflow-hidden bg-black">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700 opacity-70 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#050505]/80"></div>
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-black text-white mb-3 uppercase tracking-wide">
                  {project.title}
                </h3>
                <p className="text-foreground/50 text-sm font-light leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs uppercase font-black tracking-wider text-primary bg-primary/5 px-3 py-1 border border-primary/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Link */}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/70 group-hover:text-primary transition-colors duration-300 font-bold uppercase text-xs tracking-widest"
                >
                  Visit Project <FaExternalLinkAlt size={10} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
