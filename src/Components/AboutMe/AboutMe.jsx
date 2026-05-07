import React from 'react';
import { 
  FaBrain, FaDna, FaMicrochip, 
  FaTerminal, FaFingerprint, FaUserAstronaut 
} from 'react-icons/fa';
import { GiAbstract050 } from 'react-icons/gi';

const AboutMe = () => {
const biometricStats = [
  { label: "EXPERIENCE", value: "6+ YRS", icon: <FaFingerprint className="text-cyan-500" /> },
  { label: "PROJECTS", value: "50+", icon: <FaBrain className="text-purple-500" /> },
  { label: "STACK", value: "FULL", icon: <FaMicrochip className="text-emerald-500" /> },
  { label: "STATUS", value: "ACTIVE", icon: <FaDna className="text-rose-500" /> },
];

  const infoGrid = [
    { label: "Designation", val: "Full Stack Dev", icon: <FaTerminal /> },
    { label: "Experience", val: "6+ Years", icon: <GiAbstract050 /> },
    { label: "Location", val: "Earth // Remote", icon: <FaUserAstronaut /> },
    { label: "Status", val: "Open to Work", icon: <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> }
  ];

  return (
    <section id="about-me" className="relative min-h-screen bg-[#030305] py-20 px-6 overflow-x-hidden font-sans text-zinc-300">
      
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        <div className="flex items-center gap-4 mb-16 group">
          <div className="p-3 bg-zinc-900 border border-zinc-700 rounded-lg group-hover:border-cyan-500 transition-colors">
            <FaFingerprint className="text-2xl text-cyan-500 animate-pulse" />
          </div>
          <div>
            <h2 className="text-zinc-500 font-mono text-xs tracking-[0.4em] uppercase">Identity // 01</h2>
            <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Me</span>
            </h1>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 relative group">
            <div className="relative w-full aspect-[4/5] max-w-[400px] mx-auto overflow-hidden rounded-3xl border-2 border-zinc-800/80 bg-zinc-900 shadow-2xl group-hover:border-cyan-500/50 transition-all duration-700">
              <img 
                src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1000" 
                alt="Profile Architect" 
                className="w-full h-full object-cover scale-105 grayscale brightness-75 group-hover:grayscale-0 group-hover:scale-100 group-hover:brightness-100 transition-all duration-1000"
              />
              <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500 animate-scan-line shadow-[0_0_20px_#22d3ee]"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/10 to-transparent animate-scan-shade"></div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#030305] via-transparent to-transparent z-10"></div>
            </div>

            <div className="hidden xl:block absolute inset-0 z-30 pointer-events-none">
              {biometricStats.map((stat, i) => (
                <div key={i} className={`absolute flex items-center gap-2 p-2.5 bg-black/60 backdrop-blur-md border border-dashed border-zinc-800 rounded-xl opacity-60 group-hover:opacity-100 group-hover:border-cyan-500/30 transition-all duration-700 ${
                  i === 0 ? "-top-8 left-8" : 
                  i === 1 ? "top-1/3 -right-12" : 
                  i === 2 ? "bottom-1/4 -left-12" : 
                  "bottom-8 right-8"
                }`}>
                  <div className="text-base">{stat.icon}</div>
                  <div className="flex flex-col font-mono text-[10px]">
                    <span className="text-zinc-500 uppercase tracking-widest">{stat.label}</span>
                    <span className="text-zinc-100 font-bold tracking-wider">{stat.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="relative p-6 bg-zinc-900/40 border border-zinc-800 rounded-2xl backdrop-blur-sm group hover:border-zinc-700 transition-all">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                <span className="ml-2 text-[10px] font-mono text-zinc-500">biography.exe</span>
              </div>
<div className="text-zinc-300 font-mono leading-relaxed text-sm md:text-[14px] space-y-2">
  <p>
    <span className="text-cyan-500 animate-pulse font-bold">&gt;</span> 
    I am a Full-Stack Web Architect engineering future-ready digital solutions with a focus on high performance and security.
  </p>
  <p>
    <span className="text-purple-500 font-bold">&gt;</span> 
    Passionate about crafting seamless user experiences and scalable backend systems that push the boundaries of modern web technology.
  </p>
</div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {infoGrid.map((item, i) => (
                <div key={i} className="p-4 bg-zinc-900/20 border border-zinc-800/50 rounded-xl hover:bg-zinc-800/30 transition-all">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-cyan-500 text-xs">{item.icon}</span>
                    <span className="text-[10px] uppercase tracking-widest text-zinc-500">{item.label}</span>
                  </div>
                  <div className="text-sm font-bold text-zinc-200 uppercase">{item.val}</div>
                </div>
              ))}
            </div>

            <button className="relative px-8 py-4 bg-transparent border border-cyan-500/50 text-cyan-400 font-mono text-sm tracking-widest uppercase overflow-hidden group">
              <span className="relative z-10 group-hover:text-black transition-colors duration-300">Download CV</span>
              <div className="absolute inset-0 bg-cyan-400 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-0"></div>
            </button>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scan-line {
          0% { top: 0%; opacity: 0; }
          10%, 90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        @keyframes scan-shade {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        .animate-scan-line { animation: scan-line 4s linear infinite; }
        .animate-scan-shade { animation: scan-shade 4s linear infinite; }
      `}} />
    </section>
  );
};

export default AboutMe;