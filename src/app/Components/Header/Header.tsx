"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  const handleSmoothScroll = (event: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    event.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-black/20 backdrop-blur-xl border-b border-white/[0.05] py-4"
          : "bg-transparent py-8"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-10">
        <div className="text-2xl font-black uppercase tracking-widest text-white cursor-pointer group">
          <span className="text-primary">P</span>
          <span>D</span>
          <span className="text-secondary">.</span>
        </div>

        <nav className="hidden md:flex gap-8 items-center">
          {[
            { name: "Home", id: "home" },
            { name: "About", id: "aboutMe" },
            { name: "Services", id: "service-section" },
            { name: "Contact", id: "contact-section" },
          ].map((item) => (
            <a
              key={item.name}
              href={`#${item.id}`}
              className="relative text-foreground/70 hover:text-white transition-colors duration-300 font-medium tracking-wide text-sm uppercase group"
              onClick={(e) => handleSmoothScroll(e, item.id)}
            >
              {item.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-300 shadow-[0_0_8px_rgba(255,183,3,0.8)]"></span>
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="#contact-section"
            className="px-6 py-2 bg-transparent border border-primary text-primary font-bold text-sm uppercase tracking-wider rounded-none hover:bg-primary hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(255,183,3,0.2)] hover:shadow-[0_0_25px_rgba(255,183,3,0.5)]"
          >
            Hire Me
          </a>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
