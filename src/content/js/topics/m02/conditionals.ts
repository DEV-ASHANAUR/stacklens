import type { Topic } from "../../types";

export const conditionals: Topic = {
  id: "conditionals",
  moduleId: "control-flow",
  order: 1,
  difficulty: "beginner",
  estimatedMinutes: 20,
  prerequisites: ["truthy-falsy", "operators"],
  title: {
    bn: "if / else",
    en: "Conditional statements",
  },
  explanation: {
    bn: "if দিয়ে শর্ত চেক। মিললে এক কাজ, নাহলে else। ছোট সিদ্ধান্তে ? : ব্যবহার করা যায়।",
    en: "Use `if`, `else if`, and `else` to run code based on conditions. The ternary `? :` fits small expressions. Conditions are evaluated as truthy/falsy.",
  },
  easyExample: {
    bn: `বৃষ্টি হলে ছাতা, নাহলে চশমা। এটাই if/else।`,
    en: `Leaving home: rain → umbrella, else → sunglasses. \`if / else\` is that everyday fork in the road.`,
  },
  boardUnderstanding: {
    bn: `এক শর্তে if। কয়েক ধাপে else if। শেষে else।

ছোট লাইনে ternary। লম্বা কোড if/else।

if (x = 1) মান সেট করে — তুলনা নয়।`,
    en: `Conditionals give programs branches. One check uses if, several steps use else if, and else is the fallback.

Ternary (\`? :\`) fits small assignments; keep long blocks in if/else. Too much nesting? Split into functions or early returns.

Watch out: \`if (x = 1)\` assigns — it does not compare. Linters catch this; build the \`===\` habit yourself.`,
  },
  whyImportant: {
    bn: "লগইন, ডিসকাউন্ট, এরর — সব if/else।",
    en: "Every app decision — login, discounts, error messages — depends on conditions.",
  },
  realWorldExample: {
    bn: "স্টক ০ হলে Out of stock দেখানো।",
    en: "Show \"Out of stock\", \"Only few left\", or \"In stock\" based on inventory count.",
  },
  codeExample: `const stock = 3;

if (stock <= 0) {
  console.log("Out of stock");
} else if (stock < 5) {
  console.log("Only few left");
} else {
  console.log("In stock");
}

const label = stock > 0 ? "Buy now" : "Notify me";
console.log(label);`,
  visualIdea: {
    bn: "বৃষ্টি → ছাতা, রোদ → চশমা।",
    en: "Rain → umbrella, sun → sunglasses — the if/else weather drama.",
  },
  animationKey: "decision-flow",
  interactiveExercise: {
    prompt: {
      bn: "score >= 50 হলে \"Pass\", নাহলে \"Fail\"।",
      en: "Log \"Pass\" if score >= 50, otherwise \"Fail\".",
    },
    starterCode: `const score = 72;
// TODO: if / else
`,
    solution: `const score = 72;
if (score >= 50) {
  console.log("Pass");
} else {
  console.log("Fail");
}`,
    hints: [
      {
        bn: "if / else লিখুন।",
        en: "Use `if (score >= 50) { ... } else { ... }`.",
      },
    ],
  },
  commonMistake: {
    bn: "if (score = 50) — অ্যাসাইন, তুলনা নয়।",
    en: "Writing `if (score = 50)` assigns instead of comparing — use `===` or `>=`.",
  },
  debuggingChallenge: {
    brokenCode: `const age = 16;
if (age = 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}`,
    prompt: {
      bn: "কেন সবসময় Adult? ঠিক করুন।",
      en: "Why does it always print Adult? Fix it.",
    },
    fix: `const age = 16;
if (age === 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}`,
  },
  quiz: [
    {
      question: {
        bn: "else কখন চলে?",
        en: "When does `else` run?",
      },
      options: [
        { bn: "সবসময়", en: "Always" },
        {
          bn: "আগের if না মিললে",
          en: "When no earlier if/else if matched",
        },
        { bn: "শুধু প্রথম লুপে", en: "Only on the first loop" },
        { bn: "কখনোই না", en: "Never" },
      ],
      correctIndex: 1,
      explanation: {
        bn: "else ব্যাকআপ পথ।",
        en: "`else` is the fallback branch.",
      },
    },
    {
      question: {
        bn: "`x ? \"A\" : \"B\"` কী?",
        en: "What is `x ? \"A\" : \"B\"`?",
      },
      options: [
        { bn: "লুপ", en: "A loop" },
        { bn: "ছোট if (ternary)", en: "A ternary expression" },
        { bn: "ফাংশন", en: "A function" },
        { bn: "অ্যারে", en: "An array" },
      ],
      correctIndex: 1,
      explanation: {
        bn: "ছোট কন্ডিশন।",
        en: "Ternary is a compact conditional expression.",
      },
    },
    {
      question: {
        bn: "`if (0) console.log(\"hi\")` কী হবে?",
        en: "What happens with `if (0) console.log(\"hi\")`?",
      },
      options: [
        { bn: "hi প্রিন্ট হবে", en: "It prints hi" },
        { bn: "কিছুই না", en: "Nothing prints" },
        { bn: "এরর", en: "It throws" },
        { bn: "অনন্ত লুপ", en: "Infinite loop" },
      ],
      correctIndex: 1,
      explanation: {
        bn: "০ falsy বলে চলে না।",
        en: "0 is falsy, so the block is skipped.",
      },
    },
  ],
};
