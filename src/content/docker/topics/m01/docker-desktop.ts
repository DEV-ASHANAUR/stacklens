import type { Topic } from "../../types";

export const dockerDesktop: Topic = {
  id: "docker-desktop",
  moduleId: "foundations",
  order: 8,
  difficulty: "beginner",
  estimatedMinutes: 10,
  prerequisites: ["docker-engine"],
  title: { bn: "Docker Desktop", en: "Docker Desktop" },
  explanation: { bn: "Docker Desktop Mac/Windows (এবং Linux অপশন) এ Engine, UI, এবং টুল একসাথে দেয়। লোকাল ডেভের জন্য সুবিধাজনক।", en: "Docker Desktop packages Engine, UI, and tools for Mac/Windows (and a Linux option). Convenient for local development." },
  easyExample: { bn: "ফোনের “অল‑ইন‑ওয়ান” অ্যাপ: স্টার্ট বাটন, সেটিংস, স্ট্যাটাস লাইট।", en: "An all-in-one phone app: start button, settings, status lights." },
  boardUnderstanding: { bn: "Desktop VM/লিনাক্স এনভায়রনমেন্ট ম্যানেজ করতে পারে।\nরিসোর্স স্লাইডার (CPU/RAM) ডেভ মেশিনকে প্রভাবিত করে।\nপ্রোডাকশন সার্ভারে Desktop চালানো সাধারণ অনুশীলন নয় — Engine ব্যবহার হয়।\nলাইসেন্স/সংস্থার নিয়ম মেনে চলুন।", en: "Desktop may manage a VM/Linux environment.\nResource sliders (CPU/RAM) affect your laptop.\nProduction servers usually run Engine, not Desktop.\nFollow license and organization rules." },
  whyImportant: { bn: "অনেক শিক্ষার্থীর প্রথম ইনস্টল পথ Desktop।", en: "For many learners, Desktop is the first install path." },
  realWorldExample: { bn: "দলের সবাই Desktop দিয়ে একই Compose স্ট্যাক চালায়; সার্ভারে Engine।", en: "The team runs the same Compose stack via Desktop; servers use Engine." },
  codeExample: "# After Desktop is running:\ndocker version\ndocker info\n\n# If these fail, open Desktop and wait until it shows \"running\"",
  expectedOutput: "# Healthy Desktop usually means both Client and Server sections appear",
  visualIdea: { bn: "Desktop প্যানেল: স্টার্ট বাটন + CPU/RAM স্লাইডার।", en: "Desktop panel: start button + CPU/RAM sliders." },
  animationKey: "flow-pipeline",
  interactiveExercise: {
    prompt: { bn: "লোকাল ডেভ vs প্রোডাকশন সার্ভারে Desktop কখন ব্যবহার করবেন লিখুন।", en: "When to use Desktop for local vs production servers." },
    starterCode: "Local learning laptop: ...\nProduction Linux server: ...\n",
    solution: "Local learning laptop: Docker Desktop is a common, convenient choice\nProduction Linux server: prefer Docker Engine (no Desktop GUI dependency)\n",
    hints: [
      { bn: "সুবিধা vs সার্ভার ন্যূনতমতা।", en: "Convenience vs server minimalism." }
    ],
  },
  commonMistake: { bn: "Desktop বন্ধ রেখে কমান্ড চালানো — daemon নেই বলে এরর।", en: "Running CLI commands while Desktop is stopped — daemon errors." },
  debuggingChallenge: {
    brokenCode: "docker ps\n# Cannot connect to the Docker daemon",
    prompt: { bn: "Desktop ব্যবহারকারী হিসেবে প্রথম কী চেক করবেন?", en: "As a Desktop user, what do you check first?" },
    fix: "# Start Docker Desktop and wait until the engine is running, then retry docker ps",
  },
  quiz: [
    {
    question: { bn: "Docker Desktop কার জন্য সবচেয়ে সুবিধাজনক?", en: "Who is Docker Desktop most convenient for?" },
    options: [
      { bn: "লোকাল ডেভেলপার (বিশেষত Mac/Windows)", en: "Local developers (especially Mac/Windows)" },
      { bn: "শুধু প্রিন্টার", en: "Only printers" },
      { bn: "শুধু রাউটার ফার্মওয়্যার", en: "Only router firmware" },
      { bn: "শুধু কফি মেশিন", en: "Only coffee machines" }
    ],
    correctIndex: 0,
    explanation: { bn: "লোকাল ডেভ UX-এর জন্য Desktop।", en: "Desktop targets local developer UX." },
  },
    {
    question: { bn: "প্রোডাকশন Linux সার্ভারে সাধারণ পছন্দ?", en: "Common choice on production Linux servers?" },
    options: [
      { bn: "Docker Engine", en: "Docker Engine" },
      { bn: "শুধু Desktop GUI সেশন", en: "Only a Desktop GUI session" },
      { bn: "শুধু Paint", en: "Only Paint" },
      { bn: "শুধু Notepad", en: "Only Notepad" }
    ],
    correctIndex: 0,
    explanation: { bn: "সার্ভারে Engine সাধারণ।", en: "Servers commonly use Engine." },
  },
    {
    question: { bn: "Desktop রিসোর্স স্লাইডার কী প্রভাব করে?", en: "What do Desktop resource sliders affect?" },
    options: [
      { bn: "ল্যাপটপের CPU/RAM বরাদ্দ", en: "CPU/RAM allocated on your laptop" },
      { bn: "চাঁদের কক্ষপথ", en: "The moon orbit" },
      { bn: "শুধু ফন্ট সাইজ", en: "Only font size" },
      { bn: "শুধু ওয়ালপেপার", en: "Only wallpaper" }
    ],
    correctIndex: 0,
    explanation: { bn: "VM/Engine রিসোর্স সীমা।", en: "They bound VM/Engine resources." },
  }
  ],
  securityConsiderations: { bn: "Desktop সেটিংসে ফাইল শেয়ারিং ও Kubernetes অপশন সচেতনভাবে চালু করুন।", en: "Enable file sharing and optional Kubernetes features deliberately in Desktop settings." },
  practiceContext: "development",

};
