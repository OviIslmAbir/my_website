import React from 'react';
import { 
  FaCode, FaServer, FaDatabase, FaCloud, FaRobot, 
  FaHtml5, FaReact, FaNodeJs, FaAws, FaDocker 
} from 'react-icons/fa';
import { 
  SiJavascript, SiNextdotjs, SiTailwindcss, SiFirebase, 
  SiMongodb, SiPostgresql, SiPrisma, SiNginx 
} from 'react-icons/si';
import { BsTypescript } from "react-icons/bs";
// ─── SKILL DATA MATRIX WITH RELEVANT STATUS ───
const expertiseChain = [
  {
    id: 1,
    category: "FRONTEND ENGINE",
    status: "UI_RENDERER_ACTIVE",
    categoryIcon: <FaCode />,
    techs: [
      { name: "HTML", icon: <FaHtml5 className="text-[#E34F26]" /> },
      { name: "JavaScript", icon: <SiJavascript className="text-[#F7DF1E]" /> },
      { name: "TypeScript", icon: <BsTypescript className="text-[#3178c6]" /> },
      { name: "React", icon: <FaReact className="text-[#61DAFB]" /> },
      { name: "Next.js", icon: <SiNextdotjs className="text-white" /> },
      { name: "Tailwind", icon: <SiTailwindcss className="text-[#06B6D4]" /> }
    ],
    color: "from-cyan-500 to-blue-600",
    glow: "shadow-cyan-500/30",
    borderColor: "group-hover:border-cyan-400",
    iconColor: "text-cyan-400",
    align: "left"
  },
  {
    id: 2,
    category: "BACKEND CORE",
    status: "API_SVR_LISTENING",
    categoryIcon: <FaServer />,
    techs: [
      { name: "Node.js & Express", icon: <FaNodeJs className="text-[#339933]" /> },
      { name: "Firebase", icon: <SiFirebase className="text-[#FFCA28]" /> }
    ],
    color: "from-purple-500 to-fuchsia-600",
    glow: "shadow-purple-500/30",
    borderColor: "group-hover:border-purple-400",
    iconColor: "text-purple-400",
    align: "right"
  },
  {
    id: 3,
    category: "DATABASE MATRIX",
    status: "DB_STREAM_SYNCED",
    categoryIcon: <FaDatabase />,
    techs: [
      { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" /> },
      { name: "PostgreSQL", icon: <SiPostgresql className="text-[#4169E1]" /> },
      { name: "Prisma", icon: <SiPrisma className="text-white" /> }
    ],
    color: "from-emerald-400 to-teal-500",
    glow: "shadow-emerald-500/30",
    borderColor: "group-hover:border-emerald-400",
    iconColor: "text-emerald-400",
    align: "left"
  },
  {
    id: 4,
    category: "CLOUD & DEVOPS",
    status: "INFRA_CLUSTER_OK",
    categoryIcon: <FaCloud />,
    techs: [
      { name: "AWS", icon: <FaAws className="text-[#FF9900]" /> },
      { name: "Docker", icon: <FaDocker className="text-[#2496ED]" /> },
      { name: "Nginx", icon: <SiNginx className="text-[#009639]" /> }
    ],
    color: "from-blue-400 to-indigo-600",
    glow: "shadow-blue-500/30",
    borderColor: "group-hover:border-blue-400",
    iconColor: "text-blue-400",
    align: "right"
  },
  {
    id: 5,
    category: "NEXT-GEN",
    status: "NEURAL_NET_READY",
    categoryIcon: <FaRobot />,
    techs: [
      { name: "Artificial Intelligence", icon: <FaRobot className="text-rose-400" /> }
    ],
    color: "from-rose-500 to-red-600",
    glow: "shadow-rose-500/30",
    borderColor: "group-hover:border-rose-400",
    iconColor: "text-rose-400",
    align: "left"
  }
];

const Expertise = () => {
  return (
    <section id='expertise' className="relative min-h-screen bg-[#030305] py-24 px-6 overflow-hidden font-sans">
      
      {/* ─── BACKGROUND EFFECTS ─── */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-900/20 rounded-full blur-[150px] pointer-events-none mix-blend-screen"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-24 relative">
          <h2 className="text-zinc-500 font-mono text-sm sm:text-base tracking-[0.3em] uppercase mb-3 flex items-center justify-center gap-2">
            <FaCode className="text-cyan-500/50" /> // System Capabilities
          </h2>
          <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-300 to-zinc-600 uppercase tracking-tight">
            Tech <span className="text-cyan-400">Expertise</span>
          </h1>
        </div>

        {/* ─── CYBERNETIC CHAIN (TIMELINE) ─── */}
        <div className="relative">
          
          {/* Central Glowing Data Pipeline (The Chain) */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-zinc-800 -translate-x-1/2 rounded-full overflow-hidden">
            {/* Moving Energy Pulse */}
            <div className="w-full h-32 bg-gradient-to-b from-transparent via-cyan-400 to-transparent animate-data-flow"></div>
          </div>

          <div className="space-y-12 md:space-y-20">
            {expertiseChain.map((node) => (
              <div 
                key={node.id} 
                className={`relative flex flex-col md:flex-row items-center justify-between w-full group ${
                  node.align === 'left' ? 'md:flex-row-reverse' : ''
                }`}
              >
                
                {/* Desktop Empty Space */}
                <div className="hidden md:block w-[45%]"></div>

                {/* Center Node Orb with Category Icon */}
                <div className={`absolute left-8 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full border-4 border-[#030305] bg-zinc-800 group-hover:bg-zinc-900 transition-all duration-500 z-10 flex items-center justify-center shadow-lg group-hover:shadow-[0_0_20px_var(--glow-color)]`} style={{ '--glow-color': 'rgba(34,211,238,0.4)' }}>
                  <span className={`text-xl text-zinc-500 transition-colors duration-500 ${node.iconColor} group-hover:scale-110 drop-shadow-md`}>
                    {node.categoryIcon}
                  </span>
                </div>

                {/* Horizontal Connector Line */}
                <div className={`absolute left-8 md:left-1/2 h-[2px] bg-zinc-800 -z-0 transition-all duration-500 group-hover:bg-gradient-to-r group-hover:${node.color}
                  ${node.align === 'left' 
                    ? 'md:right-[50%] md:left-auto md:-translate-x-0 md:w-[15%]' 
                    : 'md:left-[50%] md:w-[15%]'} 
                  w-10 ml-4 md:ml-0
                `}></div>

                {/* ─── EXPERTISE CARD ─── */}
                <div className={`w-full pl-20 md:pl-0 md:w-[45%] relative`}>
                  <div className={`relative p-[1px] bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/80 ${node.borderColor} rounded-xl overflow-hidden transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-2xl ${node.glow}`}>
                    
                    {/* Animated Edge Light */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-shimmer skew-x-[-20deg]"></div>

                    <div className="bg-[#0a0a0c] p-6 rounded-xl relative z-10 h-full">
                      
                      {/* Terminal-like Header (Updated with Relevant Status) */}
                      <div className="flex flex-col mb-4 border-b border-zinc-800/80 pb-4">
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                          </span>
                          <span className="text-[10px] font-mono text-zinc-500 tracking-[0.2em] uppercase">
                            STATUS: {node.status}
                          </span>
                        </div>
                        <h3 className={`text-sm md:text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r ${node.color} tracking-widest uppercase`}>
                          {node.category}
                        </h3>
                      </div>

                      {/* Tech Stack Tags with Official Icons */}
                      <div className="flex flex-wrap gap-2.5">
                        {node.techs.map((tech, i) => (
                          <div 
                            key={i} 
                            className="flex items-center gap-2 px-3 py-1.5 text-xs md:text-sm font-medium text-zinc-300 bg-zinc-800/40 border border-zinc-700/50 rounded-md transition-all duration-300 hover:text-white hover:bg-zinc-800 hover:border-zinc-500 hover:scale-105 cursor-default shadow-sm"
                          >
                            <span className="text-base drop-shadow-md">
                              {tech.icon}
                            </span>
                            <span className="font-mono tracking-wide">{tech.name}</span>
                          </div>
                        ))}
                      </div>
                      
                    </div>
                  </div>
                </div>
                
              </div>
            ))}
          </div>
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes dataFlow {
          0% { transform: translateY(-100%); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(1500px); opacity: 0; }
        }
        .animate-data-flow {
          animation: dataFlow 5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        @keyframes shimmer {
          100% { transform: translateX(200%); }
        }
        .animate-shimmer {
          animation: shimmer 2.5s infinite;
        }
      `}} />
    </section>
  );
};

export default Expertise;