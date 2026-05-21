/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Terminal, Menu, X, ArrowUpRight, Compass, ShieldCheck } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import Hero from './components/Hero';
import Intro from './components/Intro';
import RealitySplit from './components/RealitySplit';
import TechnicalWorld from './components/TechnicalWorld';
import AIWorkshop from './components/AIWorkshop';
import HumanWorld from './components/HumanWorld';
import Resources from './components/Resources';

export default function App() {
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('prologue');
  const [uptime, setUptime] = useState<string>('00:00:00');

  useEffect(() => {
    const startTime = Date.now();
    const interval = setInterval(() => {
      const diff = Date.now() - startTime;
      const hours = Math.floor(diff / 3600000).toString().padStart(2, '0');
      const minutes = Math.floor((diff % 3600000) / 60000).toString().padStart(2, '0');
      const seconds = Math.floor((diff % 60000) / 1000).toString().padStart(2, '0');
      setUptime(`${hours}:${minutes}:${seconds}`);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Track dynamic scroll positioning
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalScroll > 0 ? (window.scrollY / totalScroll) * 100 : 0;
      setScrollProgress(progress);

      // Simple intersection tracker matching indices
      const sections = [
        { id: 'hero-section', name: 'prologue' },
        { id: 'about-speaker', name: 'speaker' },
        { id: 'reality-split', name: 'contrast' },
        { id: 'technical-failed', name: 'technical' },
        { id: 'ai-workshop', name: 'ai-lab' },
        { id: 'human-communication', name: 'human' },
        { id: 'resources-section', name: 'resources' }
      ];

      const scrollPosition = window.scrollY + 200;

      for (const sect of sections) {
        const el = document.getElementById(sect.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sect.name);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToAnchor = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { label: 'Prologue', id: 'hero-section', key: 'prologue' },
    { label: 'Speaker', id: 'about-speaker', key: 'speaker' },
    { label: 'The Conflict', id: 'reality-split', key: 'contrast' },
    { label: 'Technical Side', id: 'technical-failed', key: 'technical' },
    { label: 'AI Workshop', id: 'ai-workshop', key: 'ai-lab' },
    { label: 'Human Side', id: 'human-communication', key: 'human' },
    { label: 'Resources Index', id: 'resources-section', key: 'resources' }
  ];

  return (
    <div className="relative min-h-screen bg-cyber-dark text-white font-sans selection:bg-purple-600/30">
      
      {/* 1. SCROLL-PROGRESS INDICATOR BAR */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 z-50 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      ></div>

      {/* 2. CHIC GLASSMORPHIC HEADER NAVBAR */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[92%] max-w-5xl h-14 rounded-2xl bg-zinc-950/70 backdrop-blur-md border border-white/10 z-40 flex items-center justify-between px-5 select-none transition-transform shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
        
        {/* Title logo (humble, human, literal labels) */}
        <div 
          onClick={() => scrollToAnchor('hero-section')} 
          className="flex items-center gap-2.5 cursor-pointer font-mono font-bold text-xs tracking-tight text-white group border-r border-white/10 pr-4 pointer-events-auto"
        >
          <div className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)] animate-pulse"></div>
          <span className="font-mono tracking-widest text-[10px] sm:text-xs text-white/90 underline underline-offset-4">SEM-LOG: BETA</span>
        </div>

        {/* Desktop Anchor items */}
        <div className="hidden lg:flex items-center gap-1.5 font-mono text-[10px] tracking-tight text-zinc-400">
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => scrollToAnchor(item.id)}
              className={`px-3 py-1.5 rounded-lg transition-colors pointer-events-auto cursor-pointer ${
                activeSection === item.key
                  ? 'bg-white/10 text-white font-semibold border border-white/10'
                  : 'hover:text-zinc-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Dynamic Uptime Badge from template */}
        <div className="hidden sm:flex items-center gap-2.5 px-3 py-1 border border-white/10 bg-zinc-950/60 rounded-full text-[10px] font-mono text-zinc-400">
          <span className="text-white/50 text-[9px] uppercase tracking-wider">Uptime: <span className="text-cyan-400 font-bold">{uptime}</span></span>
        </div>

        {/* Mobile toggle button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-1.5 text-zinc-405 text-zinc-400 hover:text-white transition-colors pointer-events-auto cursor-pointer"
        >
          {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>

      </nav>

      {/* 3. MOBILE DROP-DOWN MENU OVERLAY */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 bg-cyber-dark/95 backdrop-filter backdrop-blur-lg z-30 flex flex-col justify-center px-6 font-mono text-sm space-y-6">
            <div className="flex flex-col space-y-5 text-left border-b border-zinc-900 pb-8 select-none">
              <span className="text-[10px] text-zinc-600 block font-bold uppercase tracking-widest mb-2 font-mono">SEMINAR PLAYLIST</span>
              {navItems.map((item, index) => (
                <button
                  key={item.key}
                  onClick={() => scrollToAnchor(item.id)}
                  className="flex items-center gap-3 text-white text-md tracking-tight hover:text-purple-400 pointer-events-auto py-1"
                >
                  <span className="text-[11px] text-zinc-600">0{index + 1}</span>
                  <span className="font-display font-semibold text-lg">{item.label}</span>
                </button>
              ))}
            </div>

            <div className="pt-4 flex flex-col space-y-2 select-none text-[11px] text-zinc-550 text-zinc-500">
              <p>Speaker: Keerthana (codencovers)</p>
              <p>Interactive student lecture playbook.</p>
            </div>
            
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-full border border-zinc-900 text-zinc-405 group pointer-events-auto cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>
        )}
      </AnimatePresence>

      {/* 4. CONTENT SECTIONS GRID */}
      <main className="relative">
        
        {/* Core Prologue ID */}
        <div id="hero-section">
          <Hero onNextSection={() => scrollToAnchor('about-speaker')} />
        </div>

        {/* Biography Block */}
        <Intro />

        {/* Dramatic Section 1: The Contrast */}
        <div id="reality-split">
          <RealitySplit />
        </div>

        {/* World 1: The Technical Realms */}
        <div id="technical-failed">
          <TechnicalWorld />
        </div>

        {/* World 1 (AI critique workshop) */}
        <AIWorkshop />

        {/* World 2: The Soft Human Mechanics */}
        <div id="human-communication">
          <HumanWorld />
        </div>

        {/* Denouement & Resources index */}
        <Resources onScrollToTop={() => scrollToAnchor('hero-section')} />

      </main>

    </div>
  );
}

