"use client";
import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const Cursor = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Fast spring for the inner dot
  const fastSpringConfig = { damping: 15, stiffness: 400 };
  const fastX = useSpring(mouseX, fastSpringConfig);
  const fastY = useSpring(mouseY, fastSpringConfig);

  // Slow spring for the outer ring
  const slowSpringConfig = { damping: 25, stiffness: 150 };
  const slowX = useSpring(mouseX, slowSpringConfig);
  const slowY = useSpring(mouseY, slowSpringConfig);

  // Even slower spring for the glow
  const glowSpringConfig = { damping: 35, stiffness: 80 };
  const glowX = useSpring(mouseX, glowSpringConfig);
  const glowY = useSpring(mouseY, glowSpringConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("button") ||
        target.closest("a") ||
        target.classList.contains("cursor-pointer")
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [isVisible, mouseX, mouseY]);

  if (typeof window === "undefined") return null;

  return (
    <>
      {/* Glow Effect */}
      <motion.div
        className={`pointer-events-none fixed top-0 left-0 w-40 h-40 rounded-full z-[9997] ${isVisible ? "opacity-100" : "opacity-0"} transition-opacity duration-300`}
        style={{
          x: glowX,
          y: glowY,
          translateX: "-50%",
          translateY: "-50%",
          background: "radial-gradient(circle, rgba(251, 133, 0, 0.2) 0%, rgba(255, 183, 3, 0) 70%)",
        }}
        animate={{
          scale: isHovered ? 1.5 : 1,
        }}
      />

      {/* Outer Ring */}
      <motion.div
        className={`pointer-events-none fixed top-0 left-0 w-12 h-12 border-2 border-[#FB8500] rounded-full z-[9998] ${isVisible ? "opacity-100" : "opacity-0"} transition-opacity duration-300`}
        style={{
          x: slowX,
          y: slowY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isClicked ? 0.8 : isHovered ? 1.5 : 1,
          borderColor: isHovered ? "#FFB703" : "#FB8500",
          boxShadow: isHovered ? "0 0 15px #FFB703" : "0 0 0px #FB8500",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      />

      {/* Inner Dot */}
      <motion.div
        className={`pointer-events-none fixed top-0 left-0 w-3 h-3 bg-[#FFB703] rounded-full z-[9999] ${isVisible ? "opacity-100" : "opacity-0"} transition-opacity duration-300`}
        style={{
          x: fastX,
          y: fastY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isClicked ? 1.5 : isHovered ? 0.5 : 1,
          backgroundColor: isClicked ? "#FB8500" : "#FFB703",
        }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
      />
    </>
  );
};

export default Cursor;
