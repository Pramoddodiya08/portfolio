"use client";
import React, { useEffect, useRef } from "react";
import {
  FaCode,
  FaLaptop,
  FaRegComments,
  FaShoppingCart,
  FaServer,
  FaCogs,
} from "react-icons/fa";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function Services() {
  const services = [
    {
      icon: <FaCode />,
      title: "Web Development",
      description: "High-end website development with focus on performance, SEO, and luxury aesthetics.",
    },
    {
      icon: <FaLaptop />,
      title: "SPA Development",
      description: "Fast, interactive Single Page Applications built with React and Next.js.",
    },
    {
      icon: <FaCogs />,
      title: "UI Components",
      description: "Custom, reusable component libraries with advanced animations and design tokens.",
    },
    {
      icon: <FaRegComments />,
      title: "Consulting",
      description: "Expert advice on frontend architecture, performance optimization, and code quality.",
    },
    {
      icon: <FaServer />,
      title: "SSR Solutions",
      description: "Server-side rendered applications for optimal speed and search engine visibility.",
    },
    {
      icon: <FaShoppingCart />,
      title: "E-commerce",
      description: "Scalable online stores with seamless user flows and high conversion optimization.",
    },
  ];

  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !cardsRef.current) return;

    const cards = cardsRef.current.children;

    // GSAP ScrollTrigger Animation
    gsap.fromTo(
      cards,
      { opacity: 0, y: 50, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div id="service-section" ref={sectionRef} className="bg-[#050505] py-32 min-h-screen flex items-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10 w-full">
        
        <div className="text-center mb-20">
          <span className="font-black uppercase tracking-widest text-primary text-sm mb-4 block">
            Offerings
          </span>
          <h2 className="text-5xl md:text-7xl font-black mb-6 text-white uppercase tracking-tighter leading-none">
            Premium <span className="text-secondary">Services</span>
          </h2>
          <p className="text-lg text-foreground/50 max-w-2xl mx-auto font-light">
            Delivering high-performance digital solutions with a focus on luxury design and motion.
          </p>
        </div>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-card p-8 rounded-none border border-border/50 hover:border-secondary/50 transition-all duration-500 group cursor-pointer hover:shadow-[0_0_30px_rgba(251,133,0,0.05)] flex flex-col h-full"
            >
              <div className="mb-6 text-3xl text-primary group-hover:scale-110 transition-transform duration-300 w-12 h-12 flex items-center justify-center bg-white/[0.02] border border-white/[0.05]">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 uppercase tracking-wide">
                {service.title}
              </h3>
              <p className="text-foreground/50 text-sm font-light leading-relaxed flex-grow">
                {service.description}
              </p>
              
              {/* Subtle accent corner */}
              <div className="absolute top-0 right-0 w-0 h-0 border-t-2 border-r-2 border-transparent group-hover:border-primary transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Services;
