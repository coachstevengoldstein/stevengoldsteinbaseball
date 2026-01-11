
import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Handle scroll effect for navbar background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);
  const navLinks = [{
    name: 'HOME',
    path: '/'
  }, {
    name: 'ABOUT',
    path: '/about'
  }, {
    name: 'TRAINING',
    path: '/training'
  }, {
    name: 'BLOG',
    path: '/blog'
  }, {
    name: 'CONTACT',
    path: '/contact'
  }];
  const handleBackdropClick = e => {
    if (e.target === e.currentTarget) {
      setIsOpen(false);
    }
  };
  return <>
      <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${scrolled || isOpen ? 'bg-[#0A1628] py-4 shadow-lg' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center relative z-[101]">
          <NavLink to="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
            <div className="w-10 h-10 bg-gradient-to-br from-[#C9A961] to-[#B8965C] rounded-full flex items-center justify-center shadow-lg">
              <span className="text-[#0A1628] font-black text-lg">CS</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white font-black text-lg tracking-tighter leading-none">COACH STEVE</span>
              <span className="text-[#4FC3F7] text-[10px] font-bold tracking-widest leading-none"></span>
            </div>
          </NavLink>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => <NavLink key={link.name} to={link.path} className={({
            isActive
          }) => `text-sm font-bold tracking-wider hover:text-[#C9A961] transition-colors relative group ${isActive ? 'text-[#C9A961]' : 'text-white'}`}>
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#C9A961] transition-all duration-300 group-hover:w-full"></span>
              </NavLink>)}
            <NavLink to="/contact" className="bg-gradient-to-r from-[#C9A961] to-[#B8965C] text-[#0A1628] px-5 py-2 rounded font-black text-xs tracking-wider hover:scale-105 transition-transform shadow-lg uppercase">
              BOOK YOUR ASSESSMENT
            </NavLink>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white p-2 hover:bg-white/10 rounded-full transition-colors relative z-[102]" aria-label={isOpen ? "Close menu" : "Open menu"}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay - Full Screen */}
      <AnimatePresence>
        {isOpen && <motion.div initial={{
        opacity: 0,
        x: '100%'
      }} animate={{
        opacity: 1,
        x: 0
      }} exit={{
        opacity: 0,
        x: '100%'
      }} transition={{
        type: "spring",
        stiffness: 300,
        damping: 30
      }} className="fixed inset-0 bg-[#0A1628] z-[90] md:hidden overflow-y-auto" onClick={handleBackdropClick} style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        height: '100dvh',
        width: '100vw'
      }}>
            <div className="flex flex-col items-center justify-center min-h-screen gap-8 p-6 pb-20 pt-24">
              {navLinks.map(link => <NavLink key={link.name} to={link.path} onClick={() => setIsOpen(false)} className={({
            isActive
          }) => `text-3xl font-black tracking-tight transition-colors hover:text-[#C9A961] ${isActive ? 'text-[#C9A961]' : 'text-white'}`}>
                  {link.name}
                </NavLink>)}
              <NavLink to="/contact" onClick={() => setIsOpen(false)} className="mt-6 bg-gradient-to-r from-[#C9A961] to-[#B8965C] text-[#0A1628] px-8 py-4 rounded-lg font-black text-lg tracking-wider hover:scale-105 transition-transform uppercase text-center w-full max-w-xs shadow-xl">
                BOOK YOUR ASSESSMENT
              </NavLink>
            </div>
          </motion.div>}
      </AnimatePresence>
    </>;
};
export default Navigation;
