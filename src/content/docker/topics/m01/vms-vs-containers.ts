import type { Topic } from "../../types";

export const vmsVsContainers: Topic = {
  id: "vms-vs-containers",
  moduleId: "foundations",
  order: 3,
  difficulty: "beginner",
  estimatedMinutes: 14,
  prerequisites: ["what-is-docker","problems-docker-solves"],
  title: { bn: "Virtual machine vs container", en: "Virtual machines vs containers" },
  explanation: { bn: "VM আলাদা guest OS চালায়। Container হোস্ট কার্নেল শেয়ার করে এবং প্রসেস আইসোলেট করে — তাই সাধারণত দ্রুত ও হালকা।", en: "A VM runs a full guest OS. A container shares the host kernel and isolates processes — usually faster and lighter." },
  easyExample: { bn: "VM = আলাদা বাড়ি প্রতি অ্যাপের জন্য। Container = একই ভবনে আলাদা ফ্ল্যাট।", en: "VM = a whole house per app. Container = separate apartments in one building." },
  boardUnderstanding: { bn: "VM: হাইপারভাইজার + guest OS + অ্যাপ। বেশি RAM/CPU, বেশি আইসোলেশন।\nContainer: namespaces/cgroups দিয়ে আইসোলেশন, শেয়ার্ড কার্নেল।\nদুটোই দরকারি — কখনো VM-এর ভিতরে Docker চলে (Desktop)।", en: "VM: hypervisor + guest OS + app. More RAM/CPU, stronger isolation.\nContainer: namespaces/cgroups isolation, shared kernel.\nBoth matter — Docker Desktop often runs Linux containers inside a VM on Mac/Windows." },
  whyImportant: { bn: "ভুল মডেল থাকলে সিকিউরিটি ও পারফরম্যান্স ভুল বুঝবেন।", en: "A wrong mental model leads to wrong security and performance expectations." },
  realWorldExample: { bn: "পুরনো monolithic অ্যাপ পুরো VM-এ; নতুন মাইক্রোসার্ভিসগুলো কন্টেইনারে।", en: "A legacy monolith stays on a VM; new microservices run as containers." },
  codeExample: "# Not runnable — comparison notes\n# VM boot: often tens of seconds to minutes\n# Container start: often about a second for a small app\n#\n# Isolation strength: VM generally stronger boundary\n# Density: containers usually pack more apps per host",
  expectedOutput: "# Conceptual topic — no required command output yet",
  visualIdea: { bn: "বাড়ি vs ফ্ল্যাট পাশাপাশি তুলনা কার্ড।", en: "House vs apartment comparison cards side by side." },
  animationKey: "compare-cards",
  interactiveExercise: {
    prompt: { bn: "টেবিল বানান: Startup speed, Isolation, Kernel — VM vs container।", en: "Make a table: Startup speed, Isolation, Kernel — VM vs container." },
    starterCode: "| Topic | VM | Container |\n|-------|----|-----------|\n| Startup | | |\n| Isolation | | |\n| Kernel | | |\n",
    solution: "| Topic | VM | Container |\n|-------|----|-----------|\n| Startup | slower | faster |\n| Isolation | stronger (guest OS) | process-level on shared kernel |\n| Kernel | own guest kernel | shares host kernel |\n",
    hints: [
      { bn: "Kernel কলামটি সবচেয়ে গুরুত্বপূর্ণ।", en: "The kernel row is the key insight." }
    ],
  },
  commonMistake: { bn: "Container = ছোট VM ভাবা। আসলে শেয়ার্ড কার্নেল মডেল আলাদা।", en: "Calling a container a tiny VM — the shared-kernel model is different." },
  debuggingChallenge: {
    brokenCode: "# Wrong architecture note\n# \"Each container includes a full Windows/Linux guest OS like a VM\"",
    prompt: { bn: "নোটটি ঠিক করুন।", en: "Correct the note." },
    fix: "# Correct\n# \"Containers share the host kernel; they do not each ship a full guest OS like a VM\"",
  },
  quiz: [
    {
    question: { bn: "Container সাধারণত কী শেয়ার করে?", en: "What do containers usually share?" },
    options: [
      { bn: "হোস্ট কার্নেল", en: "The host kernel" },
      { bn: "আলাদা guest OS প্রতিটি", en: "A full guest OS each" },
      { bn: "শুধু প্রিন্টার", en: "Only the printer" },
      { bn: "শুধু মনিটর", en: "Only the monitor" }
    ],
    correctIndex: 0,
    explanation: { bn: "শেয়ার্ড কার্নেলই মূল পার্থক্য।", en: "Shared kernel is the core difference." },
  },
    {
    question: { bn: "সাধারণত কোনটা বেশি আইসোলেটেড?", en: "Which is usually more strongly isolated?" },
    options: [
      { bn: "Container", en: "Container" },
      { bn: "VM", en: "VM" },
      { bn: "একটি টেক্সট ফাইল", en: "A text file" },
      { bn: "একটি PNG", en: "A PNG" }
    ],
    correctIndex: 1,
    explanation: { bn: "Guest OS বাউন্ডারি সাধারণত শক্তিশালী।", en: "A guest OS boundary is generally stronger." },
  },
    {
    question: { bn: "Mac-এ Docker Desktop প্রায়ই কী করে?", en: "On Mac, Docker Desktop often does what?" },
    options: [
      { bn: "Linux কন্টেইনারের জন্য হালকা VM ব্যবহার করে", en: "Uses a lightweight VM for Linux containers" },
      { bn: "কোড মুছে দেয়", en: "Deletes your code" },
      { bn: "Wi‑Fi বন্ধ করে", en: "Disables Wi‑Fi" },
      { bn: "শুধু PDF খোলে", en: "Only opens PDFs" }
    ],
    correctIndex: 0,
    explanation: { bn: "Linux কন্টেইনারের জন্য VM লেয়ার থাকে।", en: "A VM layer supports Linux containers on Mac/Windows." },
  }
  ],
  securityConsiderations: { bn: "Container আইসোলেশন যথেষ্ট মনে করে privileged মোড চালাবেন না।", en: "Do not assume container isolation is enough — avoid privileged mode casually." },
  practiceContext: "both",

};
