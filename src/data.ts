import { ResourceCard, TechnicalProblem, HumanAspect } from './types';

export const RESOURCES: ResourceCard[] = [
  // Backend fundamentals
  {
    id: 'b1',
    category: 'backend',
    title: 'Understanding Reliable Message Queues',
    description: 'Learn the architectural patterns behind RabbitMQ, Kafka, and Redis Pub/Sub for handling asynchronous message queues safely.',
    url: 'https://roadmap.sh/backend'
  },
  {
    id: 'b2',
    category: 'backend',
    title: 'Designing Robust Retry Mechanisms',
    description: 'Explore exponential backoff, jitter, and circuit breaker patterns to prevent cascading failures of your API calls.',
    url: 'https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/'
  },
  // Frontend optimization
  {
    id: 'f1',
    category: 'frontend',
    title: 'MDN Web Performance Guide',
    description: 'A comprehensive collection of performance guidelines covering lazy loading, preload headers, asset optimization, and critical render path rendering.',
    url: 'https://developer.mozilla.org/en-US/docs/Web/Performance'
  },
  {
    id: 'f2',
    category: 'frontend',
    title: 'Vercel’s Guide to Core Web Vitals',
    description: 'Actionable techniques for diagnosing and optimizing key user-experience metrics including LCP, FID, and CLS scores.',
    url: 'https://web.dev/vitals/'
  },
  // AI-assisted development
  {
    id: 'a1',
    category: 'ai',
    title: 'Pragmatic AI Prompting for Engineers',
    description: 'Practical tactics and architectures for treating LLMs as coding partners while adhering to strict code styling, clean layers, and rigorous testing.',
    url: 'https://www.promptingguide.ai/'
  },
  {
    id: 'a2',
    category: 'ai',
    title: 'Refactoring Spaghetti Code',
    description: 'An industry checklist of structural bad smells, clean naming, modular boundaries, and refactoring techniques to transform AI-written drafts.',
    url: 'https://refactoring.guru/'
  },
  // Debugging and deployment
  {
    id: 'd1',
    category: 'ops',
    title: 'The Art of Systematic Debugging',
    description: 'A structural handbook on dissecting production stack traces, isolating environment mutations, using breakpoints, and writing regression tests.',
    url: 'https://scoutapm.com/blog/how-to-debug-code'
  },
  {
    id: 'd2',
    category: 'ops',
    title: '12-Factor App Methodology',
    description: 'Clean cloud configurations, environment boundaries, and stateless process architectures that prevent structural bugs before deployment.',
    url: 'https://12factor.net/'
  },
  // Developer communication
  {
    id: 'c1',
    category: 'communications',
    title: 'How to Write Premium Bug Reports',
    description: 'Clear structural outlines for bug reports that engineers love: include steps to reproduce, environment configs, payload logs, and expected outcomes.',
    url: 'https://github.com/idiomatic-collaborations/write-bug-reports'
  },
  {
    id: 'c2',
    category: 'communications',
    title: 'Asking Smart Technical Questions',
    description: 'The legendary guide on how to present bugs in forums, teams, or communities to secure swift, precise, and respectful troubleshooting answers.',
    url: 'http://www.catb.org/~esr/faqs/smart-questions.html'
  },
  // Technical writing
  {
    id: 'w1',
    category: 'writing',
    title: 'Google’s Technical Writing Course',
    description: 'Free peer learning courses directly from Google for software engineers covering active voice, clear structures, and empathetic documentation.',
    url: 'https://developers.google.com/tech-writing/'
  },
  {
    id: 'w2',
    category: 'writing',
    title: 'Building a Captivating Developer Profile README',
    description: 'A curated showcase of dynamic, clean, interactive profile README templates that tell unforgettable technical stories about your work.',
    url: 'https://github.com/abhisheknaiidu/awesome-github-profile-readme'
  },
  // Open source and communities
  {
    id: 'o1',
    category: 'community',
    title: 'First Timers Only - GitHub Guide',
    description: 'A welcoming platform that pairs fresh student contributors with simple, open-source bugs to breach the participation anxiety wall.',
    url: 'https://www.firsttimersonly.com/'
  },
  {
    id: 'o2',
    category: 'community',
    title: 'The Open Source Guide from GitHub',
    description: 'Learn how to contribute to, maintain, and structure open-source projects without fear, establishing credibility in global dev communities.',
    url: 'https://opensource.guide/'
  },
  // System design basics
  {
    id: 's1',
    category: 'design',
    title: 'System Design Primer',
    description: 'The definitive open reference guide on scalability, horizontal sizing, load balancers, database replication, and system trade-offs.',
    url: 'https://github.com/donnemartin/system-design-primer'
  },
  // UX thinking
  {
    id: 'u1',
    category: 'design',
    title: 'Laws of UX',
    description: 'An interactive handbook displaying physical laws, user perception guidelines, and psychological behaviors that dictate clean, effortless product visuals.',
    url: 'https://lawsofux.com/'
  }
];

