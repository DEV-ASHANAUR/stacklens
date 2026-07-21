import type { Topic } from "../../types";

export const variables: Topic = {
  id: "variables",
  moduleId: "foundations",
  order: 3,
  difficulty: "beginner",
  estimatedMinutes: 18,
  prerequisites: ["introduction"],
  title: {
    bn: "var, let, const",
    en: "Variables: var, let, and const",
  },
  explanation: {
    bn: "ভ্যারিয়েবল = নাম দিয়ে মান রাখা। let দিয়ে পরে বদলানো যায়। const দিয়ে নাম আটকে যায়। var পুরনো — নতুন কোডে এড়ান।",
    en: "`let` can be reassigned; `const` cannot be reassigned (object contents may still mutate). `var` is function-scoped and legacy — avoid it in modern code.",
  },
  easyExample: {
    bn: `let = লাঞ্চবক্স (বদলানো যায়)। const = লক লেবেল। var = ফুটো ব্যাগ।`,
    en: `Labeled boxes: \`let\` lets you swap what is inside, \`const\` locks the label — the bag inside can sometimes still change, but you cannot point the label elsewhere. \`var\` is the messy old box.`,
  },
  boardUnderstanding: {
    bn: `নিয়ম: আগে const। বদলাতে হলে let। var বাদ।

const মানে অবজেক্ট জমে যাওয়া নয় — শুধু নাম আটকা।

let/const ব্লকের ভিতর থাকে। var লিক করতে পারে।`,
    en: `A variable is a named place to remember a value. Prefer \`const\` by default, use \`let\` when reassignment is needed, and avoid \`var\`.

\`const\` does not freeze an object — it only forbids rebinding the name. You can still push into an array.

Scope differs too: \`let\`/\`const\` stay in their block, while \`var\` can leak across a function — a classic bug source. We will go deeper with TDZ and hoisting later.`,
  },
  whyImportant: {
    bn: "সঠিক ভ্যারিয়েবল বাগ কমায়।",
    en: "Choosing the right declaration reduces bugs, clarifies scope, and signals intent.",
  },
  realWorldExample: {
    bn: "ইউজার আইডি const। থিম টগল let।",
    en: "Keep a user id as `const` and theme toggle state as `let` so the id is not reassigned by mistake.",
  },
  codeExample: `const appName = "StackLens";
let lesson = 1;
lesson = 2; // ok

// appName = "Other"; // TypeError

var legacy = true; // avoid in new code`,
  visualIdea: {
    bn: "ফুটো ব্যাগ, লাঞ্চবক্স, লক বাক্স।",
    en: "Leaky bag (var), lunchbox (let), locked chest (const) — pick your fighter.",
  },
  animationKey: "compare-cards",
  interactiveExercise: {
    prompt: {
      bn: "PI কে const, count কে let দিয়ে লিখুন, count বাড়ান।",
      en: "Declare PI with const and a counter with let, then increment the counter.",
    },
    starterCode: `// TODO: const PI = 3.14; let count = 0; then count++
`,
    solution: `const PI = 3.14;
let count = 0;
count++;
console.log(PI, count);`,
    hints: [
      {
        bn: "const PI = 3.14; let count = 0;",
        en: "Use const for PI and let for count.",
      },
    ],
  },
  commonMistake: {
    bn: "const মানে অবজেক্ট বদলানো যাবে না — ভুল ধারণা।",
    en: "`const` does not make objects immutable — only the binding is fixed.",
  },
  debuggingChallenge: {
    brokenCode: `const total = 10;
total = total + 5;
console.log(total);`,
    prompt: {
      bn: "এরর ফিক্স করুন — মোট বাড়াতে দিন।",
      en: "Fix the error so the total can update.",
    },
    fix: `let total = 10;
total = total + 5;
console.log(total);`,
  },
  quiz: [
    {
      question: {
        bn: "নতুন কোডে কোনটা এড়াবেন?",
        en: "Which should you avoid in modern code?",
      },
      options: [
        { bn: "let", en: "let" },
        { bn: "const", en: "const" },
        { bn: "var", en: "var" },
        { bn: "template string", en: "template strings" },
      ],
      correctIndex: 2,
      explanation: {
        bn: "var বিভ্রান্তিকর হতে পারে।",
        en: "`var` scoping and hoisting are easy to misuse.",
      },
    },
    {
      question: {
        bn: "const দিয়ে কী যায় না?",
        en: "What can you not do with a const binding?",
      },
      options: [
        { bn: "মান পড়া", en: "Read object properties" },
        { bn: "আবার নতুন মান সেট", en: "Reassign the variable" },
        { bn: "ফাংশনে পাঠানো", en: "Pass it to a function" },
        { bn: "প্রিন্ট করা", en: "Print it to the console" },
      ],
      correctIndex: 1,
      explanation: {
        bn: "const নামে আবার অ্যাসাইন যায় না।",
        en: "A const binding cannot be reassigned.",
      },
    },
    {
      question: {
        bn: "ব্লক স্কোপ কোনগুলোর?",
        en: "Which are block-scoped?",
      },
      options: [
        { bn: "শুধু var", en: "Only var" },
        { bn: "let ও const", en: "let and const" },
        { bn: "শুধু function", en: "Only function" },
        { bn: "কোনোটাই না", en: "None" },
      ],
      correctIndex: 1,
      explanation: {
        bn: "let ও const ব্লকে আটকে থাকে।",
        en: "let and const are block-scoped.",
      },
    },
  ],
};
