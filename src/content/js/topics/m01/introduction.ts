import type { Topic } from "../../types";

export const introduction: Topic = {
  id: "introduction",
  moduleId: "foundations",
  order: 1,
  difficulty: "beginner",
  estimatedMinutes: 12,
  prerequisites: [],
  title: {
    bn: "JavaScript কী?",
    en: "JavaScript introduction",
  },
  explanation: {
    bn: "JavaScript ওয়েবপেজকে জীবন্ত করে। ক্লিক, ফর্ম, অ্যানিমেশন, ডেটা আনা — এসব JS দিয়ে হয়। ব্রাউজারে চলে, Node.js দিয়ে সার্ভারেও চলে।",
    en: "JavaScript is the language that makes web pages interactive — clicks, forms, animation, API calls. It runs in the browser and also on servers with Node.js.",
  },
  easyExample: {
    bn: `সহজ করে: HTML = কাপ, CSS = রং, JavaScript = হাত। হাত ছাড়া কাপ শুধু দাঁড়িয়ে থাকে।`,
    en: `Think of tea: HTML is the cup, CSS is the look, and JavaScript is the hand that pours, stirs sugar, and says if it is hot.`,
  },
  boardUnderstanding: {
    bn: `শুধু HTML/CSS থাকলে পেজ সাড়া দেয় না। JS যোগ করলে বাটন কাজ করে।

ওয়েব ছাড়াও অনেক টুল JS দিয়ে হয়। তাই শিখলে অনেক কাজে লাগে।

ভুল হলে ভয় পাবেন না। Console দেখে শিখবেন — এটাই স্বাভাবিক।`,
    en: `JavaScript makes the web feel alive. A static page only sits there; with JS you get clicks, typing, scroll effects, animation, and data from servers.

It is not only frontend — with Node.js the same language powers servers, tooling, and even many apps. Learning JS opens the full stack door.

Early on, remember: the browser reads your instructions, runs them step by step, and shows the result. Errors show in the console — treat that as a teacher, not a scare.`,
  },
  whyImportant: {
    bn: "ওয়েব শিখতে চাইলে JS প্রায় লাগবেই।",
    en: "It is the foundation of web frontends and modern full-stack work. One language covers UI through APIs.",
  },
  realWorldExample: {
    bn: "YouTube-এ লাইক চাপলে পুরো পেজ রিফ্রেশ হয় না। এটা JavaScript।",
    en: "Liking a YouTube video updates the UI without a full page reload — that is JavaScript.",
  },
  codeExample: `// JavaScript can react to user actions
console.log("Welcome to StackLens");

const language = "JavaScript";
console.log(\`I am learning \${language}\`);`,
  visualIdea: {
    bn: "কাপ → রং → হাত। দেখে বুঝুন JS কী করে।",
    en: "Restaurant show: waiter → menu → chef → table. Hover pauses the chaos!",
  },
  animationKey: "flow-pipeline",
  interactiveExercise: {
    prompt: {
      bn: "নিজের নাম দিয়ে স্বাগতম মেসেজ লগ করুন।",
      en: "Log a welcome message with your name using console.log.",
    },
    starterCode: `const name = "Asha";
// TODO: print "Welcome, Asha" to the console
`,
    solution: `const name = "Asha";
console.log(\`Welcome, \${name}\`);`,
    hints: [
      {
        bn: "console.log দিয়ে লিখুন।",
        en: "Use a template string or + to combine text.",
      },
    ],
  },
  commonMistake: {
    bn: "JavaScript আর Java এক নয়। নাম কাছাকাছি, ভাষা আলাদা।",
    en: "Thinking JavaScript is the same as Java — they are different languages.",
  },
  debuggingChallenge: {
    brokenCode: `consol.log("Hello StackLens");`,
    prompt: {
      bn: "এই লাইনে কেন এরর? ঠিক করুন।",
      en: "Why does this line error? Fix it.",
    },
    fix: `console.log("Hello StackLens");`,
  },
  quiz: [
    {
      question: {
        bn: "JavaScript মূলত কী করে?",
        en: "What does JavaScript mainly do on the web?",
      },
      options: [
        { bn: "শুধু রং ঠিক করে", en: "Only sets page colors" },
        {
          bn: "পেজকে সাড়া দিতে সাহায্য করে",
          en: "Makes pages interactive",
        },
        { bn: "শুধু ছবি ছোট করে", en: "Only compresses images" },
        { bn: "হার্ডওয়্যার বানায়", en: "Only builds server hardware" },
      ],
      correctIndex: 1,
      explanation: {
        bn: "ক্লিক ও অ্যানিমেশনের মতো কাজ JS করে।",
        en: "JS controls user actions and dynamic behavior.",
      },
    },
    {
      question: {
        bn: "JS কোথায় চলতে পারে?",
        en: "Where can JavaScript run?",
      },
      options: [
        { bn: "শুধু মোবাইলে", en: "Only in mobile apps" },
        { bn: "শুধু প্রিন্টারে", en: "Only on printers" },
        {
          bn: "ব্রাউজার ও Node.js-এ",
          en: "In browsers and on Node.js servers",
        },
        { bn: "শুধু ডাটাবেসে", en: "Only inside database files" },
      ],
      correctIndex: 2,
      explanation: {
        bn: "ব্রাউজার ও Node.js দুটোতেই চলে।",
        en: "Both browsers and Node.js include JS engines.",
      },
    },
    {
      question: {
        bn: "কোনটা JavaScript?",
        en: "Which of these is JavaScript?",
      },
      options: [
        { bn: "Java", en: "Java" },
        { bn: "JavaScript", en: "JavaScript" },
        { bn: "শুধু HTML", en: "TypeScript Compiler" },
        { bn: "শুধু CSS", en: "HTML" },
      ],
      correctIndex: 1,
      explanation: {
        bn: "ভাষার নাম JavaScript।",
        en: "JavaScript is the language name; Java is different.",
      },
    },
  ],
};
