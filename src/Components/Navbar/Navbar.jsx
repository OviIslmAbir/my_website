import React, { useState, useEffect } from 'react';
import { Link as ScrollLink, animateScroll as scroll } from 'react-scroll'; 
import { motion, AnimatePresence } from 'framer-motion'; 
import { FaChevronUp } from 'react-icons/fa'; 

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [time, setTime] = useState('00:00:00 AM');

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Futuristic Clock
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      let hours = now.getHours();
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12 || 12;
      const mins = String(now.getMinutes()).padStart(2, '0');
      const secs = String(now.getSeconds()).padStart(2, '0');
      setTime(`${String(hours).padStart(2, '0')}:${mins}:${secs} ${ampm}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const menuItems = ['Home', 'About Me', 'Expertise', 'Works', 'Contact'];

  return (
    <>
      <div className="fixed w-full top-0 z-[999] pointer-events-none font-sans">
        
        {/* ─── Top Left: SYS_ONLINE ─── */}
        <div className="absolute top-0 left-0 flex items-center gap-1.5 bg-black/60 px-2 py-1 backdrop-blur-md pointer-events-auto ml-2">
          <span className="w-1 h-1 rounded-full bg-green-400 animate-pulse shadow-[0_0_5px_#22d3ee]"></span>
          <span className="text-[9px] font-mono text-cyan-400 tracking-[0.3em] uppercase hidden sm:block">
            ONLINE
          </span>
        </div>

        {/* ─── Top Right: Clock ─── */}
        <div className="absolute top-0 right-0 flex items-center bg-black/60 px-2 py-1 backdrop-blur-md pointer-events-auto mr-2">
          <span className="text-[9px] font-mono text-cyan-400 tracking-[0.25em] tabular-nums drop-shadow-[0_0_3px_#22d3ee]">
            {time}
          </span>
        </div>

        {/* ─── Main Floating Navbar ─── */}
        <nav className={`
          relative max-w-6xl mx-auto flex items-center justify-between px-6 py-3
          transition-all duration-700 pointer-events-auto
          [clip-path:polygon(15px_0%,100%_0%,100%_calc(100%-15px),calc(100%-15px)_100%,0%_100%,0%_15px)]
          ${scrolled 
            ? 'bg-black/80 backdrop-blur-2xl shadow-[0_20px_50px_-10px_rgba(34,211,238,0.15)]' 
            : 'bg-black/30 backdrop-blur-md'}
        `}>
          
          {/* ─── Logo ─── */}
          <div className="flex items-center group cursor-pointer relative z-10" onClick={() => scroll.scrollToTop()}>
            <div className="w-12 h-12 flex items-center justify-center relative bg-black/80 rounded-full shadow-[inset_0_0_15px_rgba(0,0,0,1)]">
              <div className="absolute inset-1 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-full blur-[4px] opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"></div>
              <div className="absolute inset-0 rounded-full border-[1.5px] border-transparent border-t-cyan-400 border-b-purple-500 animate-[spin_4s_linear_infinite]"></div>
              <div className="absolute inset-[3px] rounded-full border border-dashed border-cyan-500/50 animate-[spin_5s_linear_infinite_reverse]"></div>
              <div className="absolute inset-[11px] border border-purple-500/50 bg-black rotate-45 group-hover:rotate-90 transition-all duration-700"></div>
              <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-b from-white to-cyan-200 font-black text-xl tracking-tighter drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">
                A
              </span>
            </div>

            <div className="ml-4 flex flex-col justify-center">
              <span className="block text-[11.5px] text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 font-mono font-bold leading-none tracking-[0.3em] uppercase">
                Ovi Islam Abir
              </span>
              <div className="flex items-end gap-[3px] mt-2 h-2.5">
                <span className="w-[2px] bg-cyan-400 animate-[eq_1s_ease-in-out_infinite]"></span>
                <span className="w-[2px] bg-cyan-400 animate-[eq_1.2s_ease-in-out_infinite]" style={{animationDelay: '0.2s'}}></span>
                <span className="w-[2px] bg-purple-400 animate-[eq_0.8s_ease-in-out_infinite]" style={{animationDelay: '0.4s'}}></span>
                <span className="w-[2px] bg-cyan-300 animate-[eq_1.1s_ease-in-out_infinite]" style={{animationDelay: '0.6s'}}></span>
                <span className="text-[6.5px] sm:text-[7.5px] text-gray-400 font-mono tracking-[0.18em] ml-1.5 uppercase leading-none">
                  Full Stack Web Developer
                </span>
              </div>
            </div>
          </div>

          {/* ─── Navigation Links (Fixed with ScrollLink) ─── */}
          <div className="hidden md:flex items-center space-x-4">
            {menuItems.map((item) => (
              <ScrollLink
                key={item}

                to={item.toLowerCase().replace(/\s+/g, '-')} 
                smooth={true}
                duration={800}
                offset={-70}
                spy={true}
                activeClass="text-white drop-shadow-[0_0_8px_#22d3ee]"
                className="relative px-3 py-2 text-[11px] font-bold tracking-[0.2em] text-gray-400 hover:text-white transition-all duration-300 uppercase group overflow-hidden cursor-pointer"
              >
                <span className="relative z-10">{item}</span>
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-cyan-400 group-hover:w-[70%] transition-all duration-300 shadow-[0_0_10px_#22d3ee] rounded-full"></span>
              </ScrollLink>
            ))}
          </div>

          {/* ─── Action Button ─── */}
          <div className="hidden md:block relative z-10">
            <ScrollLink to="contact" smooth={true} duration={1000} offset={-70}>
              <button className="relative group overflow-hidden px-7 py-3 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 text-[10px] font-black tracking-[0.3em] text-cyan-300 uppercase hover:text-white hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-all duration-500 [clip-path:polygon(10px_0%,100%_0%,100%_calc(100%-10px),calc(100%-10px)_100%,0%_100%,0%_10px)]">
                <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent group-hover:animate-[shimmer_1.5s_infinite] skew-x-[-20deg]" />
                <span className="relative z-10 drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]">Let's Talk</span>
              </button>
            </ScrollLink>
          </div>

          {/* ─── Mobile Toggle ─── */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 z-[1001] group transition-all pointer-events-auto"
          >
            <span className={`w-6 h-[2px] bg-cyan-400 shadow-[0_0_8px_#22d3ee] transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-[8px]' : ''}`}></span>
            <span className={`w-6 h-[2px] bg-purple-400 shadow-[0_0_8px_#a855f7] transition-all duration-300 ${isOpen ? 'opacity-0 scale-x-0' : ''}`}></span>
            <span className={`w-6 h-[2px] bg-cyan-400 shadow-[0_0_8px_#22d3ee] transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-[8px]' : ''}`}></span>
          </button>
        </nav>

        {/* ─── Fullscreen Mobile Menu Overlay (With Framer Motion) ─── */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, clipPath: 'circle(0% at 90% 10%)' }}
              animate={{ opacity: 1, clipPath: 'circle(150% at 90% 10%)' }}
              exit={{ opacity: 0, clipPath: 'circle(0% at 90% 10%)' }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="fixed inset-0 bg-black/95 backdrop-blur-3xl z-[1000] flex flex-col items-center justify-center pointer-events-auto"
            >
              <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-cyan-500/10 blur-[100px]" />
              <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-purple-600/10 blur-[100px]" />
              
              <div className="relative z-10 flex flex-col space-y-8 text-center">
                {menuItems.map((item, idx) => (
                  <ScrollLink
                      key={item}
                     
                      to={item.toLowerCase().replace(/\s+/g, '-')}
                      smooth={true}
                      duration={800}
                      onClick={() => setIsOpen(false)}
                      className="text-4xl sm:text-5xl font-black tracking-tighter text-gray-300 hover:text-white hover:drop-shadow-[0_0_20px_#22d3ee] transition-all transform hover:scale-110 uppercase cursor-pointer"
                    >
                      {item}
                    </ScrollLink>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Custom Animations */}
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes shimmer { 100% { left: 100%; } }
          @keyframes eq { 0%, 100% { height: 3px; } 50% { height: 10px; } }
        `}} />
      </div>

      {/* ─── Scroll To Top Button (Up Arrow) ─── */}
      <AnimatePresence>
        {scrolled && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={() => scroll.scrollToTop()}
            className="fixed bottom-8 right-8 z-[999] w-12 h-12 flex items-center justify-center bg-black/60 backdrop-blur-md border border-cyan-500/30 rounded-xl hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all group [clip-path:polygon(10px_0%,100%_0%,100%_calc(100%-10px),calc(100%-10px)_100%,0%_100%,0%_10px)]"
          >
            <FaChevronUp className="text-cyan-400 group-hover:-translate-y-1 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;