import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaGithub, FaRocket, FaChevronRight, FaNodeJs, FaReact, 
  FaDatabase, FaJs, FaHtml5, FaCss3Alt, FaServer 
} from 'react-icons/fa';
import { SiTailwindcss, SiMongodb, SiExpress, SiFramer, SiFirebase, SiStripe } from 'react-icons/si';


const techIcons = {
  "React": <FaReact className="text-cyan-400" />,
  "Tailwind": <SiTailwindcss className="text-sky-400" />,
  "MongoDB": <SiMongodb className="text-emerald-500" />,
  "Express": <SiExpress className="text-zinc-400" />,
  "Node.js": <FaNodeJs className="text-green-500" />,
  "Firebase": <SiFirebase className="text-amber-400" />,
  "JavaScript": <FaJs className="text-yellow-400" />,
  "Framer Motion": <SiFramer className="text-purple-400" />,
  "HTML5": <FaHtml5 className="text-orange-500" />,
  "CSS3": <FaCss3Alt className="text-blue-500" />,
  "Stripe": <SiStripe className="text-indigo-400" />,
  "MERN": <FaDatabase className="text-emerald-400" />
};

const WorkSection = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch('/projects.json')
      .then(res => res.json())
      .then(data => setProjects(data));
  }, []);

  return (
    <section id='works' className="bg-[#020204] py-24 px-6 font-mono relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(34,211,238,0.05)_0%,transparent_50%)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* --- HEADER SECTION WITH BUTTON ON RIGHT --- */}
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-zinc-900 pb-12">
          <div className="max-w-2xl">
            <p className="text-cyan-500 text-xs font-bold tracking-[0.5em] uppercase mb-4 opacity-70">
              // Portfolio_Showcase
            </p>
            <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-[0.9]">
              Featured <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
                Projects
              </span>
            </h2>
          </div>

          <Link 
            to="/work" 
            className="group flex items-center gap-4 px-8 py-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] text-white hover:border-cyan-500/50 transition-all hover:bg-[#0a0a0c]"
          >
            Explore All Archives 
            <FaChevronRight className="group-hover:translate-x-2 transition-transform text-cyan-500" />
          </Link>
        </div>

        {/* --- GRID SECTION --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {projects.slice(0, 2).map((project, idx) => (
            <ProjectCard key={idx} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Reusable Project Card Component ---
export const ProjectCard = ({ project }) => (
  <div className="group flex flex-col bg-[#0a0a0c]/50 backdrop-blur-sm border border-zinc-900 rounded-[2.5rem] overflow-hidden transition-all duration-700 hover:border-zinc-700 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
    
    {/* Hover Image Scroll */}
    <div className="relative h-[400px] overflow-hidden border-b border-zinc-900 bg-zinc-950">
      <img 
        src={project.img} 
        alt={project.name}
        className="absolute top-0 left-0 w-full object-cover transition-transform duration-[6000ms] ease-in-out group-hover:-translate-y-[calc(100%-400px)] grayscale-[30%] group-hover:grayscale-0"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-transparent opacity-60"></div>
    </div>

    {/* Content Area */}
    <div className="p-10 flex-1 flex flex-col">
      {/* Tech Badges with Icons */}
      <div className="flex flex-wrap gap-3 mb-8">
        {project.tech?.map((t, i) => (
          <div key={i} className="flex items-center gap-2 text-[10px] px-3 py-1.5 bg-zinc-900/80 border border-zinc-800 rounded-lg font-bold uppercase tracking-wider text-zinc-400 group-hover:border-zinc-700 transition-colors">
            {techIcons[t] || <FaRocket className="text-[8px]" />}
            {t}
          </div>
        ))}
      </div>

      <h3 className="text-3xl font-black text-white uppercase mb-4 tracking-tighter group-hover:text-cyan-400 transition-colors">
        {project.name}
      </h3>
      
      <p className="text-zinc-500 text-sm mb-10 font-sans leading-relaxed">
        {project.details}
      </p>

      {/* Action Links */}
      <div className="mt-auto pt-8 border-t border-zinc-900/80 flex flex-wrap items-center gap-8">
        <a 
          href={project.liveLink} 
          target="_blank" 
          rel="noreferrer" 
          className="flex items-center gap-3 text-[11px] font-black uppercase tracking-widest text-white hover:text-cyan-400 transition-colors"
        >
          <FaRocket className="animate-pulse" /> Live_Preview
        </a>
        
        <div className="flex items-center gap-6 border-l border-zinc-800 pl-8">
          <a 
            href={project.clintSiteCode} 
            target="_blank" 
            rel="noreferrer" 
            className="flex items-center gap-2 text-[10px] font-bold text-zinc-500 hover:text-white transition-colors" 
            title="Client Source"
          >
            <FaGithub size={18} /> <span className="hidden sm:inline">Client</span>
          </a>
          
          {project.serverSiteCode && (
            <a 
              href={project.serverSiteCode} 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center gap-2 text-[10px] font-bold text-zinc-500 hover:text-white transition-colors" 
              title="Server Source"
            >
              <FaServer size={16} /> <span className="hidden sm:inline">Server</span>
            </a>
          )}
        </div>
      </div>
    </div>
  </div>
);

export default WorkSection;