"use client";
import React, { useEffect, useRef, useState } from "react";
import { BiLogoHtml5 } from "react-icons/bi";
import { FaReact } from "react-icons/fa";
import { RiAngularjsLine, RiNextjsLine } from "react-icons/ri";
import { SiAltiumdesigner } from "react-icons/si";
import { TbBrandJavascript } from "react-icons/tb";
import VANTA from "vanta/dist/vanta.dots.min";
import * as THREE from "three";
import { motion } from "framer-motion";

interface VantaInstance {
  destroy: () => void;
}

function MySkills() {
  const [vantaEffect, setVantaEffect] = useState<VantaInstance | null>(null);
  const vantaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!vantaEffect && vantaRef.current) {
      const effect = VANTA({
        el: vantaRef.current,
        THREE: THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        scale: 1.0,
        scaleMobile: 1.0,
        backgroundColor: 0x050505, // Deep Black
        color: 0xFFB703, // Yellow
        showLines: false,
        size: 3.0,
        spacing: 30.0,
      }) as VantaInstance;
      setVantaEffect(effect);
    }

    return () => {
      if (vantaEffect) {
        vantaEffect.destroy();
        setVantaEffect(null);
      }
    };
  }, [vantaEffect]);

  const skills = [
    { icon: <RiAngularjsLine />, name: "Angular" },
    { icon: <FaReact />, name: "React" },
    { icon: <RiNextjsLine />, name: "Next.js" },
    { icon: <TbBrandJavascript />, name: "JavaScript" },
    { icon: <BiLogoHtml5 />, name: "HTML5" },
    { icon: <SiAltiumdesigner />, name: "CSS/Tailwind" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } },
  };

  return (
    <div
      ref={vantaRef}
      className="relative min-h-screen w-full flex items-center bg-[#050505] overflow-hidden"
    >
      {/* Overlay gradient */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#050505] via-transparent to-[#050505] z-1"></div>

      <div className="relative z-10 p-8 w-full max-w-7xl mx-auto">
        
        <div className="text-center mb-16">
          <span className="font-black uppercase tracking-widest text-secondary text-sm mb-4 block">
            Capabilities
          </span>
          <h2 className="text-5xl md:text-7xl font-black mb-6 text-white uppercase tracking-tighter leading-none">
            Tech <span className="text-primary">Stack</span>
          </h2>
          <p className="text-lg text-foreground/50 max-w-2xl mx-auto font-light">
            A curated list of technologies I master to deliver high-performance digital products.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-card/50 backdrop-blur-md p-8 rounded-none border border-border/30 hover:border-primary/50 transition-all duration-500 group cursor-pointer flex flex-col items-center justify-center gap-4 hover:shadow-[0_0_30px_rgba(255,183,3,0.05)] h-40"
            >
              <div className="text-5xl text-white group-hover:text-primary group-hover:scale-110 transition-all duration-500">
                {skill.icon}
              </div>
              <h3 className="text-xs font-black uppercase tracking-widest text-center text-foreground/50 group-hover:text-white transition-colors duration-500">
                {skill.name}
              </h3>
              
              {/* Futuristic scan line effect on hover */}
              <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 group-hover:animate-pulse"></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default MySkills;
