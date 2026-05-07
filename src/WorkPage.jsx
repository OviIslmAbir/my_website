import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaTerminal, FaDatabase, FaCircle } from 'react-icons/fa';
import { ProjectCard } from './Components/Work/Work';

const WorkPage = () => {
  const [allProjects, setAllProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/projects.json')
      .then((res) => res.json())
      .then((data) => {
        setAllProjects(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Data load error:", err);
        setLoading(false);
      });
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#020204] text-white font-mono selection:bg-cyan-500 overflow-x-hidden">
      
      {/* ─── ADVANCED FUTURE BACKGROUND ─── */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Digital Grid Overlay */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        
        {/* Animated Neon Orbs */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-900/20 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Top Scanline Effect */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] bg-[size:100%_4px,3px_100%] pointer-events-none"></div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-10 py-16 relative z-10">
        
        {/* ─── FUTURISTIC HEADER ─── */}
        <div className="mb-20">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
            <div className="space-y-4">
              <Link 
                to="/" 
                className="group inline-flex items-center gap-3 text-cyan-500/50 hover:text-cyan-400 transition-all text-[10px] font-black uppercase tracking-[0.4em]"
              >
                <span className="flex items-center justify-center w-6 h-6 border border-cyan-500/20 rounded-full group-hover:border-cyan-400 transition-all">
                  <FaArrowLeft className="text-[8px]" />
                </span>
                Exit_Session
              </Link>

              <div className="flex items-center gap-4">
                <div className="h-[2px] w-12 bg-cyan-500 shadow-[0_0_10px_#06b6d4]"></div>
                <h1 className="text-5xl md:text-7xl font-black uppercase tracking-[ -0.05em] leading-none">
                  Projects<span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-500"> Vault</span>
                </h1>
              </div>
            </div>

            {/* System Status Display */}
            <div className="flex items-center gap-6 bg-zinc-900/30 backdrop-blur-md border border-zinc-800/50 p-4 rounded-xl shadow-2xl">
              <div className="flex flex-col">
                <span className="text-[8px] text-zinc-500 uppercase tracking-widest mb-1 font-bold">System_Latency</span>
                <span className="text-xs text-green-400 font-black tracking-tighter">0.002ms</span>
              </div>
              <div className="w-[1px] h-8 bg-zinc-800"></div>
              <div className="flex flex-col">
                <span className="text-[8px] text-zinc-500 uppercase tracking-widest mb-1 font-bold">Total_Artifacts</span>
                <span className="text-xs text-cyan-400 font-black tracking-tighter">{allProjects.length} Units</span>
              </div>
            </div>
          </div>
          
        </div>

        {/* ─── LOADING STATE ─── */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-40">
            <div className="relative">
              <div className="w-16 h-16 border border-cyan-500/20 rounded-full"></div>
              <div className="absolute top-0 w-16 h-16 border-t-2 border-cyan-500 rounded-full animate-spin shadow-[0_0_15px_#06b6d4]"></div>
            </div>
            <p className="text-cyan-500 mt-8 text-[9px] tracking-[0.5em] uppercase font-black animate-pulse">Decrypting_Database...</p>
          </div>
        ) : (
          /* ─── PROJECT GRID ─── */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {allProjects.map((project, idx) => (
              <div 
                key={idx} 
                className="group relative transition-all duration-500 hover:-translate-y-2 flex h-full"
              >
                {/* Individual Card Hover Glow */}
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-[2.2rem] blur opacity-0 group-hover:opacity-10 transition duration-1000 group-hover:duration-200"></div>
                
                <div className="relative w-full flex bg-[#0a0a0c] rounded-[2rem] border border-zinc-900/50 overflow-hidden">
                  <ProjectCard project={project} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ─── FUTURISTIC FOOTER ─── */}
        {!loading && (
          <div className="mt-32 pt-10 border-t border-zinc-900/50 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <FaCircle className="text-green-500 animate-pulse text-[6px]" />
                <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-black">Core_Stabilized</span>
              </div>
              <span className="text-zinc-800">|</span>
              <span className="text-[9px] text-zinc-600 uppercase tracking-[0.4em]">Auth: Ovi_Abir_Secure</span>
            </div>
            
            <div className="flex gap-2">
               {allProjects.map((_, i) => (
                 <div key={i} className="w-1 h-4 bg-zinc-900 rounded-full"></div>
               ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WorkPage;