import { motion } from 'motion/react';
import { ChevronDown, Sparkles, AlertTriangle, Monitor, Play, ShieldAlert } from 'lucide-react';
import BackgroundChaos from './BackgroundChaos';

interface HeroProps {
  onNextSection: () => void;
}

export default function Hero({ onNextSection }: HeroProps) {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden bg-cyber-dark text-white snap-section">
      {/* Cinematic chaos backdrop */}
      <BackgroundChaos />

      {/* Grid Pattern mask overlay */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.06)_0%,transparent_60%)]"></div>

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center select-none">
        {/* Seminar Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-950 border border-zinc-800 text-xs text-cyber-purple font-mono mb-8 sm:mb-10 shadow-[0_0_15px_rgba(139,92,246,0.15)] glow-purple tracking-wider uppercase"
        >
          <Sparkles size={12} className="animate-pulse text-purple-400" />
          <span>Interactive Student Seminar • 1-Hour Session</span>
        </motion.div>

        {/* Headline with custom tracking and font pairings */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-7xl font-bold font-display tracking-tight text-white leading-[1.08] mb-6 mb-8 max-w-3xl"
        >
          The Hidden Side of <br />
          <span className="text-gradient-purple font-extrabold animate-pulse-soft bg-[length:200%_auto]">
            Building Software
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-2xl text-zinc-400 font-sans tracking-tight max-w-2xl leading-relaxed mb-10"
        >
          What tutorials <span className="text-zinc-200 border-b border-red-500/50 pb-0.5">don’t teach</span> developers.
        </motion.p>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4 justify-center"
        >
          <button
            onClick={onNextSection}
            className="group relative flex items-center gap-2.5 px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium rounded-xl hover:from-purple-500 hover:to-indigo-500 transition-all duration-300 shadow-xl shadow-purple-950/20 glow-purple overflow-hidden tracking-normal cursor-pointer"
          >
            {/* Ambient sliding light flare */}
            <div className="absolute inset-0 w-1/2 h-full bg-white/10 skew-x-[-25deg] -translate-x-full group-hover:translate-x-[250%] transition-transform duration-1000"></div>
            <span>Enter the Reality</span>
            <Play size={14} className="fill-current" />
          </button>
        </motion.div>
      </div>

      {/* Floating Status Bar / Bottom Aesthetic (No Telemetry, strictly literal) */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 hidden md:flex items-center gap-6 px-4 py-2 rounded-full border border-zinc-800/60 bg-zinc-950/50 text-[10px] text-zinc-500 font-mono select-none">
        <div className="flex items-center gap-1.5">
          <Monitor size={11} className="text-purple-400" />
          <span>Interactive Playbook</span>
        </div>
        <div className="w-1.5 h-1.5 rounded-full bg-zinc-800"></div>
        <div className="flex items-center gap-1.5">
          <AlertTriangle size={11} className="text-red-400" />
          <span>99 Little Bugs...</span>
        </div>
        <div className="w-1.5 h-1.5 rounded-full bg-zinc-800"></div>
        <div className="flex items-center gap-1.5">
          <ShieldAlert size={11} className="text-amber-400" />
          <span>Production Reality Check</span>
        </div>
      </div>

      {/* Glowing Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        onClick={onNextSection}
        className="absolute bottom-8 cursor-pointer flex flex-col items-center gap-2 select-none"
      >
        <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Scroll to Reveal</span>
        <div className="w-6 h-10 rounded-full border-2 border-zinc-700 p-1 flex justify-center">
          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1.5 h-1.5 rounded-full bg-purple-500"
          />
        </div>
        <ChevronDown size={14} className="text-zinc-500" />
      </motion.div>
    </section>
  );
}
