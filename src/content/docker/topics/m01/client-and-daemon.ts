import type { Topic } from "../../types";

export const clientAndDaemon: Topic = {
  id: "client-and-daemon",
  moduleId: "foundations",
  order: 6,
  difficulty: "beginner",
  estimatedMinutes: 12,
  prerequisites: ["docker-architecture"],
  title: { bn: "Docker client ও daemon", en: "Docker client and daemon" },
  explanation: { bn: "Client হলো docker কমান্ড (বা UI)। Daemon (dockerd) API শোনে এবং কন্টেইনার/image ম্যানেজ করে। তারা সাধারণত একই মেশিনে থাকে।", en: "The client is the docker command (or UI). The daemon (dockerd) listens on an API and manages containers/images. They usually live on the same machine." },
  easyExample: { bn: "আপনি ফোন অ্যাপে অর্ডার দেন (client); রান্নাঘর রান্না করে (daemon)।", en: "You place an order in a phone app (client); the kitchen cooks (daemon)." },
  boardUnderstanding: { bn: "Client ছাড়া daemon চলতে পারে কিন্তু আপনি সহজে কমান্ড দিতে পারবেন না।\nDaemon ছাড়া client শুধু এরর দেখাবে।\nLinux-এ প্রায়ই Unix socket: /var/run/docker.sock — এই সকেট অ্যাক্সেস প্রায় root-এর সমান ক্ষমতা।", en: "A daemon can run without your CLI session, but you cannot easily drive it.\nWithout a daemon, the client only shows connection errors.\nOn Linux the API is often a Unix socket: /var/run/docker.sock — access is nearly root-equivalent." },
  whyImportant: { bn: "ডিবাগ ও সিকিউরিটি দুটোতেই client/daemon সীমা জানা জরুরি।", en: "Debugging and security both need a clear client/daemon boundary." },
  realWorldExample: { bn: "Desktop বন্ধ থাকলে CLI বলে daemon নেই — অ্যাপ কোড ভাঙেনি।", en: "When Desktop is stopped, the CLI says no daemon — your app code is not “broken”." },
  codeExample: "docker version\n# Look for Client: and Server: sections\n\n# If daemon is down you may see:\n# Cannot connect to the Docker daemon at unix:///var/run/docker.sock",
  expectedOutput: "Client:\n Version:    27.x.x\nServer:\n Engine:\n  Version:   27.x.x",
  visualIdea: { bn: "Client ↔ Daemon: অর্ডার যায়, রান্নাঘর কাজ করে, উত্তর ফেরে।", en: "Client ↔ Daemon: order goes out, kitchen works, reply comes back." },
  animationKey: "client-daemon",
  interactiveExercise: {
    prompt: { bn: "লিখুন: client কী পাঠায়, daemon কী করে।", en: "Write: what the client sends, what the daemon does." },
    starterCode: "Client sends: ...\nDaemon does: ...\nIf daemon is stopped: ...\n",
    solution: "Client sends: API requests / commands\nDaemon does: pull images, create/start containers, networks, volumes\nIf daemon is stopped: client errors; containers are not managed\n",
    hints: [
      { bn: "অর্ডার vs রান্নাঘর।", en: "Order vs kitchen." }
    ],
  },
  commonMistake: { bn: "docker.sock যেকোনো কন্টেইনারে মাউন্ট করা — সেটি হোস্ট নিয়ন্ত্রণের মতো।", en: "Mounting docker.sock into random containers — that is near host control." },
  debuggingChallenge: {
    brokenCode: "permission denied while trying to connect to the Docker daemon socket",
    prompt: { bn: "সম্ভাব্য কারণ কী? (সমাধান ধারণা লিখুন, আসল সিক্রেট নয়)", en: "Likely causes? (write safe fix ideas, no real secrets)" },
    fix: "# Common safe fixes (pick what matches your OS):\n# - Start Docker Desktop / dockerd service\n# - Use an account in the docker group (Linux) instead of random sudo habits\n# - Check DOCKER_HOST / context is intentional\n# Never paste real credentials into examples",
  },
  quiz: [
    {
    question: { bn: "docker CLI মূলত কী?", en: "What is the docker CLI mainly?" },
    options: [
      { bn: "Client", en: "A client" },
      { bn: "Registry নিজেই", en: "The registry itself" },
      { bn: "একটি ডাটাবেস", en: "A database" },
      { bn: "একটি CPU", en: "A CPU" }
    ],
    correctIndex: 0,
    explanation: { bn: "CLI হলো client টুল।", en: "The CLI is the client tool." },
  },
    {
    question: { bn: "docker.sock অ্যাক্সেস কেন সংবেদনশীল?", en: "Why is docker.sock access sensitive?" },
    options: [
      { bn: "হোস্টে প্রায় root-সমতুল্য নিয়ন্ত্রণ দিতে পারে", en: "It can grant near root-equivalent host control" },
      { bn: "শুধু রং বদলায়", en: "It only changes colors" },
      { bn: "শুধু ফন্ট বদলায়", en: "It only changes fonts" },
      { bn: "কিছু করে না", en: "It does nothing" }
    ],
    correctIndex: 0,
    explanation: { bn: "Daemon API শক্তিশালী।", en: "The daemon API is powerful." },
  },
    {
    question: { bn: "Daemon বন্ধ থাকলে client কী দেখায়?", en: "If the daemon is stopped, what does the client show?" },
    options: [
      { bn: "কানেक्शन এরর", en: "A connection error" },
      { bn: "সবসময় সফল রান", en: "Always a successful run" },
      { bn: "শুধু গান", en: "Only music" },
      { bn: "শুধু মানচিত্র", en: "Only a map" }
    ],
    correctIndex: 0,
    explanation: { bn: "Client daemon খুঁজে না পেলে এরর দেয়।", en: "The client errors when it cannot reach the daemon." },
  }
  ],
  securityConsiderations: { bn: "docker.sock শেয়ার ও remote daemon এক্সপোজার সীমিত রাখুন।", en: "Limit docker.sock sharing and remote daemon exposure." },
  practiceContext: "both",
  commandLesson: {
    flags: [
      { flag: "(none for docker version)", meaning: { bn: "মূল কমান্ড — ক্লায়েন্ট/সার্ভার ভার্সন দেখায়", en: "Base command — shows client and server versions" } }
    ],
    expectedOutput: "Client: ...\nServer: ...",
    internalChanges: { bn: "Client লোকাল বাইনারি তথ্য প্রিন্ট করে এবং daemon API থেকে সার্ভার তথ্য চায়।", en: "Client prints local binary info and asks the daemon API for server info." },
    cleanupCommand: "# No resources created — nothing to delete",
    
  },
};
