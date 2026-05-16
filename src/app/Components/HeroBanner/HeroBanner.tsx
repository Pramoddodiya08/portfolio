"use client";
import React, { useState, useEffect, useRef } from "react";
import BIRDS from "vanta/dist/vanta.birds.min";
import * as THREE from "three";
import { motion } from "framer-motion";

interface VantaInstance {
  destroy: () => void;
}

const HeroBanner: React.FC = () => {
  const [vantaEffect, setVantaEffect] = useState<VantaInstance | null>(null);
  const vantaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!vantaEffect && vantaRef.current) {
      const effect = BIRDS({
        el: vantaRef.current,
        THREE: THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 600.0,
        minWidth: 600.0,
        colorMode: "lerp",
        birdSize: 0.8,
        scale: 1.0,
        scaleMobile: 1.0,
        separation: 50.0,
        alignment: 50.0,
        cohesion: 20.0,
        color1: "#FFB703", // Yellow
        color2: "#FB8500", // Orange
        backgroundColor: 0x050505, // Deep Black
      });
      setVantaEffect(effect);
    }
    return () => {
      if (vantaEffect) {
        vantaEffect.destroy();
      }
    };
  }, [vantaEffect]);

  const titleWords = "I'm a Developer".split(" ");

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#050505]">
      <div
        ref={vantaRef}
        className="absolute top-0 left-0 w-full h-full z-0"
      ></div>
      
      {/* Cinematic Vignette */}
      <div className="absolute top-0 left-0 w-full h-full z-1 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.8)]"></div>
      
      {/* Overlay gradient */}
      <div className="absolute top-0 left-0 w-full h-full z-1 bg-gradient-to-b from-transparent via-black/20 to-[#050505]"></div>

      <div className="relative z-10 text-center px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4"
        >
          <span className="font-black tracking-[0.3em] uppercase text-xs md:text-sm text-primary bg-primary/10 px-4 py-2 rounded-none border border-primary/20">
            Available for Hire
          </span>
        </motion.div>
        
        <h1 className="text-4xl sm:text-5xl md:text-8xl font-black mb-6 text-white uppercase tracking-tighter leading-none">
          {titleWords.map((word, i) => (
            <motion.span
              key={i}
              className="inline-block mr-4 last:mr-0"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              {word === "Developer" ? (
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-primary bg-300% animate-gradient">
                  {word}
                </span>
              ) : (
                word
              )}
            </motion.span>
          ))}
        </h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-base md:text-xl font-light leading-relaxed text-foreground/60 max-w-3xl mx-auto mb-10"
        >
          Crafting high-performance digital experiences that merge luxury aesthetics with cutting-edge technology.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#contact-section"
            className="group relative inline-block bg-primary text-black font-bold px-10 py-4 rounded-none overflow-hidden transition-all duration-300 shadow-[0_0_15px_rgba(255,183,3,0.3)] hover:shadow-[0_0_25px_rgba(255,183,3,0.6)]"
          >
            <span className="relative z-10">Explore Work</span>
            <span className="absolute top-0 left-0 w-0 h-full bg-white transition-all duration-300 group-hover:w-full z-0"></span>
          </a>
          
          <a
            href="#aboutMe"
            className="group inline-block bg-transparent text-white font-bold px-10 py-4 rounded-none border border-white/20 hover:border-primary transition-all duration-300"
          >
            About Me
          </a>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 hidden md:flex flex-col items-center"
      >
        <span className="text-white/30 text-xs uppercase tracking-widest mb-2 font-medium">Scroll</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-white/30 to-transparent"></div>
      </motion.div>
    </div>
  );
};

export default HeroBanner;
