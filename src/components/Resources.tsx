import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Compass, ExternalLink, ArrowUp, Award, Laptop, 
  Terminal, ShieldCheck, Heart, GitBranch, TerminalSquare, AlertTriangle 
} from 'lucide-react';
import { RESOURCES } from '../data';

interface ResourcesProps {
  onScrollToTop: () => void;
}

export default function Resources({ onScrollToTop }: ResourcesProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { key: 'all', name: 'All Resources' },
    { key: 'backend', name: 'Backend Fundamentals' },
    { key: 'frontend', name: 'Frontend Performance' },
    { key: 'ai', name: 'AI & Code Quality' },
    { key: 'ops', name: 'Debugging & Env' },
    { key: 'communications', name: 'Developer Comms' },
    { key: 'writing', name: 'Technical Docs' },
    { key: 'community', name: 'Open Source Guides' },
    { key: 'design', name: 'System & UX Design' }
  ];

  // Helper matching the categories schema
  const filteredResources = activeCategory === 'all'
    ? RESOURCES
    : RESOURCES.filter(res => {
        if (activeCategory === 'design') {
          return res.category === 'design' || res.category === 'general';
        }
        return res.category === activeCategory;
      });

  return (
    <section id="resources-section" className="relative bg-cyber-dark text-white select-none">
      
      {/* ----------------- PART 5: CINEMATIC CONCLUSION ----------------- */}
      <div className="relative py-32 px-4 border-t border-zinc-900 overflow-hidden bg-gradient-to-b from-cyber-dark to-zinc-950">
        
        {/* Abstract graphics */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] rounded-full bg-purple-900/5 blur-[150px] pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl mx-auto text-center select-none">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-purple-500/25 bg-zinc-950/80 text-xs font-mono text-purple-400 mb-8 shadow-lg shadow-purple-950/20"
          >
            <Award size={13} className="text-purple-400" />
            <span>Seminar Denouement • Synthesized Insight</span>
          </motion.div>

          {/* Core conclusion headings */}
          <h2 className="text-3xl sm:text-5xl font-bold font-display tracking-tight text-white mb-8 leading-tight">
            Software Is Not Just Coding. <br />
            <span className="text-gradient-purple font-extrabold">It’s Handling Reality.</span>
          </h2>

          <div className="max-w-2xl mx-auto space-y-6 text-zinc-400 font-sans leading-relaxed text-sm sm:text-md mb-14">
            <p>
              In our 1-hour seminar, we crossed two vast paths. We exposed how OTP gateways congest under network latency, how database threads lock under sudden demand spikes, how CDN caching transforms loading states, and how AI prompt loops can easily decay codebase architecture if left unsupervised.
            </p>
            <p>
              But more importantly, we realized that the best technical architecture fails without <strong>human empathy.</strong> Writing structured bug requests, designing clean progressive interfaces, public blogging, and attending local tech circles are what truly forge professional competence.
            </p>
          </div>

          {/* Exact requested high-typography quote card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-8 sm:p-12 max-w-3xl mx-auto relative group shadow-[0_0_30px_rgba(139,92,246,0.06)]"
          >
            {/* Minimal glowing trace */}
            <div className="absolute inset-0 rounded-2xl border border-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

            <p className="text-2xl sm:text-4xl font-serif italic text-white leading-relaxed mb-6">
              “Tutorials teach us how to build features. <br />
              <span className="text-gradient-pink font-semibold">Real software teaches us how to handle reality.”</span>
            </p>
            <p className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase">
              Core Seminar Thesis • Keerthana
            </p>
          </motion.div>

        </div>
      </div>


      {/* ----------------- PART 6: RESOURCES DIRECTORY ----------------- */}
      <div className="relative py-24 px-4 bg-zinc-950 border-t border-zinc-900 overflow-hidden">
        
        <div className="max-w-6xl mx-auto relative z-10">
          
          <div className="text-center mb-16">
            <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-widest bg-cyan-950/40 border border-cyan-900/30 px-3 py-1 rounded-full mb-4 inline-block">
              CURATED DIRECTORY
            </span>
            <h3 className="text-2xl sm:text-4xl font-bold font-display tracking-tight text-white mb-4">
              Explore Deeper Post-Seminar Resources
            </h3>
            <p className="text-zinc-500 text-sm max-w-xl mx-auto leading-relaxed">
              Curated guides, tools, specifications, and references to continue expanding your engineering understanding beyond basic tutorials.
            </p>
          </div>

          {/* Interactive filter rail */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12 max-w-4xl mx-auto select-none">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-3.5 py-1.5 rounded-lg text-[10px] sm:text-xs font-mono tracking-tight font-medium transition-all duration-200 pointer-events-auto cursor-pointer ${
                  activeCategory === cat.key
                    ? 'bg-cyan-950 text-cyan-400 border border-cyan-500/35 shadow-[0_0_12px_rgba(34,211,238,0.15)]'
                    : 'bg-zinc-900/40 text-zinc-400 border border-zinc-900 hover:text-zinc-200 hover:border-zinc-800'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Resources Grid layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 select-none items-stretch">
            {filteredResources.map((res) => (
              <div
                key={res.id}
                className="p-5 rounded-2xl border border-zinc-900 bg-zinc-950/60 flex flex-col justify-between group hover:border-zinc-800 transition-all duration-300 hover:-translate-y-0.5"
              >
                <div>
                  {/* Category tag */}
                  <span className="text-[9px] font-mono font-bold text-zinc-500 bg-zinc-900/50 border border-zinc-900 px-2 py-0.5 rounded uppercase tracking-wider mb-3 inline-block">
                    {res.category}
                  </span>
                  
                  <h4 className="text-md font-bold font-display text-white mb-2 leading-snug group-hover:text-cyan-400 transition-colors">
                    {res.title}
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed mb-6 font-sans">
                    {res.description}
                  </p>
                </div>

                <a
                  href={res.url}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 w-full py-2 bg-zinc-900/40 hover:bg-zinc-800/60 text-zinc-300 hover:text-white font-mono text-[10px] font-semibold border border-zinc-900 rounded-lg transition-colors pointer-events-auto group-hover:border-zinc-850"
                >
                  <span>Explore Reference Source</span>
                  <ExternalLink size={11} className="group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            ))}
          </div>

        </div>
      </div>


      {/* ----------------- APPROACHABLE FOOTER ----------------- */}
      <footer className="relative py-12 px-4 border-t border-zinc-900/60 bg-cyber-dark text-[11px] text-zinc-500 font-mono select-none">
        
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          
          <div className="text-left">
            <p className="font-display font-medium text-white text-xs mb-1.5 flex items-center gap-1.5">
              <TerminalSquare size={13} className="text-purple-400" />
              <span>The Hidden Side of Building Software</span>
            </p>
            <p className="text-[10px] opacity-80 leading-normal">
              A 1-hour student technical seminar designed by Keerthana.
            </p>
          </div>

          {/* Social credits handles */}
          <div className="flex gap-4 items-center">
            <a 
              href="https://www.linkedin.com/in/keerthana-m-g-12ba59256/" 
              target="_blank" 
              referrerPolicy="no-referrer"
              rel="noopener noreferrer" 
              className="hover:text-purple-400 transition-colors pointer-events-auto cursor-pointer"
            >
              LinkedIn
            </a>
            <span>•</span>
            <a 
              href="https://www.instagram.com/keerthana.codencovers/" 
              target="_blank" 
              referrerPolicy="no-referrer"
              rel="noopener noreferrer" 
              className="hover:text-pink-400 transition-colors pointer-events-auto cursor-pointer"
            >
              Instagram
            </a>
            <span>•</span>
            <a 
              href="https://luma.com/user/keerthana1911" 
              target="_blank" 
              referrerPolicy="no-referrer"
              rel="noopener noreferrer" 
              className="hover:text-red-400 transition-colors pointer-events-auto cursor-pointer"
            >
              Luma Events
            </a>
          </div>

          {/* Return to top */}
          <button
            onClick={onScrollToTop}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-950/60 text-[10px] text-zinc-400 hover:text-white hover:border-zinc-700 transition-all cursor-pointer pointer-events-auto"
          >
            <span>Return to Top</span>
            <ArrowUp size={11} />
          </button>

        </div>
      </footer>

    </section>
  );
}
