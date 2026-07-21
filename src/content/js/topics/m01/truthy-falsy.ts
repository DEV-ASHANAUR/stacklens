import type { Topic } from "../../types";

export const truthyFalsy: Topic = {
  id: "truthy-falsy",
  moduleId: "foundations",
  order: 7,
  difficulty: "beginner",
  estimatedMinutes: 15,
  prerequisites: ["type-conversion"],
  title: {
    bn: "Truthy ও Falsy",
    en: "Truthy and falsy values",
  },
  explanation: {
    bn: "if-এ JS মানকে true/false-এর মতো দেখে। খালি ধরা হয়: false, 0, \"\", null, undefined, NaN। বাকি প্রায় সব truthy — খালি [] সহ।",
    en: "In conditions, values behave like booleans. Falsy: `false`, `0`, `-0`, `0n`, `\"\"`, `null`, `undefined`, `NaN`. Everything else is truthy — including `[]` and `{}`.",
  },
  easyExample: {
    bn: `ফ্রিজ খালি? 0 বা "" = খালি। কিন্তু খালি বক্স [] = ‘বক্স আছে’ বলে ধরে।`,
    en: `Fridge check: \`0\`, \`""\`, \`null\` mean ‘nothing there’ (falsy). An empty tiffin \`[]\` is oddly ‘something’ (truthy) — the box exists, even if empty.`,
  },
  boardUnderstanding: {
    bn: `Falsy কম কয়েকটা। বাকি truthy।

ফাঁদ: [] truthy। লিস্ট খালি কি না? length দেখুন।

|| দিয়ে ডিফল্ট দেওয়া যায়, কিন্তু 0 কেও খালি ভেবে ফেলতে পারে।`,
    en: `JavaScript treats values like booleans in conditions. The falsy list is small: false, 0, -0, 0n, "", null, undefined, NaN. Everything else is truthy.

Biggest trap: empty arrays/objects are truthy. Check \`length\` or Object.keys to know if a list is empty.

\`||\` is handy for defaults, but it also treats \`0\` as missing. When zero is valid, prefer \`??\` later.`,
  },
  whyImportant: {
    bn: "লগইন চেক ও খালি লিস্টে এখানেই বাগ হয়।",
    en: "Guard clauses, defaults, and bugs (treating empty arrays as falsy) all come from this.",
  },
  realWorldExample: {
    bn: "খালি নাম হলে if (userName) লগআউট দেখায়।",
    en: "`if (userName)` for login checks — an empty string is falsy so the UI shows logged out.",
  },
  codeExample: `if ("StackLens") console.log("truthy string");
if (0) console.log("never runs");
if ([]) console.log("empty array is truthy");

const name = "";
const label = name || "Guest";
console.log(label); // "Guest"`,
  visualIdea: {
    bn: "ফ্রিজ খালি? ০ = খালি, [] = বক্স আছে!",
    en: "Fridge empty? 0 means empty — but empty box [] oddly counts as “something”!",
  },
  animationKey: "compare-cards",
  interactiveExercise: {
    prompt: {
      bn: "username খালি হলে \"Guest\" দেখান।",
      en: "Show \"Guest\" when username is empty (`||` or ternary).",
    },
    starterCode: `const username = "";
// TODO: const displayName = ...
`,
    solution: `const username = "";
const displayName = username || "Guest";
console.log(displayName);`,
    hints: [
      {
        bn: "username || \"Guest\"",
        en: "Try `username || \"Guest\"`.",
      },
    ],
  },
  commonMistake: {
    bn: "[] কে falsy ভাবা — আসলে truthy।",
    en: "Treating `[]` as falsy — it is truthy.",
  },
  debuggingChallenge: {
    brokenCode: `const items = [];
if (!items) {
  console.log("No items");
} else {
  console.log("Has items"); // runs even when empty!
}`,
    prompt: {
      bn: "খালি অ্যারেতে \"No items\" দেখান।",
      en: "Log \"No items\" when the array is empty.",
    },
    fix: `const items = [];
if (items.length === 0) {
  console.log("No items");
} else {
  console.log("Has items");
}`,
  },
  quiz: [
    {
      question: {
        bn: "কোনটা falsy?",
        en: "Which is falsy?",
      },
      options: [
        { bn: '"0"', en: '"0"' },
        { bn: "[]", en: "[]" },
        { bn: "0", en: "0" },
        { bn: "{}", en: "{}" },
      ],
      correctIndex: 2,
      explanation: {
        bn: "সংখ্যা ০ falsy; স্ট্রিং \"0\" truthy।",
        en: "Number 0 is falsy; string \"0\" is truthy.",
      },
    },
    {
      question: {
        bn: "Boolean([]) কী?",
        en: "What is `Boolean([])`?",
      },
      options: [
        { bn: "false", en: "false" },
        { bn: "true", en: "true" },
        { bn: "null", en: "null" },
        { bn: "NaN", en: "NaN" },
      ],
      correctIndex: 1,
      explanation: {
        bn: "খালি অ্যারেও truthy।",
        en: "Even an empty array is truthy.",
      },
    },
    {
      question: {
        bn: "`null || \"default\"` কী দেয়?",
        en: "What does `null || \"default\"` return?",
      },
      options: [
        { bn: "null", en: "null" },
        { bn: '"default"', en: '"default"' },
        { bn: "false", en: "false" },
        { bn: "undefined", en: "undefined" },
      ],
      correctIndex: 1,
      explanation: {
        bn: "বাম falsy হলে ডান নেয়।",
        en: "|| takes the right side when the left is falsy.",
      },
    },
  ],
};