export const TECHNICAL_PROBLEMS: TechnicalProblem[] = [
  {
    id: 'fails-constantly',
    title: 'Software Fails Constantly',
    subtitle: 'Real-world operations are messy, chaotic networks.',
    mystery: 'Why do OTP codes sometimes come 10 minutes late (or never)?',
    visualType: 'otp',
    codeSnippet: `// Standard Fail-Proof Retry Pattern
async function sendOTPWithRetry(userId, attempt = 1, delay = 1000) {
  try {
    const provider = getActiveSMSProvider();
    await provider.send(userId, "Your verification code is: 5824");
    log.info(\`OTP sent via \${provider.name} on attempt \${attempt}\`);
  } catch (error) {
    if (attempt >= 3) {
      log.error(\`Failed SMS on third attempt. Switching provider...\`);
      return fallbackToSecondarySMS(userId); // Circuit breaker pattern
    }
    const nextDelay = delay * 2 + Math.random() * 200; // Exponential Backoff + Jitter
    await sleep(nextDelay);
    return sendOTPWithRetry(userId, attempt + 1, nextDelay);
  }
}`,
    codeLanguage: 'javascript',
    engineeringLesson: 'In the real world, network routes fail, external services rate-limit you, and SMS gateways buffer under load. If you write step-by-step linear code without handling transient service downtimes, your system will crumble immediately.',
    practicalApproach: 'Always assume downstream APIs will fail. Use message queues (RabbitMQ, BullMQ, Redis) to handle jobs asynchronously, construct circuit breakers that transition to fallback services automatically, and implement Exponential Backoff with Jitter for network retries.',
    references: [
      { title: 'Exponential Backoff on AWS', url: 'https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/' },
      { title: 'Understanding BullMQ & Redis Job Queues', url: 'https://docs.bullmq.io/' }
    ]
  },
  {
    id: 'predictable-users',
    title: 'Users Are Unpredictable',
    subtitle: 'Traffic is non-linear. The crowd comes holding tickets.',
    mystery: 'Why do ticket portals, exam result databases, and concert applications crash instantly?',
    visualType: 'traffic',
    codeSnippet: `// Simple Rate-Limiting Express Interceptor
import rateLimit from 'express-rate-limit';

export const bookingLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute window
  max: 10,             // Limit each IP to 10 purchases
  message: {
    status: 429,
    error: 'Too many requests. Please wait and click purchase again later.'
  },
  standardHeaders: true,
  legacyHeaders: false
});

// Always construct stateless queuing systems for heavy transactions
app.post('/api/book-ipl-tickets', bookingLimiter, async (req, res) => {
  const transactionId = crypto.randomUUID();
  await jobQueue.add({ userId: req.user.id, matchId: req.body.matchId, transId: transactionId });
  res.status(202).json({ status: 'queued', checkAt: \`/api/queue/\${transactionId}\` });
});`,
    codeLanguage: 'javascript',
    engineeringLesson: 'At 10:00 AM, 100,000 students click "Check Result" simultaneously. Linear database queries (SELECT * FROM results WHERE id=x) will lock your tables, exhaust connection pools, and crash the server instantly.',
    practicalApproach: 'Decouple high-demand action handlers. Don\'t perform write-heavy DB updates directly during high-traffic spikes. Use Rate Limiting to repel scraping bots, throttle requests, and queue bookings immediately returning a "Queued ID." Then process purchases steadily in the background.',
    references: [
      { title: 'Designing Rate Limiters - System Design Primer', url: 'https://github.com/donnemartin/system-design-primer' },
      { title: 'Redis Rate Limiting Architectures', url: 'https://redis.io/glossary/rate-limiting/' }
    ]
  },
  {
    id: 'speed-as-feature',
    title: 'Speed Changes Everything',
    subtitle: 'Responsiveness dictates retention and psychological delight.',
    mystery: 'How do Instagram comments and YouTube plays load in 50ms, while college login pages take 12 seconds?',
    visualType: 'speed',
    codeSnippet: `// Browser Cache-Control & Service Worker Asset Pre-fetch
// response.setHeader('Cache-Control', 'public, max-age=31536000, immutable');

export function ImageWithPreload({ src, placeholderSrc, alt }) {
  const [currentSrc, setCurrentSrc] = useState(placeholderSrc);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      setCurrentSrc(src);
      setIsLoaded(true);
    };
  }, [src]);

  return (
    <div className="relative overflow-hidden aspect-video rounded-xl bg-zinc-950">
      <img 
        src={currentSrc} 
        alt={alt}
        className={\`w-full h-full object-cover transition-all duration-700 \${isLoaded ? 'blur-0 scale-100' : 'blur-lg scale-105 opacity-50'}\`}
      />
    </div>
  );
}`,
    codeLanguage: 'javascript',
    engineeringLesson: 'Speed isn\'t just cool code; it\'s psychology. Slow performance feels broken. Large bundlers, unoptimized un-indexed queries, and fetching redundant global static variables from servers on every reload destroy retention.',
    practicalApproach: 'Leverage Content Delivery Networks (CDNs) to place assets next to users. Cache immutable API fields in memory (Redis), utilize progressive image loading (blur placeholders), fetch queries in batches, and use client lazy-suspense so modules load only when on-screen.',
    references: [
      { title: 'How CDN Edge Caching Works', url: 'https://developer.mozilla.org/en-US/docs/Glossary/CDN' },
      { title: 'Vite’s Asset Preloading & Code Splitting', url: 'https://vite.dev/guide/features.html' }
    ]
  }
];

