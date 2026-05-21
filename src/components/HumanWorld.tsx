import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageSquare, Users, Share2, Sparkles, HelpCircle, ArrowRight,
  ThumbsDown, ThumbsUp, Shuffle, Trophy, Heart, Send, CheckCircle2, RefreshCw
} from 'lucide-react';

export default function HumanWorld() {
  // Communication Sandbox State
  const [activeReport, setActiveReport] = useState<'bad' | 'good'>('bad');

  // UI Complexity state
  const [isUiSimplified, setIsUiSimplified] = useState<boolean>(false);

  // Ask Question custom builder states
  const [envContext, setEnvContext] = useState<string>('');
  const [errorStr, setErrorStr] = useState<string>('');
  const [stepsTaken, setStepsTaken] = useState<string>('');
  const [isQuestionSubmitted, setIsQuestionSubmitted] = useState<boolean>(false);

  // Growth loop steps
  const growthSteps = [
    {
      title: 'BUILD',
      tag: 'Step 1',
      action: 'Code local projects, test frameworks, write logic flows.',
      outcome: 'You encounter genuine obstacles, environment bugs, and CORS limitations.',
      color: 'border-purple-500/20 text-purple-400 bg-purple-950/10'
    },
    {
      title: 'LEARN',
      tag: 'Step 2',
      action: 'Debug systemic failures, check MDN guides, understand the root variables.',
      outcome: 'A cognitive shift: you compile complex mental maps of edge cases.',
      color: 'border-cyan-500/20 text-cyan-400 bg-cyan-950/10'
    },
    {
      title: 'SHARE',
      tag: 'Step 3',
      action: 'Write LinkedIn summaries, code detailed README guides, tweet debugging logs.',
      outcome: 'Sharing makes you teach. Teaching locks in permanent concepts.',
      color: 'border-pink-500/20 text-pink-400 bg-pink-950/10'
    },
    {
      title: 'GROW',
      tag: 'Step 4',
      action: 'Secure tech visibility, attract mentors, build professional authority cards.',
      outcome: 'Opportunities find you. Trust is pre-compiled through documentation.',
      color: 'border-emerald-500/20 text-emerald-400 bg-emerald-950/10'
    }
  ];

  // Hackathon timeline milestones
  const milestones = [
    { day: '09:00 AM', status: 'IMPOSTER PHOBIA', msg: '“I don\'t know enough to contribute anything here. I’ll just watch.” But you sign up anyway.', vibe: 'text-rose-450 border-rose-900/35 bg-rose-950/10' },
    { day: '02:00 PM', status: 'THE MERGE INCIDENT', msg: 'Formed a scratch team. Combined simple Express with React types. Faced our first path resolution errors.', vibe: 'text-amber-400 border-amber-900/35 bg-amber-950/10' },
    { day: '03:00 AM', status: 'THE CORS STANDOFF', msg: 'App crashes. Server rejects client cookies. Spent 2 hours reading MDN and adjusting header parameters.', vibe: 'text-blue-400 border-blue-900/35 bg-blue-950/10' },
    { day: '01:00 PM', status: 'LIVE SHOWDOWN', msg: 'Hands trembling during the pitch. The demo button actually compiled and loaded! Instant adrenaline surge!', vibe: 'text-emerald-400 border-emerald-900/35 bg-emerald-950/10 animate-float' }
  ];

  const handleAssembleQuestion = () => {
    setIsQuestionSubmitted(true);
  };

  const handleResetQuestion = () => {
    setEnvContext('');
    setErrorStr('');
    setStepsTaken('');
    setIsQuestionSubmitted(false);
  };

  return (
    <div className="relative py-24 select-none">
      
      {/* SECTION DIVIDER */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
        <div className="h-20 w-px bg-gradient-to-b from-cyan-500/0 via-cyan-500 to-amber-500"></div>
        <div className="px-6 py-2.5 rounded-full bg-zinc-950 border border-amber-500/40 text-xs font-mono font-bold uppercase tracking-widest text-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.15)] select-none">
          World 02: The Hidden Human Side
        </div>
        <div className="h-10 w-px bg-amber-500"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 z-10 relative">

        {/* ----------------- HUMAN SECTION 1: Communication is Part of Engineering ----------------- */}
        <div id="human-communication" className="py-20 border-b border-zinc-900">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 text-left">
              <span className="text-xs font-mono font-semibold text-amber-500 uppercase tracking-widest bg-amber-950/40 border border-amber-900/30 px-3 py-1 rounded-full mb-4 inline-block">
                EMPATHIC TEAMING
              </span>
              <h3 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-white mb-6">
                Communication Is <br />Part of Engineering
              </h3>
              <p className="text-zinc-400 text-sm font-sans leading-relaxed mb-6">
                Developers often express frustration about seniors ignoring their issues or team requests falling stale. But in high-scale projects, communication clarity is compiled like code. A sloppy ticket stalls timelines; a precise report triggers patches immediately.
              </p>

              {/* Time saved comparison */}
              <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950/70">
                <span className="text-[10px] font-mono text-zinc-500 uppercase font-black block mb-3">
                  COLLABORATIVE TIMELINE TO PR MERGE
                </span>
                
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-[11px] font-mono text-zinc-400 mb-1">
                      <span>Vague Bug ticket ("It's broken")</span>
                      <span className="text-red-400">4.5 hours wasted</span>
                    </div>
                    {/* Progress bar */}
                    <div className="h-2 rounded bg-zinc-900 overflow-hidden">
                      <div className="h-full bg-red-500 w-full rounded"></div>
                    </div>
                    <span className="text-[9px] text-zinc-500 font-mono italic block mt-1">requires senior screen-shares, manual stack checking, back-and-forth loops</span>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] font-mono text-zinc-400 mb-1">
                      <span>Detailed Markdown Report</span>
                      <span className="text-emerald-400">12 minutes patch</span>
                    </div>
                    {/* Progress bar */}
                    <div className="h-2 rounded bg-zinc-900 overflow-hidden">
                      <div className="h-full bg-emerald-500 w-1/12 rounded"></div>
                    </div>
                    <span className="text-[9px] text-zinc-500 font-mono italic block mt-1">engineer copy-pastes reproduction command and ships fix directly</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Right Interactive Card comparison */}
            <div className="lg:col-span-7">
              <div className="glass-panel rounded-2xl border-zinc-800 p-5 sm:p-6 text-left glow-purple">
                
                <div className="flex justify-between items-center border-b border-zinc-900 pb-3 mb-5">
                  <div className="flex items-center gap-1.5 text-zinc-350">
                    <MessageSquare size={14} className="text-amber-500 font-bold" />
                    <span className="text-xs font-mono font-bold text-zinc-300">Ticket Clarity Lab</span>
                  </div>
                  
                  {/* Selector Toggles */}
                  <div className="flex gap-1 bg-zinc-950 p-1 rounded-lg border border-zinc-900">
                    <button
                      onClick={() => setActiveReport('bad')}
                      className={`px-3 py-1 text-[10px] font-mono rounded pointer-events-auto cursor-pointer ${activeReport === 'bad' ? 'bg-red-950/50 text-red-400' : 'text-zinc-550 hover:text-zinc-305 text-zinc-500'}`}
                    >
                      Sloppy Path
                    </button>
                    <button
                      onClick={() => setActiveReport('good')}
                      className={`px-3 py-1 text-[10px] font-mono rounded pointer-events-auto cursor-pointer ${activeReport === 'good' ? 'bg-emerald-950/20 text-emerald-400' : 'text-zinc-550 hover:text-zinc-305 text-zinc-500'}`}
                    >
                      Clear Path
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {activeReport === 'bad' ? (
                    <motion.div
                      key="bad-report"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      {/* Vague Card */}
                      <div className="p-4 rounded-xl border border-red-500/10 bg-red-950/5 text-left">
                        <div className="flex items-center gap-2 text-xs font-mono font-bold text-red-400 mb-3">
                          <ThumbsDown size={14} />
                          <span>TITLE: "LOGIN PAGE NOT WORKING PLS HELP NEED IMMEDIATELY"</span>
                        </div>
                        <div className="text-zinc-300 font-mono text-[11px] leading-relaxed space-y-2 bg-zinc-950 p-3 rounded-lg border border-zinc-900">
                          <p><strong>Description:</strong></p>
                          <p className="text-red-300 italic">"I tried running the app on my computer but the login page just spins or errors out. It was working yesterday. Please help what is wrong with this repository?"</p>
                        </div>
                      </div>

                      {/* Developer response time */}
                      <div className="p-3.5 rounded-lg bg-zinc-950 border border-zinc-900 text-xs text-zinc-500 font-mono leading-relaxed">
                        <span className="text-[9px] text-red-400 font-bold uppercase block mb-1">Impact: Stalled Collaboration</span>
                        <p>No build logs, no browser console traces, no Node version context, no environment details. Senior devs must schedule call or ignore completely.</p>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="good-report"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      {/* Precise Card */}
                      <div className="p-4 rounded-xl border border-emerald-500/10 bg-emerald-950/5 text-left">
                        <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-400 mb-3">
                          <ThumbsUp size={14} />
                          <span>TITLE: "bug(auth): Login endpoint returns 500 when empty password payload dispatched"</span>
                        </div>
                        <div className="text-zinc-300 font-mono text-[10px] leading-relaxed space-y-2 bg-zinc-950 p-3.5 rounded-lg border border-zinc-900 max-h-[170px] overflow-auto">
                          <p><strong>Reproduction Steps:</strong></p>
                          <ol className="list-decimal pl-4 text-zinc-400 space-y-1">
                            <li>Boot local server: <code>npm run dev</code> (Node v20.11)</li>
                            <li>Navigate to <code>localhost:3000/login</code></li>
                            <li>Click login button leaving Password input empty</li>
                          </ol>
                          <p className="mt-2"><strong>Error Stack Trace:</strong></p>
                          <pre className="text-red-400 bg-zinc-900/60 p-1.5 rounded text-[9px] overflow-x-auto">{"TypeError: Cannot read length of undefined (at server/auth.ts:32)"}</pre>
                        </div>
                      </div>

                      {/* Developer response time */}
                      <div className="p-3.5 rounded-lg bg-zinc-950 border border-zinc-900 text-xs text-zinc-500 font-mono leading-relaxed">
                        <span className="text-[9px] text-emerald-400 font-bold uppercase block mb-1">Impact: Swift Resolution</span>
                        <p>Immediate diagnosis: Backend lacks validation guards around empty strings. Patch issued to main branch in 12 minutes.</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </div>

          </div>
        </div>


        {/* ----------------- HUMAN SECTION 2: Understanding Users Matters ----------------- */}
        <div id="human-ux" className="py-20 border-b border-zinc-900">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 text-left">
              <span className="text-xs font-mono font-semibold text-purple-400 uppercase tracking-widest bg-purple-950/40 border border-purple-800/30 px-3 py-1 rounded-full mb-4 inline-block">
                EMPATHETIC ARCHITECTURE
              </span>
              <h3 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-white mb-6">
                Understanding Users <br />Matters More Than Features
              </h3>
              <p className="text-zinc-400 text-sm font-sans leading-relaxed mb-6">
                Aspiring developers often pile on complex functions, multiple filters, and redundant settings toggles to show off their technical chops. But users crave speed, familiarity, security, and absolute simplicity. A minimal interface with zero friction always triumphs.
              </p>

              {/* Quick UI facts */}
              <div className="space-y-3.5 text-xs text-zinc-400">
                <div className="p-3 rounded-lg border border-zinc-800/50 bg-zinc-950/20">
                  <strong>The 3-Second Rule:</strong> If an interactive component takes more than 3 seconds to explain, the cognitive layout is broken.
                </div>
                <div className="p-3 rounded-lg border border-zinc-800/50 bg-zinc-950/20">
                  <strong>Empathetic Alignment:</strong> Real software engineers realize that great design is not about what we can add, but what we can safely peel away.
                </div>
              </div>
            </div>

            {/* Right Interactive UI slider */}
            <div className="lg:col-span-7">
              <div className="glass-panel rounded-2xl border-zinc-800 p-6 text-left glow-emerald">
                
                <div className="flex justify-between items-center border-b border-zinc-900 pb-3 mb-6">
                  <div className="flex items-center gap-1.5 text-zinc-300">
                    <Users size={14} className="text-purple-400 font-bold" />
                    <span className="text-xs font-mono font-bold">User Interface Simplifier Sandbox</span>
                  </div>
                  <button
                    onClick={() => setIsUiSimplified(!isUiSimplified)}
                    className="px-3.5 py-1.5 text-[10px] font-mono font-bold uppercase tracking-wider rounded-lg border border-purple-500/20 bg-purple-950/10 hover:bg-purple-950/30 text-purple-400 transition-colors pointer-events-auto cursor-pointer"
                  >
                    {isUiSimplified ? 'Reset UI' : 'Simplify Component'}
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {!isUiSimplified ? (
                    <motion.div
                      key="complex-ui"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      <span className="text-[9px] font-mono bg-red-950/30 border border-red-500/20 text-red-400 px-2 py-0.5 rounded">
                        ✗ VAGUE COMPLEX MULTI-STAGE FORM
                      </span>

                      {/* Chaotic input design mock */}
                      <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-900 text-zinc-300 space-y-3">
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[10px] font-mono text-zinc-500 block mb-1">USER_NODE_UUID_METRIC_KEY</label>
                            <input type="text" placeholder="e.g. ad12-b94f-cc81" disabled className="w-full bg-zinc-900 border border-zinc-800 p-1.5 rounded text-[11px] font-mono text-zinc-650 text-zinc-500" />
                          </div>
                          <div>
                            <label className="text-[10px] font-mono text-zinc-500 block mb-1">PORTAL_SESSION_ACCESS_PORT</label>
                            <input type="text" placeholder="3000" disabled className="w-full bg-zinc-900 border border-zinc-800 p-1.5 rounded text-[11px] font-mono text-zinc-500" />
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] font-mono text-zinc-500 block mb-1">CHOOSE_EXTERNAL_SMS_DISTRIBUTION_PROVIDER_SYSTEM_METRICS</label>
                          <select className="w-full bg-zinc-900 border border-zinc-800 p-1.5 rounded text-[11px] font-mono text-zinc-400">
                            <option>Twilio AWS-SNS API Gateway-2 Route: West 1B</option>
                            <option>Secondary Node Telephony Socket Route 4</option>
                          </select>
                        </div>

                        <div className="flex items-center gap-2 py-1">
                          <input type="checkbox" defaultChecked />
                          <label className="text-[9px] font-mono text-zinc-400">ENABLE_LAZY_WEBSOCKET_TELEMETRY_LOGS_PUSH_TO_CLOUD_SINK</label>
                        </div>

                        <button className="w-full py-2 bg-zinc-800 rounded font-mono text-xs text-zinc-400 border border-zinc-700">
                          EXECUTE_API_DISPATCH_TRIGGER_PIPELINE()
                        </button>
                      </div>

                      <p className="text-[10px] text-zinc-500 font-sans italic">
                        Cognitive friction: Students larp as engineers by exposing micro-settings variables on interfaces, causing standard consumers to abandon page funnels immediately.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="simple-ui"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      <span className="text-[9px] font-mono bg-emerald-950/20 border border-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded">
                        ✓ STREAMLINED PROGRESSIVE INPUT CARD
                      </span>

                      {/* Polished, simplified layout */}
                      <div className="bg-zinc-950 p-6 rounded-xl border border-emerald-500/10 text-zinc-300 space-y-4 select-none">
                        <div className="text-center">
                          <h4 className="text-md font-bold font-sans text-white">Enter Mobile Number</h4>
                          <p className="text-xs text-zinc-500 mt-1">We’ll send a secure 4-digit verification code to log you in.</p>
                        </div>

                        <div className="max-w-[240px] mx-auto">
                          <div className="flex items-center border border-zinc-850 rounded-lg bg-zinc-90 w-full overflow-hidden focus-within:border-purple-500 transition-colors">
                            <span className="px-3 text-xs font-mono text-zinc-550 border-r border-zinc-850 py-1.5">+91</span>
                            <input type="tel" maxLength={10} placeholder="98765 43210" className="bg-transparent text-xs p-1.5 w-full outline-none font-mono text-white placeholder-zinc-700 tracking-wide" />
                          </div>
                        </div>

                        <button className="w-full py-2.5 bg-purple-600 hover:bg-purple-500 rounded-xl font-sans font-semibold text-xs text-white transition-colors shadow-md shadow-purple-900/10">
                          Send Verification Code
                        </button>
                      </div>

                      <p className="text-[10px] text-zinc-500 font-sans italic">
                        Human alignments: Exclude telemetry port numbers, isolate infrastructure configs from consumers, make interface targets obvious. Simplicity breeds trust.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </div>

          </div>
        </div>


        {/* ----------------- HUMAN SECTION 3: Sharing makes you grow faster ----------------- */}
        <div id="human-sharing" className="py-20 border-b border-zinc-900">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono font-semibold text-pink-400 uppercase tracking-widest bg-pink-950/30 border border-pink-900/30 px-3 py-1 rounded-full mb-4 inline-block">
              PROFESSIONAL COMPOUNDING
            </span>
            <h3 className="text-3xl font-bold font-display tracking-tight text-white mb-4">
              Writing & Sharing <br />Makes Developers Grow Faster
            </h3>
            <p className="text-zinc-4s00 text-zinc-450 text-sm leading-relaxed font-sans">
              Don’t let your database hacks, modular structures, and resolution logs rot inside un-committed filesystem ports on local temp files. The ultimate compounding interest for junior developers is converting local debug pain into global technical visibility.
            </p>
          </div>

          {/* Staggered cards for Build -> Learn -> Share -> Grow */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 select-none">
            {growthSteps.map((v, index) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`p-6 rounded-2xl border text-left flex flex-col justify-between group transition-colors duration-450 hover:bg-zinc-900/20 ${v.color}`}
              >
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest opacity-60 block mb-1">
                    {v.tag}
                  </span>
                  <h4 className="text-xl font-black font-display tracking-tight mb-4 flex items-center justify-between">
                    <span>{v.title}</span>
                    <ArrowRight size={13} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1.5 transition-all" />
                  </h4>
                  <p className="text-xs text-zinc-300 font-sans leading-relaxed mb-3 font-semibold">
                    {v.action}
                  </p>
                </div>
                <p className="text-[10px] text-zinc-500 font-sans leading-relaxed border-t border-zinc-800/60 pt-3">
                  {v.outcome}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-zinc-500 bg-zinc-950/50 p-4 rounded-xl border border-zinc-900/40">
            <span className="flex items-center gap-1">
              <Share2 size={13} className="text-pink-500 animate-pulse" />
              <span>Channels that amplify compound interest:</span>
            </span>
            <span className="text-zinc-350">LinkedIn Blog Updates</span>
            <span>•</span>
            <span className="text-zinc-350">Medium / Hashnode Essays</span>
            <span>•</span>
            <span className="text-zinc-350">Interactive GitHub Profile READMEs</span>
            <span>•</span>
            <span className="text-zinc-350">Technical Tweets & Forum Threads</span>
          </div>
        </div>


        {/* ----------------- HUMAN SECTION 4: Participation Changes Developers ----------------- */}
        <div id="human-participation" className="py-20 border-b border-zinc-900">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 text-left">
              <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-widest bg-cyan-950/40 border border-cyan-900/30 px-3 py-1 rounded-full mb-4 inline-block">
                COMMUNITY DRIVEN
              </span>
              <h3 className="text-3xl font-bold font-display tracking-tight text-white mb-6">
                Participation <br />Changes Developers
              </h3>
              <p className="text-zinc-400 text-sm font-sans leading-relaxed mb-6">
                Students often isolate themselves, thinking they must master databases, master compilers, and learn 10 framework layers before attending their first hackathon or community meet. 
              </p>
              <p className="text-zinc-300 font-serif italic text-lg leading-relaxed mb-6 border-l-2 border-cyan-500 pl-4">
                "Developers do not become confident first and then participate; they forge their confidence because they choose to participate."
              </p>
              <p className="text-zinc-500 text-xs font-sans">
                Interacting under constraints, battling 3 AM deployment blockades, fumbling pitch coordinates in front of panels — this builds practical capability that static tutorials can never emulate.
              </p>
            </div>

            {/* Right Milestones timeline */}
            <div className="lg:col-span-7">
              <div className="glass-panel rounded-2xl border-zinc-800 p-5 sm:p-7 text-left glow-cyan">
                
                <div className="flex justify-between items-center border-b border-zinc-900 pb-3 mb-6">
                  <div className="flex items-center gap-1.5 text-zinc-300">
                    <Trophy size={14} className="text-cyan-400" />
                    <span className="text-xs font-mono font-semibold">Hackathon Milestones Simulator</span>
                  </div>
                  <span className="text-[9px] font-mono bg-zinc-900 px-2 py-0.5 rounded text-zinc-500">
                    Confidence Forge
                  </span>
                </div>

                {/* Staggered Vertical Timeline */}
                <div className="relative border-l-2 border-zinc-900 ml-3.5 space-y-6">
                  {milestones.map((mil, idx) => (
                    <div key={idx} className="relative pl-7 select-none">
                      {/* Node Indicator */}
                      <span className="absolute left-[-5px] top-1.5 block w-[10px] h-[10px] rounded-full bg-cyan-500 border border-zinc-950 glow-emerald animate-pulse"></span>
                      
                      <div className={`p-4 rounded-xl border select-none transition-all duration-300 ${mil.vibe}`}>
                        <div className="flex justify-between items-center text-[10px] font-mono mb-1.5">
                          <span className="font-black uppercase tracking-wider">{mil.status}</span>
                          <span className="opacity-60">{mil.day}</span>
                        </div>
                        <p className="text-xs text-zinc-300 leading-relaxed font-sans">{mil.msg}</p>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </div>

          </div>
        </div>


        {/* ----------------- HUMAN SECTION 5: Asking Better Questions ----------------- */}
        <div id="human-questions" className="py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-12 xl:col-span-5 text-left">
              <span className="text-xs font-mono font-semibold text-amber-400 uppercase tracking-widest bg-amber-950/40 border border-amber-900/30 px-3 py-1 rounded-full mb-4 inline-block">
                KNOWLEDGE RETRIEVAL
              </span>
              <h3 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-white mb-6">
                Asking Better Questions <br />Is a Superpower
              </h3>
              <p className="text-zinc-400 text-sm font-sans leading-relaxed mb-6">
                When you run into deep compiler traps, CORS blocks, or package resolution errors, screaming <em>"not working help!"</em> in developer forums typically gets zero reactions. Learning how to structure your questions gets you lightning fast, high-quality advice and establishes your professional standing.
              </p>

              {/* Tips list */}
              <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950/70 space-y-3 font-sans text-xs">
                <p className="text-zinc-300 font-semibold uppercase tracking-wide font-mono text-[10px]">THE STRUCTURAL FORMULA:</p>
                <div className="flex items-start gap-2 text-zinc-400">
                  <span className="text-emerald-500 font-bold">1.</span>
                  <span><strong>The Context:</strong> Set the system environment (React v19, Node v20, Vite, CJS vs ESM).</span>
                </div>
                <div className="flex items-start gap-2 text-zinc-400">
                  <span className="text-emerald-500 font-bold">2.</span>
                  <span><strong>The Output:</strong> Deliver precise inline terminal errors or log stack dumps inside code blocks.</span>
                </div>
                <div className="flex items-start gap-2 text-zinc-400">
                  <span className="text-emerald-500 font-bold">3.</span>
                  <span><strong>Attempts Made:</strong> Clarify exactly what you explored already to avoid redundant suggestions.</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Card: Smart Question Builder */}
            <div className="lg:col-span-12 xl:col-span-7">
              <div className="glass-panel rounded-2xl border-zinc-800 p-5 sm:p-6 text-left glow-purple relative">
                
                <div className="flex justify-between items-center border-b border-zinc-900 pb-3 mb-5">
                  <div className="flex items-center gap-1.5 text-zinc-300">
                    <HelpCircle size={14} className="text-purple-400" />
                    <span className="text-xs font-mono font-semibold">Smart GitHub Issue / Forum Composer</span>
                  </div>
                  {isQuestionSubmitted && (
                    <button
                      onClick={handleResetQuestion}
                      className="text-[9px] font-mono text-zinc-500 hover:text-zinc-300 pointer-events-auto cursor-pointer"
                    >
                      Reset Workspace
                    </button>
                  )}
                </div>

                <AnimatePresence mode="wait">
                  {!isQuestionSubmitted ? (
                    <motion.div
                      key="composer-form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4 text-xs font-mono"
                    >
                      {/* Selector A: Environment */}
                      <div>
                        <label className="text-[10px] text-zinc-500 block mb-1">1. SELECT SOURCE ECOSYSTEM CONTEXT</label>
                        <select
                          value={envContext}
                          onChange={(e) => setEnvContext(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-900 p-2 rounded text-zinc-300 outline-none focus:border-purple-500"
                        >
                          <option value="">-- Choose Option --</option>
                          <option value="React 18, Vite 5, standard Client-side SPA layout">Vite client-side React SPA</option>
                          <option value="Node v22, Express custom backend with CJS format bundle">Fullstack Node/Express ESM</option>
                          <option value="Android dynamic Kotlin with Compose UI on Pixel simulation">Mobile Android Kotlin View</option>
                        </select>
                      </div>

                      {/* Selector B: Error dump */}
                      <div>
                        <label className="text-[10px] text-zinc-500 block mb-1">2. SPECIFY STACK TRACE / ERROR METRICS</label>
                        <select
                          value={errorStr}
                          onChange={(e) => setErrorStr(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-900 p-2 rounded text-zinc-300 outline-none focus:border-purple-500"
                        >
                          <option value="">-- Choose Error --</option>
                          <option value="TypeError: Cannot read properties of undefined (reading 'map_api_call')">TypeError: Undefined Map API</option>
                          <option value="Vite HMR Websocket fail to connect stream on sandbox port: 3000">Vite port 3000 connection timeout</option>
                          <option value="Invalid database configuration: env.DB_PORT not defined inside build">Configuration Error: DB_PORT empty</option>
                        </select>
                      </div>

                      {/* Selector C: Attempts made */}
                      <div>
                        <label className="text-[10px] text-zinc-500 block mb-1">3. WHAT EXPERIMENTAL CHECKS HAVE YOU RUN?</label>
                        <select
                          value={stepsTaken}
                          onChange={(e) => setStepsTaken(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-900 p-2 rounded text-zinc-300 outline-none focus:border-purple-500"
                        >
                          <option value="">-- Choose Check --</option>
                          <option value="I verified env.example and verified local server bindings. Cleared node_modules and re-built.">Cleared modules and verified configs</option>
                          <option value="Checked browser developer console networks tab; routes return 404 on API requests.">Analyzed network headers</option>
                          <option value="Swapped dependencies, confirmed Typescript compilation with noEmit command.">Swapped package layers</option>
                        </select>
                      </div>

                      <button
                        onClick={handleAssembleQuestion}
                        disabled={!envContext || !errorStr || !stepsTaken}
                        className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold transition-colors disabled:opacity-40 disabled:hover:bg-purple-600 flex items-center justify-center gap-1.5 pointer-events-auto cursor-pointer"
                      >
                        <Send size={12} />
                        <span>Assemble & Review Flawless Code Question</span>
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="composer-rendered"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4 text-xs font-sans"
                    >
                      <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-950/5 text-left space-y-4">
                        <div className="flex items-center justify-between text-xs font-mono font-bold text-emerald-400 mb-1">
                          <span className="flex items-center gap-1.5">
                            <CheckCircle2 size={13} />
                            <span>QUALITY BAR: MAXIMUM LEVEL</span>
                          </span>
                          <span className="text-[9px] bg-zinc-900 text-zinc-500 px-2 py-0.5 rounded border border-zinc-800">
                            Assembled Markdown
                          </span>
                        </div>

                        {/* Assembled Github Issue */}
                        <div className="bg-zinc-950 rounded-xl p-4 border border-zinc-900 font-mono text-[10px] text-zinc-300 space-y-3 max-h-[220px] overflow-auto select-none leading-relaxed">
                          <p className="text-zinc-500 font-bold border-b border-zinc-900 pb-1 text-[11px]">Subject: bug: {errorStr.slice(0, 45)}...</p>
                          
                          <p className="font-semibold text-zinc-400">### Environment Context</p>
                          <p className="text-zinc-300 bg-zinc-90 w-full pl-2 border-l-2 border-zinc-800">{envContext}</p>

                          <p className="font-semibold text-zinc-400">### Error Stack Trace</p>
                          <pre className="bg-zinc-900/60 p-2 rounded text-red-400 text-[9px] overflow-x-auto">{errorStr}</pre>

                          <p className="font-semibold text-zinc-400">### Steps Taken to Resolve</p>
                          <p className="text-zinc-500">{stepsTaken}</p>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-lg bg-zinc-950 border border-zinc-900 text-xs text-zinc-500 font-sans leading-relaxed">
                        <p><strong>Senior Developer alignment is immediate.</strong> By delivering systemic context, clear logs, and proven troubleshooting attempts, you save downstream researchers time, and secure rapid answers inside 15 minutes.</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
