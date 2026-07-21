import type { Topic } from "../../types";

export const problemsDockerSolves: Topic = {
  id: "problems-docker-solves",
  moduleId: "foundations",
  order: 2,
  difficulty: "beginner",
  estimatedMinutes: 10,
  prerequisites: ["what-is-docker"],
  title: { bn: "Docker কী সমস্যা সমাধান করে", en: "Problems Docker solves" },
  explanation: { bn: "ভিন্ন OS, ভিন্ন লাইব্রেরি ভার্সন, জটিল সেটআপ — Docker এগুলোকে image-এ বেঁধে পুনরাবৃত্তিযোগ্য করে।", en: "Different OS setups, library versions, and long install guides — Docker bundles them into a repeatable image." },
  easyExample: { bn: "তিন ল্যাপটপে Node ১৮/২০/২২ — প্রজেক্ট ভাঙে। এক Docker image সবাইকে এক ভার্সনে আনে।", en: "Three laptops have Node 18/20/22 and the project breaks. One image pins the same version for everyone." },
  boardUnderstanding: { bn: "সাধারণ সমস্যা: ডিপেন্ডেন্সি অমিল, ধীর অনবোর্ডিং, CI vs লোকাল আলাদা আচরণ, হাতে ইনস্টল করা সার্ভার।\nDocker রেসিপি ফ্রিজ করে। খারাপ Dockerfile খারাপ ফল দেয় — কিন্তু পরিবেশ ড্রিফট কমায়।", en: "Common problems: dependency mismatch, slow onboarding, CI vs laptop drift, hand-installed servers.\nDocker freezes the recipe. A bad Dockerfile still hurts — but environment drift shrinks." },
  whyImportant: { bn: "কেন শিখছেন বোঝা — কমান্ড মুখস্থ নয়, সমস্যা সমাধান।", en: "Knowing the why keeps you solving drift, not only memorizing commands." },
  realWorldExample: { bn: "নতুন ডেভ এক কমান্ডে demo API চালু করে — ঘণ্টার ম্যানুয়াল সেটআপ বাদ।", en: "A new developer starts the demo API with one command instead of hours of setup." },
  codeExample: "# Without Docker (fragile)\n# install node@20, postgres@16, match OS packages...\n\n# With Docker (repeatable idea — Compose comes later)\ndocker compose up",
  expectedOutput: "# Goal: one command brings up a known environment\n# Exact output depends on the project file",
  visualIdea: { bn: "তিন ল্যাপটপ ভিন্ন Node → এক image সবাই ঠিক করে।", en: "Three laptops, different Node → one image fixes all." },
  animationKey: "compare-cards",
  interactiveExercise: {
    prompt: { bn: "৩টা “মেশিন আলাদা” সমস্যা ও Docker কীভাবে সাহায্য করে লিখুন।", en: "List 3 “machines differ” problems and how Docker helps." },
    starterCode: "1) Problem: ...\n   Docker helps by: ...\n2) Problem: ...\n   Docker helps by: ...\n3) Problem: ...\n   Docker helps by: ...\n",
    solution: "1) Problem: Node version differs\n   Docker helps by: pinning Node inside the image\n2) Problem: Postgres missing locally\n   Docker helps by: running Postgres as a container\n3) Problem: CI uses different libraries\n   Docker helps by: building/testing inside the same image\n",
    hints: [
      { bn: "ভার্সন, ডাটাবেস, OS প্যাকেজ ভাবুন।", en: "Think versions, databases, and OS packages." }
    ],
  },
  commonMistake: { bn: "মনে করা Docker সব বাগ সরায় — অ্যাপ লজিক বাগ থেকে যায়।", en: "Believing Docker removes all bugs — application logic bugs remain." },
  debuggingChallenge: {
    brokenCode: "# Claim\n# \"If we use Docker, we never need tests or code review.\"",
    prompt: { bn: "দাবিটি ভুল কেন?", en: "Why is this claim wrong?" },
    fix: "# Corrected\n# \"Docker stabilizes the environment; tests and review still catch app bugs.\"",
  },
  quiz: [
    {
    question: { bn: "Docker কোন সমস্যায় সবচেয়ে সাহায্য করে?", en: "Which problem does Docker help most with?" },
    options: [
      { bn: "পরিবেশের অমিল", en: "Environment mismatch" },
      { bn: "খারাপ ভেরিয়েবল নাম", en: "Poor variable names only" },
      { bn: "স্পেলিং মিসটেক", en: "Spelling mistakes only" },
      { bn: "কীবোর্ড রং", en: "Keyboard color" }
    ],
    correctIndex: 0,
    explanation: { bn: "পরিবেশ ফ্রিজ করাই বড় উপকার।", en: "Freezing the environment is the big win." },
  },
    {
    question: { bn: "Docker কি অ্যাপ লজিক বাগ মুছে দেয়?", en: "Does Docker erase application logic bugs?" },
    options: [
      { bn: "হ্যাঁ, সবসময়", en: "Yes, always" },
      { bn: "না", en: "No" },
      { bn: "শুধু Python-এ", en: "Only for Python" },
      { bn: "শুধু মোবাইলে", en: "Only on mobile" }
    ],
    correctIndex: 1,
    explanation: { bn: "পরিবেশ স্থিতিশীল ≠ সঠিক বিজনেস লজিক।", en: "Environment stability is not correct business logic." },
  },
    {
    question: { bn: "অনবোর্ডিং কেন দ্রুত হতে পারে?", en: "Why can onboarding get faster?" },
    options: [
      { bn: "ডকুমেন্টেশন মুছে ফেলা হয়", en: "Docs are deleted" },
      { bn: "একই রান রেসিপি শেয়ার হয়", en: "The same run recipe is shared" },
      { bn: "ইন্টারনেট লাগে না", en: "Internet is never needed" },
      { bn: "কোড অটো লেখা হয়", en: "Code writes itself" }
    ],
    correctIndex: 1,
    explanation: { bn: "শেয়ার্ড image/compose রেসিপি সেটআপ ছোট করে।", en: "Shared image/compose recipes shrink setup." },
  }
  ],
  securityConsiderations: { bn: "সেটআপ ব্যথায় অজানা থার্ড-পার্টি image টেনে আনবেন না।", en: "Do not solve setup pain by pulling untrusted third-party images." },
  practiceContext: "both",

};