export const HUMAN_ASPECTS: HumanAspect[] = [
  {
    id: 'human-comms',
    title: 'Communication Is Part of Engineering',
    subtitle: 'Words are compile-able vectors.',
    iconName: 'MessageSquareText',
    topicType: 'communication',
    lesson: 'Clarity in writing saves 100x engineering hours. The best tech design in the world fails if developers cannot explain why a change matters or fail to submit actionable reproduction steps for an interactive issue.',
    interactiveChallenge: 'Interactive Comparison: Tap tabs to contrast developer tickets that stall projects vs. tickets that align the whole crew immediately.'
  },
  {
    id: 'human-ux',
    title: 'Users Care More About Trust Than Features',
    subtitle: 'Code is useless until it touches user experience.',
    iconName: 'Users',
    topicType: 'ux',
    lesson: 'Students often search for the most mathematically complex functions. But users just search for ease, security, consistency, speed, and safety. A fast page with zero bugs is infinitely superior to a buggy portal carrying 100 features.',
    interactiveChallenge: 'UI Critique Sandbox: Push knobs to spot how complex multi-level select cards create UI friction versus streamlined tap-to-select configurations.'
  },
  {
    id: 'human-sharing',
    title: 'Writing and Sharing Accelerate Growth',
    subtitle: 'The ultimate professional compound interest.',
    iconName: 'Share2',
    topicType: 'sharing',
    lesson: 'Writing technical blogs, maintaining README files, tweeting bug resolutions, and participating in forums creates permanent learning nodes. Teaching is the best form of learning.',
    interactiveChallenge: 'The Developer Growth loop: Click cards to visualize how to convert simple local debug notes into articles, repositories, status posts, and community trust.'
  },
  {
    id: 'human-participation',
    title: 'Confidence Comes From Participating',
    subtitle: 'Stop reading docs; start joining rooms.',
    iconName: 'Sparkles',
    topicType: 'participation',
    lesson: 'Developers don\'t become capable first and then enter hackathons; they go to hackathons to break things, build adrenaline, fail with servers, meet teammates, and emerge confident.',
    interactiveChallenge: 'Adrenaline Milestones: Drag through custom step paths of a classic Student Meetup or Hackathon to see how real confidence is forged in action.'
  },
  {
    id: 'human-questions',
    title: 'Asking Better Questions Is a Superpower',
    subtitle: 'The structure of queries constructs answers.',
    iconName: 'HelpCircle',
    topicType: 'questions',
    lesson: 'When asking senior devs or community forums for support, sending screenshot-only blobs of "not working" is a dead-end direction. Crafting structured, clear questions is a core engineering metric.',
    interactiveChallenge: 'Query Builder: Select snippets to assemble a flawless, review-ready technical question.'
  }
];
