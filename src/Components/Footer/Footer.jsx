import React from 'react';
import { FaGamepad, FaTerminal, FaPowerOff, FaArrowRight, FaGhost } from 'react-icons/fa';
import { RiPingPongLine } from 'react-icons/ri';
import { animateScroll as scroll } from 'react-scroll';

const PlaygroundEnding = () => {


  const handleRestart = () => {
    scroll.scrollToTop({
      duration: 1500,
      smooth: 'easeInOutQuart'
    });
  };

  return (
    <section id="lab" className="relative py-24 bg-[#020204] overflow-hidden border-t border-white/5">
      {/* ─── CYBERNETIC BACKGROUND ─── */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent blur-3xl"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        
        {/* ─── ANIMATED GAME ICONS ─── */}
        <div className="flex justify-center items-center gap-8 mb-12 text-zinc-800">
          <FaGhost className="text-3xl animate-[bounce_2s_infinite] text-cyan-500/20" />
          <div className="h-px w-12 bg-zinc-800"></div>
          <RiPingPongLine className="text-4xl animate-spin text-emerald-500/30 [animation-duration:5s]" />
          <div className="h-px w-12 bg-zinc-800"></div>
          <FaGamepad className="text-3xl animate-[bounce_2s_infinite_0.5s] text-purple-500/20" />
        </div>

        {/* ─── SYSTEM STATUS ─── */}
        <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-[0.3em]">Runtime: End_of_Line</span>
        </div>

        <h2 className="text-5xl md:text-8xl font-black text-white tracking-[-0.05em] uppercase mb-6 italic">
          GAME<span className="text-transparent bg-clip-text bg-gradient-to-t from-emerald-500 to-cyan-400">_OVER?</span>
        </h2>

        <p className="text-zinc-500 text-xs md:text-sm max-w-lg mx-auto leading-relaxed mb-12 font-mono uppercase tracking-widest">
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-emerald-400 to-purple-500 animate-pulse">
            The journey doesn't end here. Ready to see in the new project
          </span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-500 animate-pulse mt-2">
            Let's collaborate and build something extraordinary together
          </span>
        </p>

        {/* ─── INTERACTIVE BUTTONS ─── */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button 
            onClick={handleRestart}
            className="group relative w-full sm:w-auto px-10 py-4 bg-emerald-500 text-black font-black uppercase tracking-tighter text-sm hover:scale-105 transition-all hover-glitch [clip-path:polygon(15%_0,100%_0,100%_70%,85%_100%,0_100%,0_30%)] active:scale-95"
          >
            Restart
          </button>
        </div>

        {/* ─── FOOTER DATA ─── */}
        <div className="mt-32 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 opacity-100">
          <div className="flex items-center gap-4">
            <FaPowerOff className="text-emerald-500 animate-pulse" />
            <p className="text-[11px] font-mono text-zinc-500 tracking-widest uppercase">
              Ovi Islam Abir // FULL STACK DEVELOPER 
            </p>
          </div>
          
          <div className="flex gap-8">
            <span className="text-[11px] font-mono text-zinc-600 uppercase hover:text-emerald-400 cursor-crosshair">© 2026</span>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes glitch {
          0% { transform: translate(0) }
          20% { transform: translate(-2px, 2px) }
          40% { transform: translate(-2px, -2px) }
          60% { transform: translate(2px, 2px) }
          80% { transform: translate(2px, -2px) }
          100% { transform: translate(0) }
        }
        .hover-glitch:hover { animation: glitch 0.3s cubic-bezier(.25,.46,.45,.94) both infinite; }
      `}} />
    </section>
  );
};

export default PlaygroundEnding;