import type { Topic } from "../../types";

export const operators: Topic = {
  id: "operators",
  moduleId: "foundations",
  order: 5,
  difficulty: "beginner",
  estimatedMinutes: 18,
  prerequisites: ["data-types"],
  title: {
    bn: "অপারেটর",
    en: "Operators",
  },
  explanation: {
    bn: "অপারেটর দিয়ে হিসাব, তুলনা ও শর্ত হয়। সম্ভব হলে == না, === ব্যবহার করুন।",
    en: "Operators work with values: arithmetic (+ - * / %), comparison (=== !== > <), logical (&& || !), assignment (= +=). `===` compares value and type.",
  },
  easyExample: {
    bn: `+ যোগ করে। === জিজ্ঞেস করে ‘একদম একই তো?’`,
    en: `Calculator + judge: \`+\` adds, \`===\` asks like a judge ‘is this exactly the same?’ — including type.`,
  },
  boardUnderstanding: {
    bn: `গণিত, তুলনা, && || — সব অপারেটর।

== মাঝে টাইপ বদলায়। === নিরাপদ।

ছোট সিদ্ধান্তে ? : ভালো। বড় লজিক if/else।`,
    en: `Without operators a program only stores data — it cannot decide. Arithmetic, comparisons, and logical guards all live here.

\`==\` coerces and invites bugs; prefer \`===\`. \`&&\` / \`||\` can return values via short-circuit, not only true/false.

Ternaries are nice for small UI labels; keep complex logic in if/else so humans can read it.`,
  },
  whyImportant: {
    bn: "প্রতিদিনের হিসাব ও if অপারেটরে দাঁড়ায়।",
    en: "Everyday conditions, calculations, and guard clauses depend on operators.",
  },
  realWorldExample: {
    bn: "টোটাল >= 1000 হলে ফ্রি ডেলিভারি।",
    en: "Offer free shipping when cart total >= 1000.",
  },
  codeExample: `const price = 500;
const qty = 3;
const total = price * qty;
const freeShipping = total >= 1000;
const label = freeShipping ? "Free shipping" : "Paid shipping";
console.log(total, label);`,
  visualIdea: {
    bn: "যোগ করো, তুলনা করো, সিদ্ধান্ত নাও।",
    en: "Calculator + judge show — add, compare, decide.",
  },
  animationKey: "flow-pipeline",
  interactiveExercise: {
    prompt: {
      bn: "age >= 18 হলে canVote true করুন।",
      en: "Set canVote true when age >= 18.",
    },
    starterCode: `const age = 20;
// TODO: const canVote = ...
`,
    solution: `const age = 20;
const canVote = age >= 18;
console.log(canVote);`,
    hints: [
      {
        bn: ">= ব্যবহার করুন।",
        en: "Use `>=`.",
      },
    ],
  },
  commonMistake: {
    bn: "== দিয়ে তুলনা — লুকানো বাগ।",
    en: "Comparing with `==` invites coercion bugs. Prefer `===`.",
  },
  debuggingChallenge: {
    brokenCode: `const input = "10";
if (input === 10) {
  console.log("match");
}`,
    prompt: {
      bn: "কেন ম্যাচ হচ্ছে না? ঠিক করুন।",
      en: "Why is there no match? Fix it.",
    },
    fix: `const input = "10";
if (Number(input) === 10) {
  console.log("match");
}`,
  },
  quiz: [
    {
      question: {
        bn: "কঠোর সমতা কোনটা?",
        en: "Which is strict equality?",
      },
      options: [
        { bn: "==", en: "==" },
        { bn: "===", en: "===" },
        { bn: "=", en: "=" },
        { bn: "!=", en: "!=" },
      ],
      correctIndex: 1,
      explanation: {
        bn: "=== টাইপসহ তুলনা করে।",
        en: "`===` does not coerce types.",
      },
    },
    {
      question: {
        bn: "5 % 2 কত?",
        en: "What is `5 % 2`?",
      },
      options: [
        { bn: "2.5", en: "2.5" },
        { bn: "1", en: "1" },
        { bn: "0", en: "0" },
        { bn: "7", en: "7" },
      ],
      correctIndex: 1,
      explanation: {
        bn: "% ভাগশেষ দেয়।",
        en: "Modulo returns the remainder.",
      },
    },
    {
      question: {
        bn: "true && false কী?",
        en: "What is `true && false`?",
      },
      options: [
        { bn: "true", en: "true" },
        { bn: "false", en: "false" },
        { bn: "null", en: "null" },
        { bn: "undefined", en: "undefined" },
      ],
      correctIndex: 1,
      explanation: {
        bn: "দুটোই true না হলে false।",
        en: "&& is true only if both sides are true.",
      },
    },
  ],
};
