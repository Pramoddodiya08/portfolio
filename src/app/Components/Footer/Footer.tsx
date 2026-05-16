import React from "react";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-[#020202] text-foreground py-12 border-t border-white/[0.03]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-6 md:px-10 gap-6">
        <div className="text-xl font-black uppercase tracking-widest text-white">
          <span className="text-primary">P</span>D<span className="text-secondary">.</span>
        </div>
        
        <p className="text-xs uppercase tracking-wider text-foreground/30 font-medium">
          © {new Date().getFullYear()} All Rights Reserved.
        </p>
        
        <div className="flex space-x-6">
          <a href="#" aria-label="Facebook" className="text-foreground/30 hover:text-primary transition-colors duration-300">
            <FaFacebook size={18} />
          </a>
          <a href="#" aria-label="Instagram" className="text-foreground/30 hover:text-primary transition-colors duration-300">
            <FaInstagram size={18} />
          </a>
          <a href="#" aria-label="LinkedIn" className="text-foreground/30 hover:text-primary transition-colors duration-300">
            <FaLinkedin size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
