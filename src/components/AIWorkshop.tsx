import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, ShieldCheck, Flame, Cpu, ToggleLeft, 
  ToggleRight, CornerDownRight, CheckCircle, X, Code, Sparkles, BookOpen, ChevronRight
} from 'lucide-react';

export default function AIWorkshop() {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [showTrashPreview, setShowTrashPreview] = useState<boolean>(true);

  const steps = [
    {
      id: 1,
      title: 'Think Before Prompting',
      subtitle: 'Set semantic boundaries first.',
      badPrompt: '“make a full ecommerce dashboard app with payment and charts and databases”',
      badExplanation: 'Vague prompts generate giant monolithic files filled with mock state variables, non-standard dependencies, and syntax errors.',
      goodPrompt: '“design a stateless pricing card component with strict TypeScript layout, accepting active tier selections as props”',
      goodCode: `// Explicit, bounded scope interfaces
export interface PricingCardProps {
  tierName: string;
  price: number;
  features: string[];
  isPopular?: boolean;
  onSelect: (tier: string) => void;
}`,
      goodExplanation: 'Declaring types explicitly forces the AI client to compile modular properties, preventing API key leaks and logic-merging issues.'
    },
    {
      id: 2,
      title: 'Build Small Modular Pieces',
      subtitle: 'Break down complex logic paths.',
      badPrompt: '“write my full server.ts handling auth, payments, emails, maps, and database writes”',
      badExplanation: 'Giant scripts exceed token windows, dropping important imports and triggering syntax compilation failures.',
      goodPrompt: '“create a simple exponential backoff retry helper as a pure utility function. Exclude state.”',
      goodCode: `// Pure, clean, testable logic helper chunk
export function applyBackoff(retryCount: number): number {
  const baseDelay = 1000;
  return baseDelay * Math.pow(2, retryCount) + Math.random() * 200;
}`,
      goodExplanation: 'Separating visual containers from calculations simplifies unit testing and makes refactoring painless.'
    },
    {
      id: 3,
      title: 'Read Generated Code Carefully',
      subtitle: 'Treat AI as a junior copywriter.',
      badPrompt: 'Blind copy-pasting code instantly without reviewing external libraries.',
      badExplanation: 'AI loves using deprecated React hooks, imaginary methods, and insecure patterns (like module variables initialized at load time instead of lazily).',
      goodPrompt: 'Analyzing state dependency variables and memory reference arrays.',
      goodCode: `// React 18+ strict reference stability checks
useEffect(() => {
  let isMounted = true;
  // Always release listeners in cleanup to prevent leaks
  return () => { isMounted = false; };
}, []);`,
      goodExplanation: 'Review imports, verify React dependency arrays, confirm backend port binds hold safely, and verify database pool limits.'
    },
    {
      id: 4,
      title: 'Refactor AI-Generated Code',
      subtitle: 'Clean up imports and global states.',
      badPrompt: 'Leaving three different versions of the same React library or un-typed module declarations inside files.',
      badExplanation: 'AI code is typically repetitive. It often repeats identical inline styles or duplicates data arrays instead of extracting them to files.',
      goodPrompt: 'Extracting helpers to data.ts, naming exports, and enforcing styles.',
      goodCode: `// Extracted and consolidated layout styles
export const CONTAINER_CLASSES = "p-6 rounded-2xl bg-zinc-900 border border-zinc-800";
export const TITLE_CLASSES = "font-display text-lg font-bold text-white";`,
      goodExplanation: 'Extract utility functions into helper scripts, separate mock data lists into config files, and reuse common styles.'
    },
    {
      id: 5,
      title: 'Debug Yourself Before Asking AI',
      subtitle: 'Synthesize compiler error traces.',
      badPrompt: 'Pasting a 500-line console dump asking “fix this error please” which returns another broken version.',
      badExplanation: 'Blindly copying errors back to LLMs causes an infinite cycle of changing random lines and injecting secondary bugs.',
      goodPrompt: 'Isolating errors with line checkpoints and examining stack traces.',
      goodCode: `// Read line-by-line compiler logs
$ npm run lint
// src/components/Card.tsx:28:15 
// Type 'undefined' is not assignable to type 'string'.
// => Action: Add optional chaining (user?.name)`,
      goodExplanation: 'Identify the exact line number, trace the reference variable, and check if an import is missing before asking for help.'
    },
    {
      id: 6,
      title: 'Use AI to Learn, Not to Replace Thinking',
      subtitle: 'Synthesize the mechanics.',
      badPrompt: '“Write the code so I can pass my assignment without reading it.”',
      badExplanation: 'If you never understand the code you ship, you will crumble during production outages or interview questions.',
      goodPrompt: '“Explain the difference between useMemo and useCallback for thread optimization.”',
      goodCode: `// useMemo caches return VALUES of expensive functions
const parsedData = useMemo(() => calculateStats(list), [list]);

// useCallback caches the FUNCTION REFERENCE itself
const handleClick = useCallback(() => fireLog(), []);`,
      goodExplanation: 'Treat AI as your personal, patient, technical coach. Ask "Why did you use this pattern?" or "How does this scale?" to double your engineering value!'
    }
  ];

  return (
    <section id="ai-workshop" className="relative py-28 px-4 bg-cyber-dark text-white overflow-hidden border-t border-zinc-900 snap-section">
      <div className="absolute top-[10%] left-[-10%] w-[35vw] h-[35vw] bg-purple-900/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[10%] right-[-10%] w-[35vw] h-[35vw] bg-indigo-950/10 blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-semibold text-purple-400 uppercase tracking-widest bg-purple-950/40 border border-purple-800/30 px-3 py-1 rounded-full mb-4 inline-block">
            REALITY CHECK
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-display tracking-tight text-white mb-6">
            AI Can Build Fast — <br />
            <span className="text-gradient-pink font-semibold">And Also Create Trash Fast</span>
          </h2>
          <p className="text-zinc-400 font-sans leading-relaxed text-md">
            Copilot and ChatGPT compile drafts in seconds, but copying unverified blocks leads to unmaintainable spaghetti code. True engineers use AI to accelerate their thinking, not bypass it.
          </p>
        </div>

        {/* 1. Comparison Board: Garbage generated by AI vs Engineered Software */}
        <div className="mb-20">
          <div className="flex justify-between items-center mb-6">
            <span className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
              <Cpu size={14} />
              <span>THE ARCHITECTURAL SPLIT SCREEN</span>
            </span>
            <button
              onClick={() => setShowTrashPreview(!showTrashPreview)}
              className="flex items-center gap-2 group text-xs font-mono text-cyan-400 hover:text-cyan-300 pointer-events-auto cursor-pointer"
            >
              <span>Switch View Mode</span>
              {showTrashPreview ? (
                <ToggleRight size={24} className="text-cyan-400" />
              ) : (
                <ToggleLeft size={24} className="text-zinc-600 animate-pulse" />
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch select-none">
            {/* Column A: Trash AI outputs */}
            <div className={`glass-panel p-6 sm:p-8 rounded-2xl border-red-500/10 transition-all duration-500 flex flex-col justify-between ${showTrashPreview ? 'opacity-100' : 'opacity-30'}`}>
              <div>
                <div className="flex justify-between items-center border-b border-zinc-900 pb-3 mb-4">
                  <span className="text-xs font-mono font-bold text-red-500 flex items-center gap-1.5 uppercase tracking-wide">
                    ⚠️ The Trash Loop (Unsupervised AI)
                  </span>
                  <span className="text-[9px] font-mono bg-red-950/30 text-red-400 px-2 py-0.5 rounded border border-red-500/20">Spaghetti Code</span>
                </div>

                <p className="text-sm text-zinc-300 font-sans leading-relaxed mb-4">
                  <strong>Classic Monolith:</strong> 1200 lines crammed inside a single file with generic inline styles and duplicated elements. Broken React renders compile loops endlessly.
                </p>

                {/* Simulated directory structure */}
                <div className="rounded-xl bg-zinc-950 p-4 border border-zinc-900 font-mono text-xs text-zinc-400 leading-relaxed mb-6">
                  <span className="text-zinc-600 text-[10px] block border-b border-zinc-900 pb-1 mb-2">Workspace folder Structure:</span>
                  <p className="text-red-400/90 text-xs">✗ /src/App.tsx <span className="text-zinc-600 text-[10px]">(Contains everything: styles, components, services, models)</span></p>
                  <p className="text-zinc-500 text-xs">✗ /src/Button.tsx <span className="text-zinc-600 text-[10px]">(Duplicated Button component)</span></p>
                  <p className="text-zinc-500 text-xs">✗ /src/Button2.tsx <span className="text-zinc-600 text-[10px]">(Another duplicate button with different spacing)</span></p>
                </div>

                {/* Pain Points */}
                <ul className="text-xs text-zinc-400 space-y-3.5 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-semibold">•</span>
                    <span>Nested states changing inside components trigger endless rendering loops.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-semibold">•</span>
                    <span>No modular folders or typescript definitions. Variables are un-typed.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-semibold">•</span>
                    <span>Hardcoded tokens and sensitive API keys committed directly to frontend modules.</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 bg-red-950/20 border border-red-950/40 p-3 rounded-lg text-[11px] text-red-300">
                "It works on local, but fails in production because of missing configurations."
              </div>
            </div>

            {/* Column B: Engineered Code */}
            <div className={`glass-panel p-6 sm:p-8 rounded-2xl border-emerald-500/10 transition-all duration-500 flex flex-col justify-between ${!showTrashPreview ? 'opacity-100 glow-purple border-purple-500/20' : 'opacity-30'}`}>
              <div>
                <div className="flex justify-between items-center border-b border-zinc-900 pb-3 mb-4">
                  <span className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1.5 uppercase tracking-wide">
                    ✓ The Engineered Architecture
                  </span>
                  <span className="text-[9px] font-mono bg-emerald-950/30 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20">Production-Ready</span>
                </div>

                <p className="text-sm text-zinc-300 font-sans leading-relaxed mb-4">
                  <strong>Modular Segregation:</strong> Concise components with strict props schemas. Separate state machines, lazy hooks, and standardized style utilities.
                </p>

                {/* Clean directories */}
                <div className="rounded-xl bg-zinc-950 p-4 border border-zinc-900 font-mono text-xs text-zinc-400 leading-relaxed mb-6">
                  <span className="text-zinc-600 text-[10px] block border-b border-zinc-900 pb-1 mb-2">Workspace folder Structure:</span>
                  <p className="text-emerald-400 font-semibold">✓ /src/types.ts <span className="text-zinc-650 text-[10px] text-zinc-500">(Centralized schemas)</span></p>
                  <p className="text-purple-400">✓ /src/components/Card.tsx <span className="text-zinc-500 text-[10px]">(Modular visual block)</span></p>
                  <p className="text-cyan-400">✓ /src/hooks/useData.ts <span className="text-zinc-500 text-[10px]">(Clean lazy fetcher)</span></p>
                </div>

                {/* Pros */}
                <ul className="text-xs text-zinc-400 space-y-3.5 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>Clear separation of concerns: state and styling are isolated.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>Consistent naming patterns and robust responsive properties.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>Secrets processed server-side (Vite proxies used securely).</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 bg-emerald-950/20 border border-emerald-950/40 p-3 rounded-lg text-[11px] text-emerald-300">
                "Optimized build compiles cleanly, preserving performance and bandwidth."
              </div>
            </div>
          </div>
        </div>

        {/* 2. Interactive Workshop steps */}
        <div className="glass-panel-heavy rounded-3xl border-purple-500/10 p-6 sm:p-10 text-left">
          <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest block mb-4 flex items-center gap-1">
            <Sparkles size={11} className="text-purple-400" />
            <span>Futuristic Engineering Workshop</span>
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-white mb-8">
            How to Build Good Software Using AI
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start select-none">
            
            {/* Step navigation rail */}
            <div className="lg:col-span-4 space-y-2.5">
              {steps.map((st) => (
                <button
                  key={st.id}
                  onClick={() => setActiveStep(st.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all duration-300 flex items-center justify-between group pointer-events-auto cursor-pointer ${
                    activeStep === st.id
                      ? 'bg-purple-950/30 text-white border-purple-500/40 shadow-lg shadow-purple-950/10'
                      : 'border-zinc-900/60 text-zinc-400 hover:bg-zinc-900/30 hover:border-zinc-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-6 h-6 rounded-md flex items-center justify-center font-mono text-xs font-bold ${
                      activeStep === st.id ? 'bg-purple-600 text-white' : 'bg-zinc-900 text-zinc-500 group-hover:text-zinc-300'
                    }`}>
                      0{st.id}
                    </span>
                    <span className="text-xs font-bold leading-tight font-sans">{st.title}</span>
                  </div>
                  <ChevronRight size={14} className={`text-zinc-600 transition-transform ${activeStep === st.id ? 'translate-x-1 text-purple-400' : ''}`} />
                </button>
              ))}
            </div>

            {/* Step details panel */}
            <div className="lg:col-span-8 bg-zinc-950/80 rounded-2xl border border-zinc-900 p-5 sm:p-7 relative select-none">
              
              <AnimatePresence mode="wait">
                {steps.map((st) => st.id === activeStep && (
                  <motion.div
                    key={st.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    {/* Header */}
                    <div>
                      <span className="text-[9px] font-mono bg-zinc-900 text-zinc-500 px-2.5 py-1 rounded border border-zinc-800 uppercase tracking-widest mb-2 inline-block">
                        Step 0{st.id} • {st.subtitle}
                      </span>
                      <h4 className="text-lg font-bold font-display text-white">{st.title}</h4>
                    </div>

                    {/* Split content */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                      
                      {/* Sloppy path */}
                      <div className="p-4 rounded-xl border border-red-500/10 bg-red-950/5 flex flex-col justify-between">
                        <div>
                          <span className="text-[9px] font-mono text-red-400 uppercase font-bold tracking-widest block mb-2">
                            ✗ Vague Slop Approach
                          </span>
                          <p className="text-xs text-zinc-300 font-sans italic leading-relaxed mb-3">
                            {st.badPrompt}
                          </p>
                        </div>
                        <p className="text-[11px] text-zinc-500 font-sans mt-3 border-t border-zinc-900 pt-2 leading-relaxed">
                          {st.badExplanation}
                        </p>
                      </div>

                      {/* Professional Engineer path */}
                      <div className="p-4 rounded-xl border border-emerald-500/10 bg-emerald-950/5 flex flex-col justify-between">
                        <div>
                          <span className="text-[9px] font-mono text-emerald-400 uppercase font-bold tracking-widest block mb-1">
                            ✓ Controlled Engineered Prompting
                          </span>
                          <p className="text-xs text-emerald-300 font-sans italic leading-relaxed mb-3">
                            {st.id === 3 || st.id === 4 || st.id === 5 ? st.goodPrompt : st.goodPrompt}
                          </p>
                        </div>
                        <p className="text-[11px] text-zinc-400 font-sans mt-3 border-t border-zinc-850 pt-2 leading-relaxed">
                          {st.goodExplanation}
                        </p>
                      </div>

                    </div>

                    {/* Target comparative code screen */}
                    <div className="rounded-xl bg-zinc-950 border border-zinc-900 p-4 font-mono text-[10px] leading-relaxed text-cyan-400">
                      <div className="flex items-center gap-1.5 border-b border-zinc-900 pb-2 mb-2.5 text-zinc-500">
                        <Code size={11} />
                        <span className="text-[10px] tracking-tight">good_practice_reference.js</span>
                      </div>
                      <pre className="overflow-x-auto text-[10px] leading-relaxed text-purple-300 font-mono">{st.goodCode}</pre>
                    </div>

                  </motion.div>
                ))}
              </AnimatePresence>

            </div>

          </div>

          {/* Solution references */}
          <div className="mt-10 border-t border-zinc-900 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
            <span className="flex items-center gap-2">
              <BookOpen size={13} className="text-zinc-600" />
              <span>Curation files: design principles, systematic debugging charts, syntax checks</span>
            </span>
            <div className="flex gap-4">
              <a 
                href="https://refactoring.guru/" 
                target="_blank" 
                referrerPolicy="no-referrer"
                rel="noopener noreferrer" 
                className="text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer pointer-events-auto"
              >
                <span>Refactoring Guru</span>
                <ChevronRight size={10} />
              </a>
              <a 
                href="https://www.promptingguide.ai/" 
                target="_blank" 
                referrerPolicy="no-referrer"
                rel="noopener noreferrer" 
                className="text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer pointer-events-auto"
              >
                <span>Prompt Guide</span>
                <ChevronRight size={10} />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
