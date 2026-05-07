import React, { useState, useEffect, useRef } from 'react';

// ─── UPDATED: Awesome Terminal Commands Sequence ───
const commands = [
  "guest@system:~$ sudo su -",
  "> initializing root access... [DONE]",
  "> connecting backend database... [CONNECTED]",
  "> compiling frontend... [READY]",
  "> ONLINE = true",
  "{",
  "  \"name\": \"Ovi Islam Abir\",",
  "  \"role\": \"Full Stack Developer\",",
  "  \"core_stack\": [\"React\", \"Next.js\", \"Node.js\", \"MongoDB\"]",
  "}",
  "> Welcome, Ovi Islam Abir."
];

const Hero = () => {
  const [text, setText] = useState('');
  const [terminalLines, setTerminalLines] = useState([]);
  
  // Auto-scroll এর জন্য Ref
  const terminalEndRef = useRef(null);
  
  const fullText = "FULL STACK DEVELOPER";

  // Hacker Text Scramble Effect
  useEffect(() => {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*";
    let iterations = 0;
    
    const interval = setInterval(() => {
      setText(fullText.split("").map((letter, index) => {
        if(index < iterations) return fullText[index];
        return letters[Math.floor(Math.random() * letters.length)];
      }).join(""));
      
      if(iterations >= fullText.length) clearInterval(interval);
      iterations += 1 / 3; 
    }, 30);
    
    return () => clearInterval(interval);
  }, []);

  // Pro-Level Terminal Typing Effect
  useEffect(() => {
    let currentLine = 0;
    
    const terminalInterval = setInterval(() => {
      if (currentLine < commands.length) {
        setTerminalLines(prev => [...prev, commands[currentLine]]);
        currentLine++;
      } else {
        clearInterval(terminalInterval);
      }
    }, 500); 

    return () => clearInterval(terminalInterval);
  }, []);



  return (
    <section id='home' className="relative min-h-screen bg-[#050505] flex items-center justify-center overflow-hidden pt-20 px-6 font-sans">
      
      {/* ─── NEW: Animated Moving Grid Background ─── */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:50px_50px] animate-moving-grid"></div>
      
      {/* ─── NEW: Enhanced Ambient Glowing Orbs ─── */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[150px] animate-pulse pointer-events-none mix-blend-screen"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[150px] animate-pulse delay-1000 pointer-events-none mix-blend-screen"></div>

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
        
        {/* ─── Left Column: Typography & Info ─── */}
        <div className="flex flex-col items-start space-y-6">
          
          {/* Cyberpunk Badge */}
          <div className="flex items-center gap-2 px-3 py-1.5 border border-cyan-500/40 bg-cyan-500/10 rounded-sm backdrop-blur-md">
            <span className="w-2 h-2 bg-cyan-400 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite] rounded-full absolute opacity-75"></span>
            <span className="w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_8px_#22d3ee]"></span>
            <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase">
              Identity Verified
            </span>
          </div>

          {/* Hacker Title */}
          <div>
            <h2 className="text-zinc-400 font-mono text-sm sm:text-base tracking-[0.3em] uppercase mb-2">
              Hello, World. I am
            </h2>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 via-zinc-300 to-zinc-600 tracking-tighter drop-shadow-lg leading-tight uppercase">
              Ovi Islam Abir
            </h1>
            {/* Scrambling Text */}
            <h2 className="text-lg sm:text-2xl font-mono text-cyan-400 mt-2 tracking-widest uppercase shadow-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.5)] h-8">
              {text}
            </h2>
          </div>

          {/* Description */}
          <p className="text-zinc-400 text-sm sm:text-base max-w-lg leading-relaxed font-mono bg-black/20 p-4 rounded-lg border-l-2 border-purple-500/50 backdrop-blur-sm">
            Merging high-performance code with stealth-level design. Building scalable digital infrastructures and futuristic web experiences. <span className="text-purple-400 animate-[pulse_1s_infinite]">_</span>
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button className="relative group px-8 py-3 bg-cyan-500/10 border border-cyan-500/50 hover:bg-cyan-500/20 hover:shadow-[0_0_25px_rgba(34,211,238,0.5)] transition-all duration-300 overflow-hidden [clip-path:polygon(10px_0%,100%_0%,100%_calc(100%-10px),calc(100%-10px)_100%,0%_100%,0%_10px)]">
              <span className="relative z-10 text-xs font-bold text-cyan-300 tracking-[0.2em] uppercase">
                Hire Me
              </span>
              <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent skew-x-[-20deg]"></div>
            </button>
            
            <button className="relative group px-8 py-3 bg-zinc-900/50 border border-zinc-700 hover:text-white hover:border-zinc-400 hover:bg-zinc-800 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-all duration-300 overflow-hidden [clip-path:polygon(0_0,100%_0,100%_100%,10px_100%,0_calc(100%-10px))]">
              <span className="relative z-10 text-xs font-bold text-zinc-400 group-hover:text-zinc-200 tracking-[0.2em] uppercase flex items-center gap-2">
                View CV
                <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </span>
            </button>
          </div>
        </div>

        {/* ─── Right Column: Advanced Terminal Window ─── */}
        <div className="relative w-full max-w-lg mx-auto lg:ml-auto perspective-1000">
          
          <div className="absolute -inset-0.5 bg-gradient-to-br from-cyan-500/40 via-purple-600/30 to-transparent rounded-xl blur-[20px] opacity-60 animate-pulse"></div>

          <div className="relative bg-[#0d0d0f]/80 backdrop-blur-2xl border border-zinc-700/50 rounded-xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] transform transition-all duration-700 hover:rotate-y-[-5deg] hover:rotate-x-[5deg] hover:border-cyan-500/50">
            
            {/* Mac-Style Terminal Header */}
            <div className="flex items-center px-4 py-3 bg-[#16161a]/90 border-b border-zinc-800/80">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-[#ff5f56] shadow-[0_0_8px_rgba(255,95,86,0.5)]"></div>
                <div className="w-3 h-3 rounded-full bg-[#ffbd2e] shadow-[0_0_8px_rgba(255,189,46,0.5)]"></div>
                <div className="w-3 h-3 rounded-full bg-[#27c93f] shadow-[0_0_8px_rgba(39,201,63,0.5)]"></div>
              </div>
              <div className="mx-auto flex items-center gap-2">
                <span className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase">
                  ~/abir/portfolio — bash
                </span>
              </div>
            </div>

            {/* Terminal Body with Code Formatting */}
            <div className="p-6 font-mono text-xs sm:text-sm h-80 overflow-y-auto custom-scrollbar flex flex-col justify-start relative scroll-smooth">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] pointer-events-none opacity-30"></div>

              <div className="space-y-1.5 relative z-10 pb-4">
                {terminalLines.map((line, index) => {
                  if (!line) return null; 

                  let colorClass = "text-zinc-400";
                  if (line.includes("guest@system")) colorClass = "text-purple-400";
                  else if (line.includes("[DONE]") || line.includes("[SUCCESS]") || line.includes("[CONNECTED]") || line.includes("[READY]") || line.includes("true")) colorClass = "text-green-400 drop-shadow-[0_0_5px_#4ade80]";
                  else if (line.includes("Welcome") || line.includes("ONLINE")) colorClass = "text-cyan-400 font-bold drop-shadow-[0_0_5px_#22d3ee]";
                  else if (line.includes("\"")) colorClass = "text-yellow-300";
                  else if (line.includes("{") || line.includes("}")) colorClass = "text-zinc-500";
                  
                  return (
                    <p key={index} className={`${colorClass} leading-relaxed`}>
                      {line}
                    </p>
                  );
                })}
                
                {/* Blinking Cursor */}
                {terminalLines.length === commands.length && (
                  <p className="text-zinc-400 mt-2 flex items-center">
                    <span className="text-purple-400">guest@system</span>:<span className="text-blue-400">~</span>$ 
                    <span className="inline-block w-2 h-4 bg-cyan-400 animate-[pulse_1s_infinite] ml-2 shadow-[0_0_8px_#22d3ee]"></span>
                  </p>
                )}
                
              </div>
            </div>
          </div>
          
          {/* High-tech Floating Elements */}
          <div className="absolute -right-8 top-20 flex flex-col gap-3">
            <div className="w-1 h-10 bg-cyan-500/80 rounded-full animate-pulse shadow-[0_0_15px_#22d3ee]"></div>
            <div className="w-1 h-6 bg-purple-500/80 rounded-full animate-pulse delay-100 shadow-[0_0_15px_#a855f7]"></div>
            <div className="w-1 h-16 bg-cyan-500/40 rounded-full animate-pulse delay-200"></div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .perspective-1000 { perspective: 1000px; }
        .rotate-y-\\[-5deg\\] { transform: rotateY(-5deg); }
        .rotate-x-\\[5deg\\] { transform: rotateX(5deg); }
        
        /* Moving Grid Animation */
        @keyframes movingGrid {
          0% { background-position: 0px 0px; }
          100% { background-position: 50px 50px; }
        }
        .animate-moving-grid {
          animation: movingGrid 3s linear infinite;
        }

        /* Awesome Custom Scrollbar for Terminal */
        .custom-scrollbar::-webkit-scrollbar { width: 5px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(0, 0, 0, 0.5); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(34, 211, 238, 0.4); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(34, 211, 238, 0.8); }
      `}} />
    </section>
  );
};

export default Hero;