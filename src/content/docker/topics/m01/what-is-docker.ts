import type { Topic } from "../../types";

export const whatIsDocker: Topic = {
  id: "what-is-docker",
  moduleId: "foundations",
  order: 1,
  difficulty: "beginner",
  estimatedMinutes: 12,
  prerequisites: [],
  title: { bn: "Docker কী?", en: "What Docker is" },
  explanation: { bn: "Docker হলো টুল যা অ্যাপ ও তার ডিপেন্ডেন্সি একসাথে প্যাক করে কন্টেইনারে চালায়। এক মেশিনে যা চলে, অন্য মেশিনেও একইভাবে চলার কথা।", en: "Docker is a tool that packages an app with its dependencies into a container so it can run the same way on different machines." },
  easyExample: { bn: "চা বিক্রির স্টল ভাবা: কাপ, চাপাতা, চিনি এক বক্সে। যেখানেই নিয়ে যান, একই চা বানাতে পারবেন।", en: "Think of a tea stall kit in one sealed box: cups, tea, sugar. Open it anywhere and make the same tea." },
  boardUnderstanding: { bn: "Docker অ্যাপকে কন্টেইনারে চালায়। ভিতরে কোড, লাইব্রেরি, রানটাইম থাকে।\nহোস্টের Linux কার্নেল শেয়ার হয় — পুরো VM-এর মতো ভারী নয়।\n“আমার মেশিনে চলছিল” সমস্যা কমাতে টিম Docker ব্যবহার করে।", en: "Docker runs apps in containers with code, libraries, and runtime inside.\nContainers share the host Linux kernel, so they are lighter than full VMs.\nTeams use Docker to reduce “it worked on my machine” drift." },
  whyImportant: { bn: "আধুনিক ডেভ ও ডিপ্লয়ের ভিত্তি — এক প্যাকেজ, অনেক জায়গা।", en: "Foundation of modern local development and many deploy pipelines — one package, many places." },
  realWorldExample: { bn: "shop-demo ওয়েবসাইট ল্যাপটপ, CI, ও সার্ভারে একই nginx কন্টেইনারে চলে।", en: "The shop-demo website runs in the same nginx container on laptop, CI, and server." },
  codeExample: "# After Docker is installed (later module)\ndocker --version\n\n# Mental model:\n# App + deps  -->  Image  -->  Container (running)",
  expectedOutput: "Docker version 27.x.x, build ........\n# Exact version varies. A version line means the CLI is available.",
  visualIdea: { bn: "অ্যাপ জিনিসপত্র বক্সে ঢোকে → বক্স যেকোনো টেবিলে খোলে।", en: "App parts pack into a box → the box opens the same way on any table." },
  animationKey: "flow-pipeline",
  interactiveExercise: {
    prompt: { bn: "২ লাইনে লিখুন: Docker কী প্যাক করে এবং কেন।", en: "In two lines: what Docker packages and why that helps." },
    starterCode: "# Docker packages: ...\n# This helps because: ...\n",
    solution: "# Docker packages: the app plus libraries and settings it needs\n# This helps because: the same package can run on laptop, CI, and server\n",
    hints: [
      { bn: "শুধু কোড নয় — ডিপেন্ডেন্সিও ভাবুন।", en: "Think beyond source code — include dependencies." }
    ],
  },
  commonMistake: { bn: "Docker শুধু প্রোডাকশন টুল ভাবা — লোকাল ডেভেও কাজে লাগে।", en: "Thinking Docker is only for production — it is also huge for local development." },
  debuggingChallenge: {
    brokenCode: "# Wrong\n# \"Docker is a programming language like JavaScript\"",
    prompt: { bn: "এই সংজ্ঞা ভুল কেন? ঠিক করুন।", en: "Why is this wrong? Fix it." },
    fix: "# Correct\n# \"Docker is a platform for packaging and running apps in containers\"",
  },
  quiz: [
    {
    question: { bn: "Docker মূলত কী করে?", en: "What does Docker mainly do?" },
    options: [
      { bn: "শুধু ওয়েবসাইট ডিজাইন", en: "Only designs websites" },
      { bn: "অ্যাপ প্যাক ও কন্টেইনারে চালায়", en: "Packages and runs apps in containers" },
      { bn: "শুধু পাসওয়ার্ড রাখে", en: "Only stores passwords" },
      { bn: "শুধু ইমেইল পাঠায়", en: "Only sends email" }
    ],
    correctIndex: 1,
    explanation: { bn: "প্যাকেজিং ও কন্টেইনার রানই মূল কাজ।", en: "Packaging and running containers is the core job." },
  },
    {
    question: { bn: "Container কেন সাধারণত VM থেকে হালকা?", en: "Why are containers usually lighter than VMs?" },
    options: [
      { bn: "Wi‑Fi ব্যবহার করে না", en: "They never use Wi‑Fi" },
      { bn: "হোস্ট কার্নেল শেয়ার করে", en: "They share the host kernel" },
      { bn: "কোড লেখা যায় না", en: "You cannot write code" },
      { bn: "শুধু ছবি দেখায়", en: "They only show pictures" }
    ],
    correctIndex: 1,
    explanation: { bn: "শেয়ার্ড কার্নেল মানে আলাদা পুরো OS লাগে না।", en: "A shared kernel avoids a full guest OS per app." },
  },
    {
    question: { bn: "“আমার মেশিনে চলছিল” এ Docker কীভাবে সাহায্য করে?", en: "How does Docker help with “works on my machine”?" },
    options: [
      { bn: "একই প্যাকেজ পরিবেশ শেয়ার করে", en: "By sharing the same packaged environment" },
      { bn: "ইন্টারনেট বন্ধ করে", en: "By turning off the internet" },
      { bn: "কোড মুছে দেয়", en: "By deleting the code" },
      { bn: "শুধু ফন্ট বদলায়", en: "By changing fonts only" }
    ],
    correctIndex: 0,
    explanation: { bn: "একই image মানে কাছাকাছি একই পরিবেশ।", en: "The same image means a much closer environment everywhere." },
  }
  ],
  securityConsiderations: { bn: "অজানা image চালাবেন না। অফিসিয়াল/বিশ্বাসযোগ্য image দিয়ে শুরু করুন।", en: "Do not run random images. Prefer official or trusted images." },
  practiceContext: "both",

};
