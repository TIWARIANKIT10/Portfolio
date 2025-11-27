import React from "react";
import { motion } from "framer-motion";
import profile from "../assets/profile.jpg";
import AnchorLink from "react-anchor-link-smooth-scroll";
import resume from "../assets/resume.pdf";

const Hero = () => {
  // --- Animation Variants ---
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const popUpVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { type: "spring", stiffness: 200, damping: 15 }
    }
  };

  const slideUpVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100 }
    }
  };

  return (
    <motion.div
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-yellow-50 selection:bg-black selection:text-white"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* --- BACKGROUND ELEMENTS --- */}
      
      {/* 1. Halftone Dot Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#000000_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-[0.15] pointer-events-none" />

      {/* 2. Abstract Geometric Shapes (Floating) */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 left-10 w-16 h-16 border-4 border-black bg-cyan-400 pointer-events-none hidden md:block shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
      />
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-10 w-20 h-20 rounded-full border-4 border-black bg-pink-400 pointer-events-none hidden md:block shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
      />

      {/* --- MAIN CONTENT --- */}
      
      {/* 1. Profile Image Section */}
      <motion.div 
        className="relative z-10 mb-8"
        variants={popUpVariants}
      >
        {/* Spinning Starburst Behind */}
        <motion.div 
          className="absolute -inset-6 bg-yellow-400 border-4 border-black z-0"
          style={{ clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)" }}
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Profile Picture */}
        <div className="relative z-10 w-48 h-48 md:w-56 md:h-56 rounded-full border-4 border-black overflow-hidden bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <img 
                src={profile} 
                alt="Ankit Tiwari" 
                className="w-full h-full object-cover"
            />
        </div>

        {/* Floating "Hello" Badge */}
        <motion.div 
            className="absolute -top-4 -right-4 bg-white border-4 border-black px-4 py-1 rounded-full z-20 font-black text-sm uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rotate-12"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
        >
            Hello! 👋
        </motion.div>
      </motion.div>

      {/* 2. Text Content */}
      <div className="z-10 text-center px-4 max-w-4xl">
        <motion.h2 
            variants={slideUpVariants} 
            className="text-xl md:text-2xl font-bold font-mono mb-2 bg-white inline-block px-2 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
        >
            FULL STACK DEVELOPER
        </motion.h2>

        <motion.h1 
            variants={slideUpVariants}
            className="text-5xl md:text-7xl font-black uppercase leading-none mb-6 relative"
        >
            <span className="relative z-10 text-black drop-shadow-sm">I'm Ankit</span>
            <br />
            <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 stroke-black stroke-2"
                  style={{ WebkitTextStroke: "2px black" }}>
                Tiwari
            </span>
            {/* Underline Squiggle */}
            <svg className="absolute w-48 md:w-64 h-6 bottom-0 left-1/2 -translate-x-1/2 -z-10 translate-y-4" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path d="M0 10 Q 25 20 50 10 T 100 10" fill="none" stroke="#facc15" strokeWidth="8" />
            </svg>
        </motion.h1>

        {/* Description Box */}
        <motion.div 
            variants={slideUpVariants}
            className="bg-white border-4 border-black p-6 rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] mx-auto max-w-2xl mb-10 relative"
        >
            <p className="text-lg md:text-xl font-bold text-gray-800 leading-relaxed font-sans">
                Based in <span className="text-pink-500 underline decoration-wavy">Pokhara, Nepal</span>. 
                Creating robust web applications with <span className="bg-yellow-300 px-1 border border-black rounded">1 year</span> of commercial experience.
            </p>
            
            {/* Corner Decorative Dots */}
            <div className="absolute top-2 left-2 w-2 h-2 bg-black rounded-full" />
            <div className="absolute top-2 right-2 w-2 h-2 bg-black rounded-full" />
            <div className="absolute bottom-2 left-2 w-2 h-2 bg-black rounded-full" />
            <div className="absolute bottom-2 right-2 w-2 h-2 bg-black rounded-full" />
        </motion.div>

        {/* 3. Buttons */}
        <motion.div 
            variants={slideUpVariants}
            className="flex flex-col md:flex-row gap-6 justify-center items-center"
        >
            {/* Primary Button */}
            <AnchorLink href="#contact" offset={50}>
                <motion.button 
                    whileHover={{ y: -4, boxShadow: "10px 10px 0px 0px rgba(0,0,0,1)" }}
                    whileTap={{ y: 4, x: 4, boxShadow: "0px 0px 0px 0px rgba(0,0,0,1)" }}
                    className="px-8 py-4 bg-pink-500 border-4 border-black rounded-lg font-black text-white text-lg uppercase tracking-wider shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all"
                >
                    Let's Talk
                </motion.button>
            </AnchorLink>

            {/* Secondary Button */}
            <motion.a 
                href={resume} 
                download="Ankit_Tiwari_Resume.pdf"
                whileHover={{ y: -4, boxShadow: "10px 10px 0px 0px rgba(0,0,0,1)" }}
                whileTap={{ y: 4, x: 4, boxShadow: "0px 0px 0px 0px rgba(0,0,0,1)" }}
                className="px-8 py-4 bg-cyan-400 border-4 border-black rounded-lg font-black text-black text-lg uppercase tracking-wider shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all flex items-center gap-2"
            >
                Resume
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 border-2 border-black rounded-full bg-white p-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
            </motion.a>
        </motion.div>
      </div>

    </motion.div>
  );
};

export default Hero;