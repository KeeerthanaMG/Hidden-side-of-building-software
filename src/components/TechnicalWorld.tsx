import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Network, Server, RefreshCw, Smartphone, ShieldCheck, Zap, 
  BookOpen, Compass, ChevronRight, AlertCircle, TrendingUp, Sparkles, WifiOff
} from 'lucide-react';
import { TECHNICAL_PROBLEMS } from '../data';

export default function TechnicalWorld() {
  // Simulator 1: OTP Queue State
  const [otpProvider, setOtpProvider] = useState<'primary' | 'fallback'>('primary');
  const [networkLatency, setNetworkLatency] = useState<'low' | 'timeout' | 'high'>('low');
  const [otpLog, setOtpLog] = useState<string[]>(['System initialized. Provider: Twilio-West-1 (Primary)']);
  const [isSimulatingOtp, setIsSimulatingOtp] = useState(false);
  const [otpStep, setOtpStep] = useState<number>(0);

  // Simulator 2: Traffic Load State
  const [trafficLoad, setTrafficLoad] = useState<10 | 1000 | 50000>(10);
  const [serverState, setServerState] = useState<{ cpu: number; ping: number; dbConnections: number; status: string; queue: number }>({
    cpu: 3, ping: 4, dbConnections: 1, status: 'Healthy', queue: 0
  });

  // Simulator 3: CDN edge latency
  const [cacheActive, setCacheActive] = useState<boolean>(false);
  const [measuredLatency, setMeasuredLatency] = useState<number | null>(null);
  const [pingSrc, setPingSrc] = useState<'mumbai' | 'tokyo' | 'primary_db'>('mumbai');
  const [isPinging, setIsPinging] = useState(false);

  // Trigger simulated OTP flow
  const triggerOtpSimulation = async () => {
    if (isSimulatingOtp) return;
    setIsSimulatingOtp(true);
    setOtpStep(1);
    setOtpLog(['[User] clicked "Request OTP Verification"']);

    await sleep(900);
    setOtpStep(2);
    setOtpLog(prev => [...prev, '[Backend] generated code 5824. Dispatching to primary SMS API gateway...']);

    await sleep(1000);
    if (networkLatency === 'low') {
      setOtpStep(3);
      setOtpLog(prev => [...prev, '[Gateway] Twilio dispatched code to Telco routes instantly. Request (201 OK)']);
      await sleep(1000);
      setOtpStep(4);
      setOtpLog(prev => [...prev, '[ISP Network] Delivered to cellular node. Phone received verification code 5824! (Success inside 3s)']);
    } else if (networkLatency === 'high') {
      setOtpStep(3);
      setOtpLog(prev => [...prev, '[Gateway] Twilio endpoint is buffering under load. Delayed request processing...']);
      await sleep(1200);
      setOtpStep(3);
      setOtpLog(prev => [...prev, '[Gateway] Gateway timed out after 3000ms. RETRY index triggered: Exponential Backoff (Wait 2000ms).']);
      await sleep(1000);
      setOtpStep(35);
      setOtpLog(prev => [...prev, '[Backend] Retry failed. Triggering CIRCUIT BREAKER fallback... Switching to secondary provider (RouteMobile Gateway)']);
      setOtpProvider('fallback');
      await sleep(1000);
      setOtpStep(3);
      setOtpLog(prev => [...prev, '[Gateway-Secondary] RouteMobile successfully received fallback request (202 Accepted)']);
      await sleep(1000);
      setOtpStep(4);
      setOtpLog(prev => [...prev, '[ISP Network] Cellular node delivered code 5824! (Success inside 6.5s via circuit breaker fallback)']);
    } else {
      // Timeout / Dead Gateway
      setOtpStep(3);
      setOtpLog(prev => [...prev, '[Gateway] TWILIO ENDPOINT DOWN. Connection failed. 504 Gateway Timeout.']);
      await sleep(1200);
      setOtpStep(35);
      setOtpLog(prev => [...prev, '[Backend] 3 attempt limits exhausted. Client received warning: "SMS networks are experiencing delays."']);
      await sleep(800);
      setOtpStep(5);
      setOtpLog(prev => [...prev, '[CRITICAL] User did not receive OTP. Abandoned checkout funnel.']);
    }
    setIsSimulatingOtp(false);
  };

  const sleep = (ms: number) => new Promise(res => setTimeout(res, ms));

  // Traffic slider side-effects
  useEffect(() => {
    if (trafficLoad === 10) {
      setServerState({ cpu: 3, ping: 4, dbConnections: 2, status: 'Optimized', queue: 0 });
    } else if (trafficLoad === 1000) {
      setServerState({ cpu: 45, ping: 250, dbConnections: 28, status: 'Moderate Load (Rate Limiting Throttling)', queue: 85 });
    } else {
      setServerState({ cpu: 99, ping: 4800, dbConnections: 100, status: 'FATAL: Connection Pool Exhausted (HTTP 503 Crashed)', queue: 14205 });
    }
  }, [trafficLoad]);

  // Run ping simulation
  const checkLatency = async (location: 'mumbai' | 'tokyo' | 'primary_db') => {
    if (isPinging) return;
    setIsPinging(true);
    setPingSrc(location);
    setMeasuredLatency(null);

    let time = 0;
    if (cacheActive) {
      // CDN active
      time = location === 'mumbai' ? 12 : location === 'tokyo' ? 38 : 650;
    } else {
      // Direct Database
      time = location === 'mumbai' ? 420 : location === 'tokyo' ? 510 : 920;
    }

    await sleep(900);
    setMeasuredLatency(time);
    setIsPinging(false);
  };

  const getOtpStatusBorder = (step: number) => {
    if (isSimulatingOtp && otpStep === step) return 'border-cyan-500 scale-105 shadow-md shadow-cyan-950/20';
    if (isSimulatingOtp && otpStep > step) return 'border-emerald-500/50 opacity-70';
    return 'border-zinc-800';
  };

  return (
    <div className="relative py-24 select-none">
      
      {/* SECTION DIVIDER */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
        <div className="h-20 w-px bg-gradient-to-b from-purple-500/0 via-purple-500 to-cyan-500"></div>
        <div className="px-6 py-2.5 rounded-full bg-zinc-950 border border-purple-500/40 text-xs font-mono font-bold uppercase tracking-widest text-cyan-400 shadow-[0_0_20px_rgba(139,92,246,0.15)] select-none">
          World 01: The Hidden Technical Side
        </div>
        <div className="h-10 w-px bg-cyan-500"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 z-10 relative">

        {/* ----------------- SECTION 1: Software Fails Constantly ----------------- */}
        <div id="technical-failed" className="py-20 border-b border-zinc-900">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left explanation text */}
            <div className="lg:col-span-5 text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/30 border border-red-500/20 text-xs text-red-500 font-mono mb-4">
                <Network size={12} />
                <span>CASE STUDY: ASYNCHRONOUS FAILURES</span>
              </div>
              <h3 className="text-3xl font-bold font-display tracking-tight text-white mb-4">
                Software Fails Constantly
              </h3>
              <p className="text-sm font-mono text-cyan-400 mb-6">
                <strong>Mystery:</strong> Why do verification codes (OTPs) sometimes lag, come multiple times, or never resolve?
              </p>
              
              <p className="text-zinc-400 text-sm font-sans leading-relaxed mb-6">
                Tutorials teach programming as a linear set of perfect steps. But online networks are unpredictable blocks of latency, timeouts, and route traffic. If SMS gateways fail under payload load, linear code drops the user completely.
              </p>

              {/* Solution Approach */}
              <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950/70 mb-6">
                <h4 className="text-xs font-mono font-bold text-white mb-2 uppercase tracking-wide">
                  The Solution Architecture
                </h4>
                <p className="text-xs text-zinc-400 leading-relaxed font-sans mb-3">
                  Instead of crashing immediately, robust system design manages background processes asynchronously. It decouples threads using Redis task queues, sets up circuit breakers to divert failed payloads onto backup pathways, and applies backoff timers.
                </p>
                <div className="flex gap-4">
                  <div className="text-[10px] font-mono text-zinc-500">
                    <span className="text-emerald-500 font-bold">✓</span> Task Queues
                  </div>
                  <div className="text-[10px] font-mono text-zinc-500">
                    <span className="text-emerald-500 font-bold">✓</span> Exponential Backoff
                  </div>
                  <div className="text-[10px] font-mono text-zinc-500">
                    <span className="text-emerald-500 font-bold">✓</span> Circuit Breakers
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Simulator */}
            <div className="lg:col-span-7">
              <div className="glass-panel rounded-2xl border-zinc-800 p-5 sm:p-6 text-left glow-red">
                
                {/* Simulator Header */}
                <div className="flex items-center justify-between border-b border-zinc-900 pb-3 mb-5">
                  <div className="flex items-center gap-2">
                    <Smartphone size={15} className="text-purple-400" />
                    <span className="text-xs font-mono font-semibold text-zinc-200">OTP Gateway Pipeline Lab</span>
                  </div>
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-500 border border-zinc-800">
                    Interactive Workspace
                  </span>
                </div>

                {/* Network nodes */}
                <div className="grid grid-cols-4 gap-2 mb-6 text-center text-[10px] sm:text-xs">
                  {/* User */}
                  <div className={`p-2.5 rounded-lg border bg-zinc-950/50 ${getOtpStatusBorder(1)}`}>
                    <Smartphone size={16} className="mx-auto mb-1 text-zinc-400" />
                    <span className="font-mono text-[9px] font-bold block text-zinc-300">USER</span>
                    <span className="text-[8px] text-zinc-500 block">Actions</span>
                  </div>

                  {/* Backend */}
                  <div className={`p-2.5 rounded-lg border bg-zinc-950/50 ${getOtpStatusBorder(2)}`}>
                    <Server size={16} className="mx-auto mb-1 text-zinc-400" />
                    <span className="font-mono text-[9px] font-bold block text-zinc-300">BACKEND</span>
                    <span className="text-[8px] text-zinc-500 block">Job Controller</span>
                  </div>

                  {/* SMS Service */}
                  <div className={`p-2.5 rounded-lg border bg-zinc-950/50 ${otpStep === 35 ? 'border-amber-500 bg-amber-950/10' : getOtpStatusBorder(3)}`}>
                    <Network size={16} className="mx-auto mb-1 text-zinc-400" />
                    <span className="font-mono text-[9px] font-bold block text-zinc-300">GATEWAY</span>
                    <span className="text-[8px] text-zinc-500 block">
                      {otpProvider === 'primary' ? 'Twilio (Pri)' : 'RouteMobile (Bk)'}
                    </span>
                  </div>

                  {/* ISP Network */}
                  <div className={`p-2.5 rounded-lg border bg-zinc-950/50 ${getOtpStatusBorder(4)}`}>
                    <Smartphone size={16} className="mx-auto mb-1 text-zinc-400" />
                    <span className="font-mono text-[9px] font-bold block text-zinc-300">CELL NODE</span>
                    <span className="text-[8px] text-zinc-500 block">SMS Receive</span>
                  </div>
                </div>

                {/* Setup Controls */}
                <div className="bg-zinc-950 rounded-lg p-3 border border-zinc-900 mb-4">
                  <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-500 block mb-2">Simulate Network Conditions</span>
                  <div className="flex gap-2">
                    {[
                      { val: 'low', text: 'Low Latency (Fast PATH)', color: 'border-emerald-500/20 active:bg-emerald-950/10' },
                      { val: 'high', text: 'Gateway Congestion (Tries Retry)', color: 'border-amber-500/20 active:bg-amber-950/10' },
                      { val: 'timeout', text: 'Gateway Crashed (Time Out)', color: 'border-red-500/20 active:bg-red-950/10' }
                    ].map((cond) => (
                      <button
                        key={cond.val}
                        onClick={() => {
                          setNetworkLatency(cond.val as any);
                          setOtpProvider('primary');
                          setOtpLog([`Latent context adjusted: ${cond.text}. Provider set: Twilio.`]);
                        }}
                        disabled={isSimulatingOtp}
                        className={`flex-1 text-[10px] font-sans border rounded-md p-1.5 transition-colors pointer-events-auto cursor-pointer ${
                          networkLatency === cond.val ? 'bg-zinc-800 text-white border-zinc-600' : 'text-zinc-4s00 border-zinc-900 hover:bg-zinc-900/50'
                        }`}
                      >
                        {cond.text}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Simulate Button & Log Output */}
                <div className="flex gap-4 items-center mb-4">
                  <button
                    onClick={triggerOtpSimulation}
                    disabled={isSimulatingOtp}
                    className="px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider rounded-lg bg-red-600 hover:bg-red-500 text-white transition-colors flex items-center gap-1.5 pointer-events-auto cursor-pointer"
                  >
                    <RefreshCw size={12} className={isSimulatingOtp ? 'animate-spin' : ''} />
                    <span>Run SMS Dispatch</span>
                  </button>
                  <span className="text-[10px] font-mono text-zinc-500">
                    Click to test backoff retries.
                  </span>
                </div>

                {/* Log Terminal Screen */}
                <div className="rounded-xl border border-zinc-900 bg-zinc-950 p-3 font-mono text-[9px] leading-relaxed text-zinc-400 h-[100px] overflow-y-auto">
                  <p className="text-[8px] text-zinc-600 uppercase tracking-widest border-b border-zinc-900 pb-1 mb-1.5 flex justify-between">
                    <span>Shell Console Stream</span>
                    <span className="animate-pulse text-cyan-400">● LIVE</span>
                  </p>
                  {otpLog.map((log, index) => (
                    <p key={index} className={log.includes('Success') ? 'text-emerald-400' : log.includes('failed') || log.includes('Timeout') || log.includes('CRITICAL') ? 'text-red-400' : log.includes('CIRCUIT') ? 'text-amber-400' : 'text-zinc-400'}>
                      ▶ {log}
                    </p>
                  ))}
                </div>

              </div>
            </div>

          </div>

          {/* Solution, Snippet & References Overlay card */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch pt-8 border-t border-zinc-900/40">
            <div className="md:col-span-8">
              <div className="rounded-xl bg-zinc-950 border border-zinc-900 p-4 font-mono text-[11px] leading-relaxed text-zinc-300">
                <span className="text-[10px] text-zinc-500 block mb-2">// EXPONENTIAL BACKOFF + PROVIDER CIRCUIT BREAKER IN ACTION</span>
                <pre className="overflow-x-auto text-[10px] leading-tight text-teal-400/90">{TECHNICAL_PROBLEMS[0].codeSnippet}</pre>
              </div>
            </div>
            <div className="md:col-span-4 flex flex-col justify-between">
              <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950/40">
                <h5 className="text-xs font-mono font-bold text-zinc-300 mb-2 flex items-center gap-1.5">
                  <BookOpen size={11} />
                  <span>References & Guides</span>
                </h5>
                <ul className="space-y-2">
                  {TECHNICAL_PROBLEMS[0].references.map((item, idx) => (
                    <li key={idx}>
                      <a 
                        href={item.url} 
                        target="_blank" 
                        referrerPolicy="no-referrer"
                        rel="noopener noreferrer" 
                        className="text-[11px] font-sans text-cyan-400 hover:underline flex items-center gap-1 pointer-events-auto"
                      >
                        <ChevronRight size={10} />
                        <span>{item.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 p-4 rounded-xl border border-zinc-800/60 bg-red-950/10 text-xs text-red-400">
                <AlertCircle size={14} className="mb-1 text-red-400" />
                <span>Exponential Backoff delays double each timeout dynamically (1s ➔ 2s ➔ 4s) while random jitter shifts timings to prevent concurrent thundering herd server requests.</span>
              </div>
            </div>
          </div>
        </div>


        {/* ----------------- SECTION 2: Users Are Unpredictable ----------------- */}
        <div id="technical-unpredictable" className="py-20 border-b border-zinc-900">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left explanation text */}
            <div className="lg:col-span-5 text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-950/30 border border-amber-500/20 text-xs text-amber-500 font-mono mb-4">
                <TrendingUp size={12} />
                <span>CASE STUDY: TRAFFIC SPIKES & CONURRENCY</span>
              </div>
              <h3 className="text-3xl font-bold font-display tracking-tight text-white mb-4">
                Users Are Unpredictable
              </h3>
              <p className="text-sm font-mono text-cyan-400 mb-6">
                <strong>Mystery:</strong> Why do concert booking sites, college portal results, or IPL dashboards crash exactly when tickets open?
              </p>
              
              <p className="text-zinc-400 text-sm font-sans leading-relaxed mb-6">
                It's called concurrency. When 50,000 requests hit your database in the exact same second, your database exhausts its maximum thread pool connections, locks database records, and locks processes, halting queries globally.
              </p>

              {/* Solution Approach */}
              <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950/70 mb-6">
                <h4 className="text-xs font-mono font-bold text-white mb-2 uppercase tracking-wide">
                  The Solution Architecture
                </h4>
                <p className="text-xs text-zinc-400 leading-relaxed font-sans mb-2">
                  Never handle heavy database writes inline. Wrap your endpoints in <strong>Rate Limiters</strong> to avoid scraping bots and distribute ticket sales through stateless, partitioned queues. Keep APIs tiny, return instant HTTP 202 "Queued" statuses, and load balance traffic.
                </p>
                <div className="text-[10px] font-mono text-zinc-500 mt-2 flex gap-3">
                  <span>• Rate Limiting</span>
                  <span>• Redis Message Queue</span>
                  <span>• Horizontal Scaling</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Simulator */}
            <div className="lg:col-span-7">
              <div className="glass-panel rounded-2xl border-zinc-800 p-5 sm:p-6 text-left glow-purple">
                
                {/* Simulator Header */}
                <div className="flex items-center justify-between border-b border-zinc-900 pb-3 mb-5">
                  <div className="flex items-center gap-2">
                    <Server size={15} className="text-purple-400" />
                    <span className="text-xs font-mono font-semibold text-zinc-200">Load spikes & Connection thread monitor</span>
                  </div>
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-purple-400 border border-zinc-800 font-bold animate-pulse">
                    LOAD LAB
                  </span>
                </div>

                {/* Dashboard stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 select-none text-zinc-300">
                  <div className="bg-zinc-950 p-2.5 rounded-lg border border-zinc-900 text-center font-mono">
                    <span className="text-[9px] text-zinc-500 block">CPU USAGE</span>
                    <span className={`text-md sm:text-lg font-black block font-mono ${serverState.cpu > 80 ? 'text-red-500' : serverState.cpu > 40 ? 'text-amber-500' : 'text-emerald-500'}`}>
                      {serverState.cpu}%
                    </span>
                  </div>

                  <div className="bg-zinc-950 p-2.5 rounded-lg border border-zinc-900 text-center font-mono">
                    <span className="text-[9px] text-zinc-500 block">RTT CONTROLLER</span>
                    <span className={`text-md sm:text-lg font-black block ${serverState.ping > 4000 ? 'text-red-500 animate-pulse' : serverState.ping > 100 ? 'text-amber-500' : 'text-emerald-500'}`}>
                      {serverState.ping}ms
                    </span>
                  </div>

                  <div className="bg-zinc-950 p-2.5 rounded-lg border border-zinc-900 text-center font-mono">
                    <span className="text-[9px] text-zinc-500 block">DB CONNECTIONS</span>
                    <span className={`text-md sm:text-lg font-black block ${serverState.dbConnections >= 100 ? 'text-red-500' : serverState.dbConnections > 25 ? 'text-amber-500' : 'text-emerald-400'}`}>
                      {serverState.dbConnections}/100
                    </span>
                  </div>

                  <div className="bg-zinc-950 p-2.5 rounded-lg border border-zinc-900 text-center font-mono">
                    <span className="text-[9px] text-zinc-500 block">JOBS IN QUEUE</span>
                    <span className="text-md sm:text-lg font-black block text-cyan-400">
                      {serverState.queue}
                    </span>
                  </div>
                </div>

                {/* Drag Slider to change traffic */}
                <div className="bg-zinc-950 p-4 border border-zinc-900 rounded-xl mb-6">
                  <div className="flex justify-between items-center text-xs font-mono text-zinc-400 mb-2.5">
                    <span>Simulate Audience Size:</span>
                    <span className="px-2.5 py-0.5 bg-zinc-900 rounded font-bold text-cyan-400">
                      {trafficLoad === 10 ? '10 req/sec (Normal)' : trafficLoad === 1000 ? '1,000 req/sec (Ticket Launch!)' : '50,000 req/sec (Mega Spike!)'}
                    </span>
                  </div>
                  
                  {/* Visual Radio Inputs structured like an elegant slider */}
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { val: 10, label: 'Normal' },
                      { val: 1000, label: 'Standard Ticket Drop' },
                      { val: 50000, label: 'System Blackout Stress' }
                    ].map((step) => (
                      <button
                        key={step.val}
                        onClick={() => setTrafficLoad(step.val as any)}
                        className={`text-xs font-mono py-2 rounded-lg border font-semibold transition-colors pointer-events-auto cursor-pointer ${
                          trafficLoad === step.val 
                            ? step.val === 50000 
                              ? 'bg-red-950/50 text-red-400 border-red-500'
                              : step.val === 1000
                                ? 'bg-amber-950/50 text-amber-400 border-amber-500'
                                : 'bg-emerald-950/20 text-emerald-400 border-emerald-500'
                            : 'bg-zinc-900/50 text-zinc-400 border-zinc-900 hover:bg-zinc-900'
                        }`}
                      >
                        {step.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Status Box */}
                <div className={`p-3.5 rounded-xl border flex items-center justify-between text-xs font-mono ${
                  trafficLoad === 50000 
                    ? 'bg-red-950/30 border-red-800/50 text-red-400' 
                    : trafficLoad === 1000 
                      ? 'bg-amber-950/20 border-amber-800/45 text-amber-300' 
                      : 'bg-emerald-950/20 border-emerald-800/40 text-emerald-400'
                }`}>
                  <div className="flex items-center gap-2">
                    {trafficLoad === 50000 ? (
                      <WifiOff size={16} className="text-red-500 animate-bounce" />
                    ) : (
                      <RefreshCw size={14} className={trafficLoad === 1000 ? 'animate-spin text-amber-500' : 'text-emerald-500'} />
                    )}
                    <span>Server Health: {serverState.status}</span>
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* Solution, Snippet & References Overlay card */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch pt-8 border-t border-zinc-900/40">
            <div className="md:col-span-8">
              <div className="rounded-xl bg-zinc-950 border border-zinc-900 p-4 font-mono text-[11px] leading-relaxed text-zinc-300">
                <span className="text-[10px] text-zinc-500 block mb-2">// SECURE EXPRES ENDPOINTS WITH DECOUPLED QUEUE TASK ARCHITECTURE</span>
                <pre className="overflow-x-auto text-[10px] leading-tight text-amber-400">{TECHNICAL_PROBLEMS[1].codeSnippet}</pre>
              </div>
            </div>
            <div className="md:col-span-4 flex flex-col justify-between">
              <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950/40">
                <h5 className="text-xs font-mono font-bold text-zinc-300 mb-2 flex items-center gap-1.5">
                  <BookOpen size={11} />
                  <span>References & Guides</span>
                </h5>
                <ul className="space-y-2">
                  {TECHNICAL_PROBLEMS[1].references.map((item, idx) => (
                    <li key={idx}>
                      <a 
                        href={item.url} 
                        target="_blank" 
                        referrerPolicy="no-referrer"
                        rel="noopener noreferrer" 
                        className="text-[11px] font-sans text-cyan-400 hover:underline flex items-center gap-1 pointer-events-auto"
                      >
                        <ChevronRight size={10} />
                        <span>{item.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 p-4 rounded-xl border border-zinc-500/20 bg-amber-950/10 text-xs text-amber-400">
                <Sparkles size={14} className="mb-1 text-amber-400" />
                <span>By caching static result payloads, applying rate limits, and processing transactions inside Redis task workers, developers can protect connection channels during sudden user onslaughts.</span>
              </div>
            </div>
          </div>
        </div>


        {/* ----------------- SECTION 3: Speed Changes Everything ----------------- */}
        <div id="technical-speed" className="py-20 border-b border-zinc-900">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left explanation text */}
            <div className="lg:col-span-5 text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/30 border border-cyan-500/20 text-xs text-cyan-500 font-mono mb-4">
                <Zap size={12} className="text-cyan-400 animate-pulse" />
                <span>CASE STUDY: ASSETS, PRELOADING & CDN</span>
              </div>
              <h3 className="text-3xl font-bold font-display tracking-tight text-white mb-4">
                Speed Changes Everything
              </h3>
              <p className="text-sm font-mono text-cyan-400 mb-6">
                <strong>Mystery:</strong> How do Instagram feeds, Youtube plays, and TikTok streams load in 50ms, while college logins require 10 seconds?
              </p>
              
              <p className="text-zinc-400 text-sm font-sans leading-relaxed mb-6">
                Humans assess lag in milliseconds. Over 100ms of friction triggers anxiety. Instagram caches static resources at the CDN edge (the server nearest to your physical geolocation), fetches tiny data layers asynchronously, and preloads assets before you scroll to them.
              </p>

              {/* Solution Approach */}
              <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950/70 mb-6">
                <h4 className="text-xs font-mono font-bold text-white mb-2 uppercase tracking-wide">
                  The Solution Architecture
                </h4>
                <p className="text-xs text-zinc-400 leading-relaxed font-sans mb-2">
                  Stop loading megabytes of uncompressed payloads. Establish Content Delivery Networks (CDNs) for static resources. Implement lazy-loading for code modules (Vite code splitting), cache queries with Redis, and use progressive blurring image placeholders.
                </p>
                <div className="text-[10px] font-mono text-zinc-500 flex gap-4 mt-2">
                  <span>• CDN Edge Caching</span>
                  <span>• Blur Placeholders</span>
                  <span>• Image Preloading</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Simulator */}
            <div className="lg:col-span-7">
              <div className="glass-panel rounded-2xl border-zinc-800 p-5 sm:p-6 text-left glow-emerald">
                
                {/* Simulator Header */}
                <div className="flex items-center justify-between border-b border-zinc-900 pb-3 mb-5">
                  <div className="flex items-center gap-2">
                    <Zap size={15} className="text-emerald-400" />
                    <span className="text-xs font-mono font-semibold text-zinc-200">CDN Edge Latency sandbox</span>
                  </div>
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-emerald-400 border border-zinc-800">
                    NETWORK PING MODULE
                  </span>
                </div>

                {/* Cache switcher */}
                <div className="bg-zinc-950 p-4 border border-zinc-900 rounded-xl mb-6">
                  <div className="flex justify-between items-center text-xs font-mono text-zinc-400 mb-4">
                    <span>Optimization Switcher:</span>
                    <span className={`px-2 py-0.5 rounded font-bold ${cacheActive ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-red-950 text-red-500'}`}>
                      {cacheActive ? 'OPTIMIZATIONS ACTIVE (CDN + CACHE)' : 'UNOPTIMIZED PIPELINE (NO CACHE)'}
                    </span>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => {
                        setCacheActive(true);
                        setMeasuredLatency(null);
                        setOtpLog(['Optimizations enabled: CDN static routes mounted. Redis cache active.']);
                      }}
                      className={`flex-1 font-mono text-xs py-2 rounded-lg border font-semibold transition-colors pointer-events-auto cursor-pointer ${
                        cacheActive ? 'bg-emerald-900/50 text-emerald-400 border-emerald-500' : 'bg-zinc-900/50 text-zinc-500 border-zinc-900 hover:text-zinc-200'
                      }`}
                    >
                      CDN Edge + Caching
                    </button>
                    <button
                      onClick={() => {
                        setCacheActive(false);
                        setMeasuredLatency(null);
                        setOtpLog(['Optimizations disabled: Direct, un-cached queries routed to Oregon DB center.']);
                      }}
                      className={`flex-1 font-mono text-xs py-2 rounded-lg border font-semibold transition-colors pointer-events-auto cursor-pointer ${
                        !cacheActive ? 'bg-zinc-800 text-zinc-100 border-zinc-600' : 'bg-zinc-900/50 text-zinc-500 border-zinc-900 hover:text-zinc-200'
                      }`}
                    >
                      Uncached DB direct
                    </button>
                  </div>
                </div>

                {/* Target location buttons */}
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block mb-2">Measure API Roundtrip Latency</span>
                <div className="grid grid-cols-3 gap-2 mb-6">
                  {[
                    { key: 'mumbai', text: 'Get Mumbai Node' },
                    { key: 'tokyo', text: 'Get Tokyo Node' },
                    { key: 'primary_db', text: 'Get US Central DB' }
                  ].map((loc) => (
                    <button
                      key={loc.key}
                      onClick={() => checkLatency(loc.key as any)}
                      disabled={isPinging}
                      className={`text-[10px] py-2 border rounded-lg font-mono tracking-tight font-semibold pointer-events-auto cursor-pointer ${
                        pingSrc === loc.key && isPinging ? 'bg-zinc-800 animate-pulse text-zinc-200 border-zinc-600' : 'bg-zinc-950 text-zinc-400 border-zinc-900 hover:bg-zinc-900'
                      }`}
                    >
                      {loc.text}
                    </button>
                  ))}
                </div>

                {/* Gauge results */}
                <div className="bg-zinc-950 p-4 border border-zinc-900 rounded-xl flex items-center justify-between text-center select-none font-mono">
                  <div className="text-left">
                    <span className="text-[10px] text-zinc-500 block">MEASURED PING TIME</span>
                    {isPinging ? (
                      <span className="text-lg font-bold text-zinc-400 animate-pulse">Pinging...</span>
                    ) : measuredLatency !== null ? (
                      <span className={`text-xl font-black block ${measuredLatency < 100 ? 'text-emerald-400' : measuredLatency < 500 ? 'text-amber-400' : 'text-red-500'}`}>
                        {measuredLatency}ms
                      </span>
                    ) : (
                      <span className="text-lg font-bold text-zinc-600 font-mono">Ready --</span>
                    )}
                  </div>
                  
                  <div className="text-right text-[10px] text-zinc-400">
                    <p className="mb-1 leading-none text-zinc-500">Destination: <span className="text-zinc-300 font-bold font-mono">{pingSrc.toUpperCase()}</span></p>
                    <p className="leading-none text-zinc-500">Pipeline: <span className={cacheActive ? 'text-emerald-400 font-mono font-bold' : 'text-zinc-500 font-mono'}>{cacheActive ? 'CDN Cached' : 'Direct DB Reading'}</span></p>
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* Solution, Snippet & References Overlay card */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch pt-8 border-t border-zinc-900/40">
            <div className="md:col-span-8">
              <div className="rounded-xl bg-zinc-950 border border-zinc-900 p-4 font-mono text-[11px] leading-relaxed text-zinc-300">
                <span className="text-[10px] text-zinc-500 block mb-2">// REACT BLUR PLACEHOLDER AND PROGRESSIVE IMAGE LOADING ENGINE</span>
                <pre className="overflow-x-auto text-[10px] leading-tight text-emerald-400">{TECHNICAL_PROBLEMS[2].codeSnippet}</pre>
              </div>
            </div>
            <div className="md:col-span-4 flex flex-col justify-between">
              <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950/40">
                <h5 className="text-xs font-mono font-bold text-zinc-300 mb-2 flex items-center gap-1.5">
                  <BookOpen size={11} />
                  <span>References & Guides</span>
                </h5>
                <ul className="space-y-2">
                  {TECHNICAL_PROBLEMS[2].references.map((item, idx) => (
                    <li key={idx}>
                      <a 
                        href={item.url} 
                        target="_blank" 
                        referrerPolicy="no-referrer"
                        rel="noopener noreferrer" 
                        className="text-[11px] font-sans text-cyan-400 hover:underline flex items-center gap-1 pointer-events-auto"
                      >
                        <ChevronRight size={10} />
                        <span>{item.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 p-4 rounded-xl border border-zinc-800 bg-zinc-950/40 text-xs text-zinc-400">
                <Compass size={14} className="mb-1 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
                <span>CDN Cache edge networks respond within 15ms by delivering static assets from nearby edge routers. This intercepts the request before it routes to central database structures, avoiding server overload.</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
