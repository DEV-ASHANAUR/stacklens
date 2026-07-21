import type { Topic } from "../../types";

export const dockerEngine: Topic = {
  id: "docker-engine",
  moduleId: "foundations",
  order: 7,
  difficulty: "beginner",
  estimatedMinutes: 11,
  prerequisites: ["client-and-daemon"],
  title: { bn: "Docker Engine", en: "Docker Engine" },
  explanation: { bn: "Docker Engine হলো কোর রানটাইম স্ট্যাক: daemon, APIs, এবং কন্টেইনার চালানোর উপাদান। Desktop Engine-কে সহজ UI দিয়ে মোড়ায়।", en: "Docker Engine is the core runtime stack: daemon, APIs, and components that run containers. Desktop wraps Engine with a friendlier UI." },
  easyExample: { bn: "Engine = গাড়ির ইঞ্জিন। Desktop = ড্যাশবোর্ড ও চাবি।", en: "Engine = car engine. Desktop = dashboard and key fob." },
  boardUnderstanding: { bn: "কথায় “Docker” বললে প্রায়ই Engine + CLI বোঝায়।\nভিতরে containerd/runc-এর মতো অংশ থাকে (মডিউল ২০তে গভীর)।\nএখন জানুন: Engine ছাড়া কন্টেইনার চলে না।", en: "People say “Docker” meaning Engine + CLI.\nUnder the hood sit pieces like containerd/runc (deeper in module 20).\nFor now: without Engine, containers do not run." },
  whyImportant: { bn: "Desktop vs Engine ডক্স পড়ার সময় গুলিয়ে যাওয়া কমে।", en: "Stops confusion when docs say Desktop vs Engine." },
  realWorldExample: { bn: "CI সার্ভারে প্রায়ই Docker Engine ইনস্টল থাকে — পুরো Desktop UI নয়।", en: "CI servers often install Docker Engine — not the full Desktop UI." },
  codeExample: "docker info\n# Look for lines about Server Version / runtime — Engine is healthy if Server responds",
  expectedOutput: "Client: Docker Engine - Community\nServer:\n Server Version: 27.x.x\n ...",
  visualIdea: { bn: "লেয়ার কেক: CLI → dockerd → containerd → runc।", en: "Layer cake: CLI → dockerd → containerd → runc." },
  animationKey: "flow-pipeline",
  interactiveExercise: {
    prompt: { bn: "এক বাক্যে Engine ও Desktop পার্থক্য লিখুন।", en: "One sentence: Engine vs Desktop." },
    starterCode: "Docker Engine is: ...\nDocker Desktop is: ...\n",
    solution: "Docker Engine is: the core daemon/runtime that runs containers\nDocker Desktop is: an app that installs/manages Engine plus UI/tools on Mac/Windows (and options on Linux)\n",
    hints: [
      { bn: "ইঞ্জিন vs ড্যাশবোর্ড।", en: "Engine vs dashboard." }
    ],
  },
  commonMistake: { bn: "মনে করা Desktop ছাড়া Linux সার্ভারে Docker সম্ভব নয় — Engine দিয়ে হয়।", en: "Thinking Linux servers need Desktop — Engine alone is common." },
  debuggingChallenge: {
    brokenCode: "# Wrong assumption\n# \"CI failed because Docker Desktop GUI was not open on the server\"",
    prompt: { bn: "CI-তে সাধারণত কী দরকার?", en: "What does CI usually need?" },
    fix: "# Corrected\n# \"CI needs a working Docker Engine (daemon) and CLI — not a desktop GUI session\"",
  },
  quiz: [
    {
    question: { bn: "Docker Engine মূলত কী?", en: "What is Docker Engine primarily?" },
    options: [
      { bn: "কোর রানটাইম/daemon স্ট্যাক", en: "The core runtime/daemon stack" },
      { bn: "একটি পেইন্ট অ্যাপ", en: "A paint app" },
      { bn: "একটি স্প্রেডশিট", en: "A spreadsheet" },
      { bn: "একটি গেম কনসোল", en: "A game console" }
    ],
    correctIndex: 0,
    explanation: { bn: "Engine কন্টেইনার চালায়।", en: "Engine runs containers." },
  },
    {
    question: { bn: "CI-তে সাধারণত কী ইনস্টল থাকে?", en: "What do CI hosts usually install?" },
    options: [
      { bn: "Docker Engine", en: "Docker Engine" },
      { bn: "শুধু Photoshop", en: "Only Photoshop" },
      { bn: "শুধু Excel", en: "Only Excel" },
      { bn: "শুধু Spotify", en: "Only Spotify" }
    ],
    correctIndex: 0,
    explanation: { bn: "Engine/CLI — GUI নয়।", en: "Engine/CLI — not a GUI." },
  },
    {
    question: { bn: "Desktop এর সাথে Engine-এর সম্পর্ক?", en: "How does Desktop relate to Engine?" },
    options: [
      { bn: "Desktop প্রায়ই Engine ম্যানেজ/মোড়ায়", en: "Desktop often manages/wraps Engine" },
      { bn: "এরা একই জিনিস সবসময়", en: "They are always identical" },
      { bn: "Engine শুধু ফন্ট", en: "Engine is only fonts" },
      { bn: "Desktop শুধু DNS", en: "Desktop is only DNS" }
    ],
    correctIndex: 0,
    explanation: { bn: "Desktop সুবিধার লেয়ার; Engine কোর।", en: "Desktop is convenience; Engine is core." },
  }
  ],
  securityConsiderations: { bn: "Engine আপডেট ও ন্যূনতম অ্যাক্সেস — পুরনো Engine ঝুঁকি বাড়ায়।", en: "Keep Engine updated and access minimal — old Engine increases risk." },
  practiceContext: "both",

};
