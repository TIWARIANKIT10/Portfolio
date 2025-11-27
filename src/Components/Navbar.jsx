import React from 'react';
import { motion } from 'framer-motion';
import logo from '../assets/react.svg'; // Ensure this path is correct
import AnchorLink from 'react-anchor-link-smooth-scroll';

const Navbar = () => {
  // Navigation Links Data
  const navItems = [
    { href: "#home", text: "Home", color: "hover:bg-cyan-400" },
    { href: "#about", text: "About Me", color: "hover:bg-pink-400" },
    { href: "#service", text: "Services", color: "hover:bg-yellow-400" },
    { href: "#portfolio", text: "Portfolio", color: "hover:bg-green-400" },
    { href: "#contact", text: "Contact", color: "hover:bg-purple-400" }
  ];

  // --- Variants ---
  const navbarVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { type: "spring", stiffness: 120, damping: 20, staggerChildren: 0.1 }
    }
  };

  const linkVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 }
  };

  return (
    <div className="flex justify-center w-full pt-8 px-4 z-50 relative">
      <motion.nav
        variants={navbarVariants}
        initial="hidden"
        animate="visible"
        className="flex justify-between items-center w-full max-w-6xl bg-white border-4 border-black rounded-2xl px-6 py-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
      >
        {/* --- LOGO SECTION --- */}
        <motion.div
          className="relative cursor-pointer"
          whileHover={{ scale: 1.1, rotate: -5 }}
          whileTap={{ scale: 0.9 }}
        >
          {/* Logo Background Shape */}
          <div className="absolute inset-0 bg-yellow-400 rounded-full border-2 border-black -z-10 translate-x-1 translate-y-1" />
          
          <div className="bg-white border-2 border-black rounded-full p-2 relative z-10">
            <motion.img 
              src={logo} 
              alt="logo" 
              className="w-10 h-10"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
          </div>
        </motion.div>

        {/* --- DESKTOP MENU --- */}
        <ul className="hidden md:flex items-center gap-2">
          {navItems.map((item) => (
            <motion.li key={item.text} variants={linkVariants}>
              <AnchorLink
                href={item.href}
                offset={80} // Adjust based on navbar height
                className={`
                  relative block px-5 py-2 font-black text-sm uppercase tracking-wider text-black border-2 border-transparent rounded-lg transition-all duration-200
                  ${item.color} hover:border-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1
                `}
              >
                {item.text}
              </AnchorLink>
            </motion.li>
          ))}
        </ul>

        {/* --- CTA BUTTON --- */}
        <motion.div
          variants={linkVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95, x: 4, y: 4, boxShadow: "0px 0px 0px 0px rgba(0,0,0,1)" }}
          className="relative group"
        >
            <AnchorLink 
                href='#contact' 
                offset={50}
            >
                {/* Hard Shadow Element (Static) */}
                <div className="absolute inset-0 bg-black rounded-lg translate-x-1 translate-y-1" />
                
                {/* Button Face */}
                <div className="relative bg-gradient-to-r from-purple-500 to-pink-500 border-2 border-black text-white font-bold py-2 px-6 rounded-lg uppercase tracking-widest z-10 flex items-center gap-2 transition-transform">
                    <span>Let's Talk</span>
                    <motion.span 
                        animate={{ x: [0, 5, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                    🚀
                    </motion.span>
                </div>
            </AnchorLink>
        </motion.div>

        {/* Mobile Menu Icon (Placeholder for responsiveness) */}
        <div className="md:hidden">
            <motion.button 
                whileTap={{ scale: 0.9 }}
                className="p-2 border-2 border-black bg-yellow-400 rounded shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            >
                <div className="w-6 h-1 bg-black mb-1"></div>
                <div className="w-6 h-1 bg-black mb-1"></div>
                <div className="w-6 h-1 bg-black"></div>
            </motion.button>
        </div>

      </motion.nav>
    </div>
  )
}

export default Navbar