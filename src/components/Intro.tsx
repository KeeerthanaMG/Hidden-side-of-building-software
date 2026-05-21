import { motion } from 'motion/react';
import { Instagram, Linkedin, Calendar, Terminal, Compass, Laptop, Code2 } from 'lucide-react';

export default function Intro() {
  const socialLinks = [
    {
      name: 'LinkedIn',
      icon: <Linkedin size={18} />,
      url: 'https://www.linkedin.com/in/keerthana-m-g-12ba59256/',
      color: 'hover:text-[#0077b5] hover:border-[#0077b5]/50 hover:bg-[#0077b5]/10'
    },
    {
      name: 'Instagram',
      icon: <Instagram size={18} />,
      url: 'https://www.instagram.com/keerthana.codencovers/',
      color: 'hover:text-[#e1306c] hover:border-[#e1306c]/50 hover:bg-[#e1306c]/10'
    },
    {
      name: 'Luma Events',
      icon: <Calendar size={18} />,
      url: 'https://luma.com/user/keerthana1911',
      color: 'hover:text-[#ff4e4e] hover:border-[#ff4e4e]/50 hover:bg-[#ff4e4e]/10'
    }
  ];

  const speakerFocuses = [
    {
      icon: <Code2 className="text-purple-400" size={20} />,
      title: 'Building Side Projects',
      desc: 'Deploying actual code, hitting CORS locks, battling API failures, and using late-night debugging as fuel.'
    },
    {
      icon: <Laptop className="text-cyan-400" size={20} />,
      title: 'Organizing Tech Events',
      desc: 'Bringing students and early engineers together to learn, share struggles, hack on projects, and build network nodes.'
    },
    {
      icon: <Compass className="text-emerald-400" size={20} />,
      title: 'Active Tech Explorer',
      desc: 'Recognizing that software expertise is not about memorizing commands, but about comfortable resilience during failures.'
    }
  ];

  return (
    <section id="about-speaker" className="relative py-28 px-4 bg-cyber-dark text-white overflow-hidden border-t border-zinc-900 snap-section">
      {/* Background soft blurs */}
      <div className="absolute top-[20%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-purple-900/10 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[10%] left-[-10%] w-[35vw] h-[35vw] rounded-full bg-cyan-900/10 blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Avatar and Info Frame */}
          <div className="lg:col-span-5 flex flex-col items-center text-center">
            {/* Circular Profile Image Placeholder */}
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 mb-8">
              {/* Spinning cyberpunk border */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-purple-500/30 animate-[spin_40s_linear_infinite]"></div>
              {/* Outer pulsing glow rings */}
              <div className="absolute inset-2 rounded-full border border-cyan-500/40 animate-pulse-soft"></div>
              {/* Absolute core badge */}
              <div className="absolute inset-4 rounded-full bg-zinc-950 border border-zinc-800 flex flex-col items-center justify-center overflow-hidden">
                {/* Clean, high-fidelity initials vector/icon representing Keerthana */}
                <span className="text-5xl font-mono text-gradient-purple font-black">K</span>
                <span className="text-[10px] font-mono tracking-widest text-zinc-500 mt-2 uppercase">codencovers</span>
                {/* Glow spot */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-purple-500/20 blur-xl pointer-events-none"></div>
              </div>
            </div>

            {/* Approachable name */}
            <h3 className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-white mb-2">
              Keerthana
            </h3>
            <p className="text-sm font-mono text-cyan-400 mb-6 font-medium">
              Student / Developer / Seminar Lead
            </p>

            {/* Social handles list */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-zinc-800 bg-zinc-950/60 text-xs text-zinc-400 transition-all duration-300 pointer-events-auto ${link.color}`}
                >
                  {link.icon}
                  <span className="font-medium">{link.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Bio text & focus cards */}
          <div className="lg:col-span-7 text-left">
            <div className="mb-8">
              <span className="text-xs font-mono font-semibold text-purple-400 uppercase tracking-widest bg-purple-950/40 border border-purple-800/30 px-3 py-1 rounded-full mb-4 inline-block">
                SPEAKER STORY
              </span>
              <h2 className="text-4xl font-bold font-display tracking-tight text-white mb-6">
                “I’m still learning software engineering every single day.”
              </h2>
              <p className="text-zinc-300 font-sans leading-relaxed text-md sm:text-lg mb-4">
                Let's be completely honest: <strong>expert tutorials make coding look incredibly linear.</strong> You import a component, save the file, hit run, and the screen renders flawlessly. But real developers spend their afternoons hunting missing environment tokens, resolving nested dependency bugs, and sorting API delay anomalies.
              </p>
              <p className="text-zinc-400 font-sans leading-relaxed text-sm sm:text-md">
                This seminar isn’t prepped from an ivory tower. It’s written in trenches by someone actively coding projects, hosting communities, running tech workshops, and compiling systems under identical circumstances. I build software which fails, debug it, and discover what tutorials usually skip.
              </p>
            </div>

            {/* Speaker focus cards showing authenticity */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {speakerFocuses.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-4 rounded-xl border border-zinc-800/60 bg-zinc-950/60 transition-colors duration-300 hover:border-zinc-700/60"
                >
                  <div className="mb-3">{item.icon}</div>
                  <h4 className="text-sm font-semibold font-display text-white mb-1.5">{item.title}</h4>
                  <p className="text-xs text-zinc-500 leading-relaxed font-sans">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
