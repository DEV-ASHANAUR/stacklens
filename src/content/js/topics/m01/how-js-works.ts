import type { Topic } from "../../types";

export const howJsWorks: Topic = {
  id: "how-js-works",
  moduleId: "foundations",
  order: 2,
  difficulty: "beginner",
  estimatedMinutes: 15,
  prerequisites: ["introduction"],
  title: {
    bn: "ব্রাউজারে JS কীভাবে চলে",
    en: "How JavaScript works in browsers",
  },
  explanation: {
    bn: "ব্রাউজার আগে HTML পড়ে, তারপর CSS লাগায়, তারপর JavaScript চালায়। JS পেজ বদলাতে ও ক্লিকে সাড়া দিতে পারে।",
    en: "The browser parses HTML into a DOM, builds a CSSOM, then a JS engine (like V8) runs scripts. JS can read/change the DOM and react to events.",
  },
  easyExample: {
    bn: `রেস্টুরেন্ট: ওয়েটার = ব্রাউজার, রান্নাঘর = JS, টেবিল = স্ক্রিন।`,
    en: `Like a restaurant: the waiter (browser) reads the order, the kitchen (JS engine) cooks, then food is served to the table (screen).`,
  },
  boardUnderstanding: {
    bn: `HTML থেকে DOM নামের গাছ বানায়। JS সেই গাছ পড়ে বা বদলায়।

স্ক্রিপ্ট তাড়াতাড়ি চললে element নাও পেতে পারেন — তখন null।

বড় স্ক্রিপ্ট পেজ ধীর করতে পারে। পরে ভালো উপায় শিখব।`,
    en: `The browser first builds a DOM tree from HTML, then style information from CSS. After that the JS engine runs scripts — storing variables, calling functions, and changing the DOM.

If a script runs too early and the DOM is not ready, queries return null. That is why DOMContentLoaded and defer matter.

From a performance view, big scripts can block parsing. Later we will cover async, modules, and code splitting — first keep this pipeline in mind.`,
  },
  whyImportant: {
    bn: "বাগ ও ধীর লোডিং বুঝতে এই ধাপ জানা দরকার।",
    en: "Understanding the browser pipeline is essential for loading, performance, and debugging.",
  },
  realWorldExample: {
    bn: "স্ক্রিপ্ট মাথায় ব্লক করলে পেজ দেরিতে আসে। অনেকে defer ব্যবহার করে।",
    en: "A blocking script in `<head>` can delay paint — that is why `defer` is often used.",
  },
  codeExample: `// script runs after HTML is parsed when using defer
document.addEventListener("DOMContentLoaded", () => {
  const title = document.querySelector("h1");
  if (title) title.textContent = "Ready!";
});`,
  visualIdea: {
    bn: "অর্ডার → মেনু পড়া → রান্না → টেবিল।",
    en: "Watch the order race to the kitchen — a browser cooking tour.",
  },
  animationKey: "flow-pipeline",
  interactiveExercise: {
    prompt: {
      bn: "DOMContentLoaded এ একটা মেসেজ লগ করুন।",
      en: "Log a message inside DOMContentLoaded.",
    },
    starterCode: `// TODO: listen for DOMContentLoaded and log "DOM ready"
`,
    solution: `document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM ready");
});`,
    hints: [
      {
        bn: "addEventListener ব্যবহার করুন।",
        en: "Use addEventListener.",
      },
    ],
  },
  commonMistake: {
    bn: "পেজ তৈরির আগে element খুঁজে null পাওয়া।",
    en: "Querying elements before the DOM is ready and getting null.",
  },
  debuggingChallenge: {
    brokenCode: `const el = document.querySelector("#app");
el.textContent = "Hi"; // sometimes crashes`,
    prompt: {
      bn: "কেন ক্র্যাশ হতে পারে? নিরাপদ করুন।",
      en: "Why might this crash? Make it safe.",
    },
    fix: `const el = document.querySelector("#app");
if (el) {
  el.textContent = "Hi";
}`,
  },
  quiz: [
    {
      question: {
        bn: "DOM মানে কী?",
        en: "What does DOM stand for?",
      },
      options: [
        {
          bn: "Document Object Model",
          en: "Document Object Model",
        },
        { bn: "Data Object Memory", en: "Data Object Memory" },
        { bn: "Direct Output Mode", en: "Direct Output Mode" },
        { bn: "Disk Operating Map", en: "Disk Operating Map" },
      ],
      correctIndex: 0,
      explanation: {
        bn: "DOM = পেজের HTML মডেল।",
        en: "DOM is the object model of the HTML document.",
      },
    },
    {
      question: {
        bn: "Chrome কোন ইঞ্জিন ব্যবহার করে?",
        en: "Which engine does Chrome use?",
      },
      options: [
        { bn: "SpiderMonkey", en: "SpiderMonkey" },
        { bn: "V8", en: "V8" },
        { bn: "Chakra", en: "Chakra" },
        { bn: "Java VM", en: "Java VM" },
      ],
      correctIndex: 1,
      explanation: {
        bn: "Chrome ও Node.js এ V8।",
        en: "Chrome and Node.js use V8.",
      },
    },
    {
      question: {
        bn: "স্ক্রিপ্ট ব্লক কমাতে কী ব্যবহার হয়?",
        en: "What is often used to reduce script blocking?",
      },
      options: [
        { bn: "defer", en: "defer" },
        { bn: "bold", en: "bold" },
        { bn: "float", en: "float" },
        { bn: "zoom", en: "zoom" },
      ],
      correctIndex: 0,
      explanation: {
        bn: "defer পরে স্ক্রিপ্ট চালায়।",
        en: "`defer` runs the script after parsing.",
      },
    },
  ],
};
