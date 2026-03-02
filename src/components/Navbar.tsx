import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['HOME', 'SERVICES', 'ABOUT', 'WORKS', 'BLOGS', 'CONTACT'];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/90 backdrop-blur-xl shadow-lg py-4' : 'bg-transparent py-8'}`}
    >
      <div className="container flex justify-between items-center">
        <Link to="/" className="flex items-center group">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl font-black text-transparent bg-clip-text bg-rio-gradient group-hover:scale-110 transition-transform"
          >
            RIO
          </motion.span>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="ml-3 border-l-2 border-rio-purple/20 pl-3 leading-tight hidden sm:block"
          >
            <span className="block text-[12px] font-black tracking-[0.3em] text-rio-dark">INTERNATIONAL</span>
            <span className="block text-[12px] font-black tracking-[0.3em] text-rio-dark">DESIGN STUDIO</span>
          </motion.div>
        </Link>

        <ul className="flex space-x-12">
          {navLinks.map((item, idx) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * (idx + 1), duration: 0.5 }}
            >
              <Link
                to={item === 'HOME' ? '/' : `/${item.toLowerCase()}`}
                className="text-xs font-black text-rio-dark/70 hover:text-rio-purple-dark transition-all tracking-[0.15em] hover:scale-110 inline-block relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-rio-purple transition-all group-hover:w-full"></span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
};

export default Navbar;
