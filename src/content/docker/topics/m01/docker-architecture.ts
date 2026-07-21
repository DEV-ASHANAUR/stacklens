import type { Topic } from "../../types";

export const dockerArchitecture: Topic = {
  id: "docker-architecture",
  moduleId: "foundations",
  order: 5,
  difficulty: "beginner",
  estimatedMinutes: 14,
  prerequisites: ["images-vs-containers"],
  title: { bn: "Docker architecture", en: "Docker architecture" },
  explanation: { bn: "আপনি Docker client ব্যবহার করেন। Client daemon-কে কমান্ড পাঠায়। Daemon image, container, network, volume ম্যানেজ করে। Registry থেকে image আনে।", en: "You use the Docker client. The client talks to the daemon. The daemon manages images, containers, networks, and volumes. Registries store images." },
  easyExample: { bn: "রেস্টুরেন্ট: আপনি ওয়েটার (client), রান্নাঘর (daemon), গুদাম (registry)।", en: "Restaurant: you speak to the waiter (client), kitchen cooks (daemon), warehouse supplies (registry)." },
  boardUnderstanding: { bn: "Client: docker CLI বা Desktop UI।\nDaemon (dockerd): আসল কাজ।\nHost: যেখানে daemon চলে।\nRegistry: Docker Hub বা প্রাইভেট registry।\nএই ফ্লো না বুঝলে “কমান্ড চালালাম কিন্তু কিছু হয়নি” ডিবাগ কঠিন।", en: "Client: docker CLI or Desktop UI.\nDaemon (dockerd): does the real work.\nHost: where the daemon runs.\nRegistry: Docker Hub or a private registry.\nWithout this flow, “I ran a command and nothing happened” is hard to debug." },
  whyImportant: { bn: "প্রতিটি কমান্ড কোথায় কাজ করে বোঝা যায়।", en: "You understand where each command actually takes effect." },
  realWorldExample: { bn: "ল্যাপটপের CLI ক্লাউড VM-এর daemon-কে নির্দেশ দিতে পারে (DOOD/remote context) — সাবধানে।", en: "A laptop CLI can point at a remote daemon (advanced/remote context) — use carefully." },
  codeExample: "# Local architecture check commands (next modules deepen these)\ndocker version   # shows client and server sections\ndocker info      # shows daemon/host details",
  expectedOutput: "Client: Docker Engine - Community\n Version:           27.x.x\nServer: Docker Engine - Community\n Engine:\n  Version:          27.x.x\n# If Server is missing, the daemon is not reachable",
  visualIdea: { bn: "Client → Daemon → Registry তীরচিহ্ন অ্যানিমেশন।", en: "Animated arrows: Client → Daemon → Registry." },
  animationKey: "client-daemon",
  interactiveExercise: {
    prompt: { bn: "তিন বাক্স লেবেল করুন: Client, Daemon, Registry — প্রত্যেকের এক কাজ।", en: "Label three boxes: Client, Daemon, Registry — one job each." },
    starterCode: "Client: ...\nDaemon: ...\nRegistry: ...\n",
    solution: "Client: sends commands (CLI/UI)\nDaemon: creates/runs containers and manages local objects\nRegistry: stores and serves images\n",
    hints: [
      { bn: "কে আদেশ দেয়, কে রান্না করে, কে মাল রাখে।", en: "Who orders, who cooks, who warehouses." }
    ],
  },
  commonMistake: { bn: "মনে করা docker কমান্ড নিজেই কন্টেইনার চালায় — আসলে daemon চালায়।", en: "Thinking the CLI itself runs containers — the daemon does." },
  debuggingChallenge: {
    brokenCode: "# Symptom note\n# docker run hello-world\n# error: Cannot connect to the Docker daemon",
    prompt: { bn: "সমস্যা কোথায় — client নাকি daemon?", en: "Is the problem the client or the daemon side?" },
    fix: "# Diagnosis\n# CLI (client) works enough to print the error, but cannot reach dockerd.\n# Fix daemon/Desktop service, permissions, or context — not \"rewrite the app\".",
  },
  quiz: [
    {
    question: { bn: "dockerd কী?", en: "What is dockerd?" },
    options: [
      { bn: "Docker daemon প্রসেস", en: "The Docker daemon process" },
      { bn: "একটি CSS ফাইল", en: "A CSS file" },
      { bn: "একটি ডোমেইন নাম", en: "A domain name" },
      { bn: "একটি কীবোর্ড শর্টকাট", en: "A keyboard shortcut" }
    ],
    correctIndex: 0,
    explanation: { bn: "dockerd হলো daemon।", en: "dockerd is the daemon." },
  },
    {
    question: { bn: "Registry মূলত কী রাখে?", en: "What does a registry mainly store?" },
    options: [
      { bn: "Images", en: "Images" },
      { bn: "কীবোর্ড", en: "Keyboards" },
      { bn: "শুধু PDF", en: "Only PDFs" },
      { bn: "শুধু Wi‑Fi পাসওয়ার্ড", en: "Only Wi‑Fi passwords" }
    ],
    correctIndex: 0,
    explanation: { bn: "Registry image হাব।", en: "Registries are image hubs." },
  },
    {
    question: { bn: "docker version-এ Server না দেখালে কী বোঝায়?", en: "If docker version shows no Server section, what does that mean?" },
    options: [
      { bn: "Daemon পৌঁছানো যাচ্ছে না", en: "The daemon is not reachable" },
      { bn: "সব ঠিক আছে", en: "Everything is fine" },
      { bn: "ইন্টারনেট বেশি দ্রুত", en: "Internet is too fast" },
      { bn: "কফি শেষ", en: "Coffee ran out" }
    ],
    correctIndex: 0,
    explanation: { bn: "Client আছে কিন্তু Server/daemon নেই।", en: "Client exists but server/daemon is missing." },
  }
  ],
  securityConsiderations: { bn: "যে daemon-এ কানেক্ট করবেন সেটি বিশ্বাসযোগ্য হতে হবে — remote daemon = সেই হোস্টের ক্ষমতা।", en: "Only connect to trusted daemons — remote daemon access is powerful on that host." },
  practiceContext: "both",

};
