import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, FileCode, Server, ShieldCheck, HeartCrack, Flame, CornerDownRight } from 'lucide-react';

export default function RealitySplit() {
  const [activeTab, setActiveTab] = useState<'fetch' | 'deploy' | 'state'>('fetch');

  const comparisonData = {
    fetch: {
      title: 'Data Fetching',
      tutorial: {
        code: `// Flawless fetch from Tutorial Part 1
const fetchUser = async () => {
  const res = await fetch('/api/user');
  const user = await res.json();
  setUser(user);
};`,
        elements: [
          'Immediate JSON response (0ms local ping)',
          'No authentication layers required',
          'Perfect internet connectivity is assumed',
          'Returns exactly what the client requested'
        ]
      },
      reality: {
        code: `// Bulletproof production data handler
import { withExponentialBackoff } from '../utils/retry';

const fetchUserWithRetry = async (id, tries = 3) => {
  try {
    const bearer = process.env.API_SECRET;
    if (!bearer) throw new Error("Key missing!");
    
    const res = await fetch(\`\${URL}/api/v1/user/\${id}\`, {
      headers: { 'Authorization': \`Bearer \${bearer}\` }
    });
    
    if (res.status === 429) return handleThrottle(id, fetchUserWithRetry);
    if (!res.ok) throw new Error(\`API returned \${res.status}\`);
    
    return await res.json();
  } catch (err) {
    if (tries > 1) {
      return await withExponentialBackoff(() => fetchUserWithRetry(id, tries - 1));
    }
    // Fallback UI or local persistent storage
    return fetchLocalFallbackStorage(id);
  }
};`,
        elements: [
          'Downstream HTTP 504 Gateway Timeout',
          'Strict Bearer token validation and TLS layers',
          'Aggressive rate limiters (429 Too Many Requests)',
          'Complex local caching and persistent offline fallbacks'
        ]
      }
    },
    deploy: {
      title: 'Deployments',
      tutorial: {
        code: `# Easiest command you will ever run
$ npm run deploy

# Output:
# [✓] Compiled successfully!
# [✓] App uploaded to cloud.
# Visit: https://perfect-app.com 🚀`,
        elements: [
          'Zero platform configuration required',
          'Deploy takes 4 seconds flat',
          'Never encounters bundling or transpilation issues',
          'Localhost environment perfectly mimics cloud runtime'
        ]
      },
      reality: {
        code: `# The Cold Hard Production Log
$ npm run build

Failed to compile.
Error: Invalid absolute paths found in /node_modules/@radix-ui/react-icons/dist/index.js
ESM import cannot resolve module '../package.json'
at node_modules/vite/dist/node/chunks/dep-H34.js:142:12

$ cat .env
# Database Credentials? (Oops, added to gitignore)
# PORT 3000 conflicts with local daemon process
# Client-side code tries to call localhost backend routes from browser`,
        elements: [
          'ESM and CJS module structure resolution failure',
          'API secrets not configured or loaded into production keys',
          'Server crashes on boot due to strict environment limits',
          'Nginx reverse proxy proxy-buffering header configuration error'
        ]
      }
    },
    state: {
      title: 'State Handling',
      tutorial: {
        code: `// Simple counter with standard State HOOK
import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}`,
        elements: [
          'State fits fully inside a single file',
          'Component never triggers infinite loop renders',
          'User only types exactly 1 character per minute',
          'Zero race conditions between asynchronous states'
        ]
      },
      reality: {
        code: `// Guarding against race conditions & hydration mismatches
import { useEffect, useRef, useSyncExternalStore } from 'react';

export function RealTimeCounter() {
  const countRef = useRef(0);
  // Prevent infinite loops inside effect listeners
  useEffect(() => {
    let active = true;
    const syncState = async () => {
      const data = await fetchCurrentCount();
      if (active) {
        countRef.current = data;
        // React 19 micro-optimizations
      }
    };
    syncState();
    return () => { active = false; };
  }, []); // Strictly stabilize array variables

  return <div>Synced Count: {countRef.current}</div>;
}`,
        elements: [
          'Client-server hydration mismatch on date headers',
          'Two rapid clicks trigger parallel asynchronous network race requests',
          'Uncontrolled component re-renders exhaust API allotments',
          'Component triggers rendering loop during parent mutations'
        ]
      }
    }
  };

  return (
    <section className="relative py-28 px-4 bg-zinc-950/40 text-white overflow-hidden border-t border-zinc-900 snap-section">
      {/* Aesthetic blur dots */}
      <div className="absolute top-[40%] left-[-15%] w-[40vw] h-[40vw] rounded-full bg-red-950/15 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[-15%] w-[40vw] h-[40vw] rounded-full bg-emerald-950/15 blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-semibold text-red-500 uppercase tracking-widest bg-red-950/40 border border-red-900/30 px-3 py-1 rounded-full mb-4 inline-block">
            THE CONTRAST
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold font-display tracking-tight text-white mb-6">
            Software Looks Simple… <br />
            <span className="text-gradient-pink font-semibold">Until You Build It</span>
          </h2>
          <p className="text-zinc-400 font-sans leading-relaxed text-md">
            Tutorials teach you how to write lines of clean, linear logic. Real software teaches you how to design safety nets around an unpredictably offline world. Click tabs to switch concepts.
          </p>
        </div>

        {/* Tab switch buttons */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-xl bg-zinc-900 border border-zinc-800">
            {(Object.keys(comparisonData) as Array<keyof typeof comparisonData>).map((key) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-5 py-2.5 rounded-lg text-xs font-mono tracking-wide font-medium transition-all duration-300 pointer-events-auto cursor-pointer ${
                  activeTab === key
                    ? 'bg-zinc-800 text-white shadow-[0_0_10px_rgba(255,255,255,0.05)] border-t border-white/5'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {comparisonData[key].title}
              </button>
            ))}
          </div>
        </div>

        {/* Tab content viewer */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch select-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeTab}-tutorial`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -25 }}
              transition={{ duration: 0.4 }}
              className="glass-panel text-left p-6 sm:p-8 rounded-2xl border-emerald-500/10 hover:border-emerald-500/25 transition-all duration-500 relative flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest">
                    <CheckCircle2 size={14} />
                    <span>The Tutorial World</span>
                  </span>
                  <span className="text-[10px] font-mono text-zinc-600 bg-zinc-900 px-2 py-0.5 rounded">Happy Path</span>
                </div>
                
                <h3 className="text-xl font-bold font-display text-zinc-100 mb-6">
                  “Works on my machine”
                </h3>

                {/* Simulated Code Editor */}
                <div className="rounded-xl bg-zinc-950 border border-zinc-900 p-4 font-mono text-[11px] sm:text-xs text-zinc-300 mb-6 max-h-[220px] overflow-auto leading-relaxed">
                  <div className="flex items-center justify-between border-b border-zinc-900 pb-2 mb-3">
                    <div className="flex items-center gap-1.5">
                      <FileCode size={12} className="text-emerald-500" />
                      <span className="text-[10px] text-zinc-500">demo.js</span>
                    </div>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  </div>
                  <pre className="text-zinc-300">{comparisonData[activeTab].tutorial.code}</pre>
                </div>

                {/* Elements Checklist */}
                <ul className="space-y-3.5 mb-8">
                  {comparisonData[activeTab].tutorial.elements.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-zinc-400 font-sans leading-relaxed">
                      <CheckCircle2 size={13} className="text-emerald-500 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Meme Indicator */}
              <div className="bg-emerald-950/20 border border-emerald-900/30 p-3 rounded-lg flex items-center gap-3">
                <ShieldCheck size={18} className="text-emerald-400 shrink-0" />
                <p className="text-[11px] text-emerald-300 font-sans leading-relaxed">
                  Perfect conditions, zero delays, infinite bandwidth. Perfect for passing quizzes, dangerous for landing deployments.
                </p>
              </div>

              {/* Glow spots */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-emerald-500/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeTab}-reality`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 25 }}
              transition={{ duration: 0.4 }}
              className="glass-panel text-left p-6 sm:p-8 rounded-2xl border-red-500/10 hover:border-red-500/25 transition-all duration-500 relative flex flex-col justify-between group glow-red"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="flex items-center gap-2 text-xs font-mono font-bold text-red-400 uppercase tracking-widest">
                    <XCircle size={14} className="animate-spin text-red-500" />
                    <span>The Real World</span>
                  </span>
                  <span className="text-[10px] font-mono text-zinc-500 bg-red-950/30 border border-red-500/20 px-2 py-0.5 rounded">Fallback Mode</span>
                </div>

                <h3 className="text-xl font-bold font-display text-zinc-100 mb-6">
                  “99 little bugs in the code…”
                </h3>

                {/* Simulated Code Editor */}
                <div className="rounded-xl bg-zinc-950 border border-zinc-900 p-4 font-mono text-[11px] sm:text-xs text-zinc-300 mb-6 max-h-[220px] overflow-auto leading-relaxed">
                  <div className="flex items-center justify-between border-b border-zinc-900 pb-2 mb-3">
                    <div className="flex items-center gap-1.5">
                      <Server size={12} className="text-red-500" />
                      <span className="text-[10px] text-zinc-500">production_handler.js</span>
                    </div>
                    <span className="flex gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping"></span>
                    </span>
                  </div>
                  <pre className="text-zinc-400">{comparisonData[activeTab].reality.code}</pre>
                </div>

                {/* Elements Checklist */}
                <ul className="space-y-3.5 mb-8">
                  {comparisonData[activeTab].reality.elements.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-zinc-400 font-sans leading-relaxed">
                      <XCircle size={13} className="text-red-500 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Meme Indicator */}
              <div className="bg-red-950/20 border border-red-900/30 p-3 rounded-lg flex items-center gap-3">
                <HeartCrack size={18} className="text-red-400 shrink-0" />
                <p className="text-[11px] text-red-300 font-sans leading-relaxed">
                  “Take one down, patch it around, 127 bugs in the code.” Welcome to reality, where edge cases define your core architecture.
                </p>
              </div>

              {/* Glow spots */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-red-500/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Floating summary badge */}
        <div className="mt-14 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-400 font-mono">
          <Flame size={12} className="text-red-500 animate-pulse" />
          <span>The goal of this seminar is to bridge this exact gap.</span>
          <CornerDownRight size={10} className="text-zinc-600" />
        </div>

      </div>
    </section>
  );
}
