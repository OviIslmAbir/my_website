import React, { useEffect } from 'react';
import { 
  FaTerminal, FaEnvelope, FaDiscord, FaGithub, 
  FaTelegramPlane, FaFacebook, FaLinkedin, FaMapMarkerAlt 
} from 'react-icons/fa';
import { BiShieldQuarter, BiRadar } from 'react-icons/bi';
import { RiBaseStationLine, RiShieldUserLine } from 'react-icons/ri';
import { AiOutlineGlobal } from 'react-icons/ai';

const ContactSection = () => {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  const socialLinks = [
    { name: 'Github', icon: <FaGithub />, link: '#', color: 'hover:text-white', glow: 'hover:shadow-[0_0_15px_rgba(255,255,255,0.4)]' },
    { name: 'LinkedIn', icon: <FaLinkedin />, link: '#', color: 'hover:text-[#0077b5]', glow: 'hover:shadow-[0_0_15px_rgba(0,119,181,0.4)]' },
    { name: 'Facebook', icon: <FaFacebook />, link: '#', color: 'hover:text-[#1877f2]', glow: 'hover:shadow-[0_0_15px_rgba(24,119,242,0.4)]' },
    { name: 'Discord', icon: <FaDiscord />, link: '#', color: 'hover:text-[#5865F2]', glow: 'hover:shadow-[0_0_15px_rgba(88,101,242,0.4)]' },
    { name: 'Telegram', icon: <FaTelegramPlane />, link: '#', color: 'hover:text-[#0088cc]', glow: 'hover:shadow-[0_0_15px_rgba(0,136,204,0.4)]' },
    { name: 'Email', icon: <FaEnvelope />, link: '#', color: 'hover:text-[#10b981]', glow: 'hover:shadow-[0_0_15px_rgba(16,185,129,0.4)]' },
  ];

  return (
    <section id='contact' className="relative min-h-screen bg-[#010103] py-24 px-6 overflow-hidden font-mono selection:bg-cyan-500 selection:text-black">
      
      {/* ─── CYBERNETIC BACKGROUND ─── */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.02)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full animate-pulse"></div>
      <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full animate-pulse"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* HEADER SECTION */}
        <div className="mb-20 text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start gap-3 mb-4">
            <BiRadar className="text-cyan-500 animate-spin text-2xl" />
              <span className="text-[10px] tracking-[0.6em] uppercase text-zinc-500 font-bold">Initializing_Contact_Protocol...</span>
          </div>
          <h2 className="text-6xl md:text-8xl font-black text-white tracking-tighter uppercase leading-none">
            Contact  <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-emerald-400 to-purple-500 glitch" data-text="ME"> ME</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ─── LEFT: COMMAND CENTER ─── */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Terminal Window */}
<div className="bg-[#0a0a0c]/80 border border-zinc-800 rounded-xl overflow-hidden backdrop-blur-xl relative group">
  {/* Window Header */}
  <div className="bg-zinc-900/50 px-4 py-2 flex items-center justify-between border-b border-zinc-800">
    <div className="flex gap-1.5">
      <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/50"></div>
    </div>
    <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-bold">User_Identity:01</span>
  </div>

  {/* Identity Content */}
    <div className="p-6 space-y-5">
        {/* Full Name */}
        <div className="flex items-start gap-4 group/item">
        <RiShieldUserLine className="text-emerald-500 text-xl mt-1" />
        <div>
            <p className="text-[10px] text-zinc-500 uppercase tracking-[0.2em]">Name</p>
            <p className="text-base text-zinc-200 font-bold tracking-wide">Ovi Islam Abir</p>
        </div>
        </div>

        {/* Email */}
        <div className="flex items-start gap-4 group/item">
        <FaEnvelope className="text-cyan-500 text-lg mt-1.5" />
        <div>
            <p className="text-[10px] text-zinc-500 uppercase tracking-[0.2em]">Email</p>
            <p className="text-sm text-zinc-200 font-medium">abirovi481@gmail.com</p>
        </div>
        </div>

        {/* Phone */}
        <div className="flex items-start gap-4 group/item">
        <RiBaseStationLine className="text-purple-500 text-xl mt-1" />
        <div>
            <p className="text-[10px] text-zinc-500 uppercase tracking-[0.2em]">Phone</p>
            <p className="text-base text-zinc-200 font-bold tracking-widest">+880 17XX-XXXXXX</p>
        </div>
        </div>

        {/* Location/IP Status (Optional but looks cool) */}
        <div className="pt-2 border-t border-zinc-800/50 flex items-center justify-between">
        <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-[9px] text-zinc-600 uppercase font-bold tracking-tighter">Status: Active</span>
        </div>
        </div>
    </div>

    {/* Animated Scanline */}
    <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,255,255,0.05)_50%)] bg-[length:100%_4px] animate-scanline opacity-20"></div>
    </div>

            {/* Social Grid - More Futuristic */}
            <div className="grid grid-cols-3 gap-3">
              {socialLinks.map((social, i) => (
                <a 
                  key={i} 
                  href={social.link} 
                  className={`group flex flex-col items-center justify-center py-5 bg-zinc-900/10 border border-zinc-800/50 rounded-xl transition-all duration-500 ${social.color} ${social.glow} hover:border-current hover:-translate-y-1`}
                >
                  <span className="text-2xl mb-1">{social.icon}</span>
                  <span className="text-[8px] uppercase tracking-tighter text-zinc-600 font-bold group-hover:text-inherit">
                    {social.name}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* ─── RIGHT: DATA UPLINK FORM ─── */}
          <div className="lg:col-span-8 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 rounded-[2rem] blur-2xl"></div>
            
            <form className="relative bg-[#0a0a0c]/60 border border-zinc-800/50 p-8 md:p-12 rounded-[2.5rem] backdrop-blur-2xl overflow-hidden group">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="relative">
                  <span className="absolute -top-3 left-4 px-2 bg-[#0a0a0c] text-[10px] text-cyan-500 font-bold tracking-widest z-10">01_SENDER_ID</span>
                  <input 
                    type="text" 
                    placeholder="ENTER_NAME" 
                    className="w-full bg-transparent border border-zinc-800 p-4 rounded-xl focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 outline-none transition-all text-white placeholder:text-zinc-800"
                  />
                </div>
                <div className="relative">
                  <span className="absolute -top-3 left-4 px-2 bg-[#0a0a0c] text-[10px] text-purple-500 font-bold tracking-widest z-10">02_EMAIL_LINK</span>
                  <input 
                    type="email" 
                    placeholder="ENTER_EMAIL" 
                    className="w-full bg-transparent border border-zinc-800 p-4 rounded-xl focus:border-purple-500 focus:ring-1 focus:ring-purple-500/20 outline-none transition-all text-white placeholder:text-zinc-800"
                  />
                </div>
              </div>

              <div className="relative mb-8">
                <span className="absolute -top-3 left-4 px-2 bg-[#0a0a0c] text-[10px] text-emerald-500 font-bold tracking-widest z-10">03_MESSAGE_PAYLOAD</span>
                <textarea 
                  rows="6" 
                  placeholder="Any thing you ask..." 
                  className="w-full bg-transparent border border-zinc-800 p-4 rounded-xl focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 outline-none transition-all text-white placeholder:text-zinc-800 resize-none"
                ></textarea>
              </div>

              <button className="relative w-full group py-5 overflow-hidden rounded-2xl transition-all active:scale-[0.98]">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 animate-gradient-x"></div>
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <span className="relative flex items-center justify-center gap-4 text-white font-black uppercase tracking-[0.5em] text-sm">
                   <BiShieldQuarter className="text-xl animate-pulse" />
                    SEND
                </span>
              </button>

              <div className="mt-8 flex items-center justify-between">
                <div className="flex gap-2">
                  <div className="w-1 h-1 bg-cyan-500"></div>
                  <div className="w-1 h-1 bg-zinc-800"></div>
                  <div className="w-1 h-1 bg-zinc-800"></div>
                </div>
              </div>
            </form>
          </div>

        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scanline {
          0% { background-position: 0 0; }
          100% { background-position: 0 100%; }
        }
        .animate-scanline {
          animation: scanline 8s linear infinite;
        }
        .glitch {
          position: relative;
        }
        .glitch::before, .glitch::after {
          content: attr(data-text);
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%;
        }
        .glitch::before {
          left: 2px; text-shadow: -2px 0 #ff00c1;
          clip: rect(44px, 450px, 56px, 0);
          animation: glitch-anim 5s infinite linear alternate-reverse;
        }
        .glitch::after {
          left: -2px; text-shadow: -2px 0 #00fff9;
          clip: rect(44px, 450px, 56px, 0);
          animation: glitch-anim2 5s infinite linear alternate-reverse;
        }
        @keyframes glitch-anim {
          0% { clip: rect(31px, 9999px, 94px, 0); }
          20% { clip: rect(62px, 9999px, 42px, 0); }
          100% { clip: rect(13px, 9999px, 85px, 0); }
        }
        @keyframes glitch-anim2 {
          0% { clip: rect(65px, 9999px, 100px, 0); }
          20% { clip: rect(10px, 9999px, 53px, 0); }
          100% { clip: rect(80px, 9999px, 20px, 0); }
        }
        .animate-gradient-x {
          background-size: 200% 100%;
          animation: gradient-x 3s linear infinite;
        }
        @keyframes gradient-x {
          0% { background-position: 0% 0%; }
          100% { background-position: -200% 0%; }
        }
      `}} />
    </section>
  );
};

export default ContactSection;