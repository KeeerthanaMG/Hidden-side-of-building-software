import { motion } from 'motion/react';
import { AlertCircle, RefreshCw, Terminal, GitBranch, ShieldX, ServerCrash } from 'lucide-react';

export default function BackgroundChaos() {
  const floatingElements = [
    // 1. Stack Trace / Console log
    {
      id: 'item-1',
      x: '5%',
      y: '15%',
      scale: 0.9,
      duration: 18,
      delay: 0,
      content: (
        <div className="glass-panel text-left p-3.5 rounded-lg border-red-500/20 text-[10px] font-mono max-w-[240px] text-zinc-400 glow-red">
          <div className="flex items-center gap-1.5 border-b border-zinc-800 pb-1.5 mb-1.5 text-red-400">
            <Terminal size={11} />
            <span>CRASHED: process exit code 1</span>
          </div>
          <p className="text-red-300 font-semibold mb-1">TypeError: Cannot read properties of undefined (reading 'token')</p>
          <p className="opacity-60">at loginHandler (auth.js:42:15)</p>
          <p className="opacity-40">at dispatch (express.js:142:10)</p>
        </div>
      )
    },
    // 2. Git Merge Conflict
    {
      id: 'item-2',
      x: '75%',
      y: '10%',
      scale: 1.0,
      duration: 22,
      delay: 2,
      content: (
        <div className="glass-panel text-left p-3 rounded-lg border-yellow-500/10 text-[10px] font-mono max-w-[210px] text-zinc-500">
          <div className="flex items-center gap-1 mb-1 text-yellow-500/80">
            <GitBranch size={11} />
            <span>git merge origin/main</span>
          </div>
          <div className="text-red-400/90 font-mono scale-[0.95] origin-left">
            <p className="opacity-50">{"<<<<<<< HEAD"}</p>
            <p className="text-zinc-200">await fetchUserData();</p>
            <p className="opacity-50">{"======="}</p>
            <p className="text-yellow-400">await tryToRestoreSession();</p>
            <p className="opacity-50">{">>>>>>> main"}</p>
          </div>
        </div>
      )
    },
    // 3. Deployment Failed
    {
      id: 'item-3',
      x: '10%',
      y: '70%',
      scale: 0.95,
      duration: 20,
      delay: 4,
      content: (
        <div className="glass-panel flex items-center gap-3 p-3.5 rounded-xl border-red-500/30 text-xs glow-red max-w-[250px]">
          <div className="p-2 rounded-full bg-red-950 text-red-400 animate-pulse-soft">
            <ServerCrash size={16} />
          </div>
          <div className="text-left">
            <div className="font-semibold text-zinc-200 font-display">Vercel Build Failed</div>
            <p className="text-[10px] text-zinc-500 font-mono mt-0.5">Build logs: ESM import resolution error.</p>
          </div>
        </div>
      )
    },
    // 4. API Gateway Timeout OTP Delayed
    {
      id: 'item-4',
      x: '80%',
      y: '65%',
      scale: 0.85,
      duration: 25,
      delay: 5,
      content: (
        <div className="glass-panel p-3 rounded-lg text-left border-zinc-800 text-[10px] font-mono max-w-[220px]">
          <div className="flex justify-between items-center text-zinc-500 mb-1">
            <span>POST /api/v1/auth/request-otp</span>
            <span className="text-amber-400 bg-amber-950 px-1 rounded">504</span>
          </div>
          <div className="text-zinc-400 bg-zinc-950/70 p-1.5 rounded text-[9px] truncate">
            {"{ error: \"Gateway Timeout from gateway-twilio-3\" }"}
          </div>
          <div className="mt-1.5 flex items-center gap-1.5 text-zinc-500">
            <RefreshCw size={10} className="animate-spin text-amber-500" />
            <span>Retrying connection (Attempt 3/3)...</span>
          </div>
        </div>
      )
    },
    // 5. High Load / Buffering Indicator
    {
      id: 'item-5',
      x: '45%',
      y: '78%',
      scale: 0.9,
      duration: 16,
      delay: 3,
      content: (
        <div className="glass-panel flex items-center gap-2 px-3 py-2 rounded-full border-cyan-500/20 text-[11px] font-mono tracking-tight text-cyan-400">
          <RefreshCw size={12} className="animate-spin text-cyan-400" />
          <span>Processing 14,204 jobs in BullMQ Redis...</span>
        </div>
      )
    },
    // 6. Security Warning / Environment Keys Empty
    {
      id: 'item-6',
      x: '62%',
      y: '35%',
      scale: 0.85,
      duration: 24,
      delay: 1,
      content: (
        <div className="glass-panel flex items-center gap-2 p-2.5 rounded-lg border-red-500/20 text-[10px] font-mono text-zinc-400">
          <ShieldX size={12} className="text-red-500" />
          <span>env: <span className="text-red-300 font-bold">DATABASE_URL</span> is empty or undefined</span>
        </div>
      )
    },
    // 7. Success Mock / Fake Demo Checkmark (representing Tutorial World)
    {
      id: 'item-7',
      x: '35%',
      y: '12%',
      scale: 1.0,
      duration: 21,
      delay: 6,
      content: (
        <div className="opacity-20 flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/20 text-xs text-emerald-400 font-mono">
          <span className="block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Tutorial: "Build in 5 minutes"</span>
        </div>
      )
    }
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-40">
      {/* Mesh gradients radiating cinematic tones */}
      <div className="absolute top-[10%] left-[20%] w-[45vw] h-[45vw] rounded-full bg-cyan-600/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[10%] w-[50vw] h-[50vw] rounded-full bg-purple-600/5 blur-[150px] pointer-events-none"></div>
      <div className="absolute top-[40%] right-[30%] w-[35vw] h-[35vw] rounded-full bg-rose-500/5 blur-[130px] pointer-events-none"></div>

      {/* Floating Elements Loop */}
      {floatingElements.map((el) => (
        <motion.div
          key={el.id}
          className="absolute hidden md:block"
          style={{ left: el.x, top: el.y }}
          initial={{ y: 0, opacity: 0, scale: el.scale }}
          animate={{
            y: [0, -20, 0],
            opacity: [0, 0.85, 0.85, 0],
          }}
          transition={{
            duration: el.duration,
            repeat: Infinity,
            delay: el.delay,
            ease: 'easeInOut',
          }}
        >
          <div className="scale-95 hover:scale-100 transition-transform duration-500">
            {el.content}
          </div>
        </motion.div>
      ))}

      {/* Mobile-friendly simplified background code grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)]"></div>

      {/* Engineering Chaos Background Elements */}
      <div className="absolute inset-0 opacity-[0.05] md:opacity-10 pointer-events-none font-mono text-[9px] sm:text-[10px] p-4 select-none">
        <div className="absolute top-16 left-4 md:left-10 text-red-500">[ERROR] git merge conflict: index.js</div>
        <div className="absolute top-48 right-4 md:right-20 text-yellow-500">PENDING: OTP_SERVICE_RETRY_ATTEMPT_3</div>
        <div className="absolute bottom-32 left-1/4 text-blue-400">503 Service Unavailable: Load Balancer Timeout</div>
        <div className="absolute top-1/2 right-4 md:right-10 text-green-500">&gt;&gt;&gt; npm install --force</div>
        <div className="absolute top-1/4 left-1/12 md:left-1/3 text-zinc-650 text-zinc-500">{"{\"status\": 500, \"message\": \"Null Pointer Exception\"}"}</div>
      </div>
    </div>
  );
}
