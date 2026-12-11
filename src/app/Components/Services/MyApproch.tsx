"use client";
import React from "react";
import { motion } from "framer-motion";
import { FaLightbulb, FaCheckCircle } from "react-icons/fa";

function MyApproch() {
  const chooseMeItems = [
    {
      emoji: "💡",
      text: "Creative Problem Solver with Meticulous Attention to Detail",
    },
    {
      emoji: "🚀",
      text: "Agile Learner, Constantly Evolving with Emerging Technologies",
    },
    {
      emoji: "🌟",
      text: "Dedicated to Delivering Exceptional Quality and Timely Solutions",
    },
  ];

  return (
    <div
      className="min-h-screen py-32 bg-[#050505] text-foreground flex items-center overflow-hidden"
      id="approach"
    >
      <div className="max-w-5xl mx-auto px-6 md:px-10 w-full">
        
        <div className="text-center mb-16">
          <span className="font-black uppercase tracking-widest text-primary text-sm mb-4 block">
            Philosophy
          </span>
          <h2 className="text-5xl md:text-7xl font-black mb-6 text-white uppercase tracking-tighter leading-none">
            My <span className="text-secondary">Approach</span>
          </h2>
          <p className="text-lg text-foreground/50 max-w-2xl mx-auto font-light">
            How I blend technical precision with creative vision to deliver high-performance products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* My Approach Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="bg-card p-8 rounded-none border border-border/50 hover:border-primary/50 transition-all duration-500 group cursor-pointer hover:shadow-[0_0_30px_rgba(255,183,3,0.05)]"
          >
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 flex items-center justify-center bg-white/[0.02] border border-white/[0.05] text-primary text-xl group-hover:scale-110 transition-transform duration-300">
                <FaLightbulb />
              </div>
              <h3 className="text-xl font-bold text-white ml-4 uppercase tracking-wide">
                My Philosophy
              </h3>
            </div>
            <p className="text-foreground/60 font-light leading-relaxed">
              I craft code like an artist, blending technical precision with
              creative vision. My philosophy centers on developing clean,
              maintainable solutions that not only solve problems but also delight
              users. I transform complex challenges into elegant, scalable
              applications that push the boundaries of web development.
            </p>
          </motion.div>

          {/* Why Choose Me Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="bg-card p-8 rounded-none border border-border/50 hover:border-secondary/50 transition-all duration-500 group cursor-pointer hover:shadow-[0_0_30px_rgba(251,133,0,0.05)]"
          >
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 flex items-center justify-center bg-white/[0.02] border border-white/[0.05] text-secondary text-xl group-hover:scale-110 transition-transform duration-300">
                <FaCheckCircle />
              </div>
              <h3 className="text-xl font-bold text-white ml-4 uppercase tracking-wide">
                Why Choose Me?
              </h3>
            </div>
            
            <div className="space-y-4">
              {chooseMeItems.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center p-4 bg-background/50 border border-border/30 rounded-none 
                    transition duration-300 ease-in-out 
                    hover:border-secondary/50 
                    hover:translate-x-2"
                >
                  <span className="mr-4 text-xl">{item.emoji}</span>
                  <span className="text-foreground/70 text-sm font-light">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}

export default MyApproch;
