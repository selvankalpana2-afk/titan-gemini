import React from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  Cpu, 
  Globe, 
  Workflow, 
  ArrowRight,
  Github,
  Twitter,
  Linkedin
} from 'lucide-react';
import { GeminiChat } from './components/GeminiChat';

export default function App() {
  return (
    <div className="min-h-screen relative">
      <div className="atmosphere" />
      
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 px-10 py-6 border-b border-white/10 bg-[#020205]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 gemini-gradient rounded-lg flex items-center justify-center">
              <span className="font-black text-xl italic text-white">G</span>
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase italic">TITAN GEMINI</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#features" className="hover:text-cyan-400 transition-colors uppercase tracking-widest text-xs">Features</a>
            <a href="#playground" className="hover:text-cyan-400 transition-colors uppercase tracking-widest text-xs">Playground</a>
            <a href="#vision" className="hover:text-cyan-400 transition-colors uppercase tracking-widest text-xs">Vision</a>
          </div>

          <div className="flex items-center gap-4">
            <button className="px-5 py-2 border border-cyan-500/50 rounded-full text-[10px] font-bold tracking-[0.2em] text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.2)] hover:bg-cyan-500/10 transition-all uppercase">
              Join Beta
            </button>
            <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20"></div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-48 pb-20 px-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-cyan-500 rounded-full shadow-[0_0_8px_#06b6d4]"></span>
              <span className="text-xs font-bold tracking-[0.3em] uppercase text-cyan-500">Architecture v3.0 Now Live</span>
            </div>
            <h1 className="text-7xl md:text-8xl font-black leading-[0.9] tracking-tighter uppercase italic">
              BEYOND THE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">HORIZON</span>
            </h1>
            <p className="text-lg text-white/40 max-w-lg leading-relaxed font-medium">
              Experience the next evolution of tactical intelligence. Explore vast neural landscapes and master unique multimodal abilities.
            </p>
            <div className="flex items-center gap-6 pt-4">
              <button className="px-10 py-4 bg-white text-black font-black text-sm rounded-sm hover:bg-cyan-400 transition-all active:scale-95 uppercase tracking-widest">
                Deploy Now
              </button>
              <button className="px-10 py-4 border border-white/20 font-black text-sm rounded-sm hover:bg-white/5 transition-all text-white uppercase tracking-widest">
                Learn More
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-10 bg-gemini-blue/20 blur-[120px] rounded-full" />
            <div className="relative glass-card aspect-square flex items-center justify-center p-12 overflow-hidden">
               <div className="w-full h-full relative flex items-center justify-center">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute w-64 h-64 border border-white/5 rounded-full"
                  />
                  <motion.div 
                    animate={{ rotate: -360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    className="absolute w-48 h-48 border border-white/10 rounded-full border-dashed"
                  />
                  <div className="w-24 h-24 rounded-full gemini-gradient animate-pulse flex items-center justify-center shadow-[0_0_80px_rgba(66,133,244,0.6)]">
                    <Sparkles className="w-12 h-12 text-white" />
                  </div>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats/Logo Cloud */}
      <section className="py-12 px-10 border-y border-white/10 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center md:justify-between gap-12">
           {[
             { label: 'Active Users', value: '1,248,502' },
             { label: 'Compute Power', value: '8.4 ZETTAFLOPS', color: 'text-cyan-400' },
             { label: 'Global Latency', value: '18MS', color: 'text-green-400' }
           ].map((stat) => (
             <div key={stat.label} className="flex flex-col">
               <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{stat.label}</span>
               <span className={`text-xl font-mono ${stat.color || 'text-white'}`}>{stat.value}</span>
             </div>
           ))}
           <div className="hidden md:flex items-center gap-4 text-xs font-bold text-slate-500">
             <span className="flex items-center gap-2"><div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div> LIVE NODES</span>
             <div className="h-4 w-[1px] bg-white/10"></div>
             <span className="font-mono">V3.0.84-RELEASE</span>
           </div>
        </div>
      </section>

      {/* Playground Section */}
      <section id="playground" className="py-32 px-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 flex flex-col gap-4">
            <h2 className="text-5xl font-black italic tracking-tighter uppercase">OPERATIONAL INTERFACE</h2>
            <p className="text-slate-400 max-w-xl mx-auto leading-relaxed">Direct interaction with the Titan architecture. High-frequency reasoning enabled by default.</p>
          </div>
          <GeminiChat />
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 px-6 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Cpu,
                title: "Incredible Speed",
                desc: "Built on the Flash architecture for near-instant responses across massive contexts."
              },
              {
                icon: Workflow,
                title: "Deep Reasoning",
                desc: "Complex logic and problem solving that surpasses traditional language models."
              },
              {
                icon: Globe,
                title: "Natively Multimodal",
                desc: "Understanding text, code, audio, image, and video from the ground up."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="p-8 glass-card space-y-6 group"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:gemini-gradient group-hover:text-white transition-all duration-500">
                  <feature.icon className="w-6 h-6 text-gemini-blue" />
                </div>
                <h3 className="font-display font-medium text-xl">{feature.title}</h3>
                <p className="text-white/50 leading-relaxed font-light text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/10 mt-32">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-2 space-y-8">
             <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-lg gemini-gradient flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <span className="font-display font-bold text-2xl tracking-tighter">GEMINI</span>
              </div>
              <p className="text-white/40 max-w-sm leading-relaxed">
                Building the most capable and helpful AI for the world. 
                Designed for everyone, everywhere.
              </p>
              <div className="flex gap-6">
                <Twitter className="w-5 h-5 text-white/40 hover:text-white cursor-pointer transition-colors" />
                <Github className="w-5 h-5 text-white/40 hover:text-white cursor-pointer transition-colors" />
                <Linkedin className="w-5 h-5 text-white/40 hover:text-white cursor-pointer transition-colors" />
              </div>
          </div>
          
          <div className="space-y-6">
             <h4 className="font-bold text-xs uppercase tracking-widest text-white/80">Models</h4>
             <ul className="space-y-4 text-sm text-white/40">
               <li><a href="#" className="hover:text-white transition-colors">Gemini Ultra</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Gemini Pro</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Gemini Flash</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Gemini Nano</a></li>
             </ul>
          </div>

          <div className="space-y-6">
             <h4 className="font-bold text-xs uppercase tracking-widest text-white/80">Company</h4>
             <ul className="space-y-4 text-sm text-white/40">
               <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
             </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 text-[10px] uppercase tracking-widest text-white/20 font-mono text-center">
           © 2026 Google AI Studio Showcase. Prototype for demonstration purposes.
        </div>
      </footer>
    </div>
  );
}
