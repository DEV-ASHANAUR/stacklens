import type { Topic } from "../../types";

export const typeConversion: Topic = {
  id: "type-conversion",
  moduleId: "foundations",
  order: 6,
  difficulty: "beginner",
  estimatedMinutes: 18,
  prerequisites: ["operators"],
  title: {
    bn: "টাইপ বদলানো",
    en: "Type conversion and type coercion",
  },
  explanation: {
    bn: "Number(\"5\") দিয়ে আপনি বদলান — এটা স্পষ্ট। ইঞ্জিন চুপিচুপি বদলালে বাগ হতে পারে।",
    en: "Conversion is explicit (`Number(\"5\")`). Coercion is implicit (`\"5\" * 2`). Hidden coercion is a common bug source.",
  },
  easyExample: {
    bn: `দুটো স্লিপ: ‘১০’ আর ‘৫’। জোড়ালে হয় ‘১০৫’। নাম্বার করে যোগ করলে হয় ১৫।`,
    en: `Two slips: ‘10’ and ‘5’. Glue them → ‘105’. Convert to numbers and add → 15.`,
  },
  boardUnderstanding: {
    bn: `ফর্ম ইনপুট প্রায়ই স্ট্রিং। গণিতের আগে Number() করুন।

"5" + 2 = "52"। "5" * 2 = 10।

Number("abc") = NaN।`,
    en: `Explicit conversion (\`Number\`, \`String\`, \`Boolean\`) is under your control. Coercion happens quietly — especially \`+\` turning into concatenation.

Data from APIs and inputs is often a string. Skip conversion before math and bugs hide in plain sight.

\`NaN\` means ‘not a number’ — check with \`Number.isNaN\`. Later, nullish coalescing (\`??\`) helps treat empty strings and null differently.`,
  },
  whyImportant: {
    bn: "স্ট্রিং যোগ হয়ে গেলে হিসাব ভুল হয়।",
    en: "Form inputs are strings — math breaks unless you convert deliberately.",
  },
  realWorldExample: {
    bn: "ইনপুট \"99\" Number না করলে টোটাল স্ট্রিং জোড়া হয়।",
    en: "Without `Number`, an input value `\"99\"` can concatenate instead of adding.",
  },
  codeExample: `console.log("5" + 2); // "52" concatenation
console.log("5" * 2); // 10 coercion
console.log(Number("5") + 2); // 7 explicit
console.log(Boolean(0)); // false`,
  visualIdea: {
    bn: "স্লিপ → Number() → আসল টাকা।",
    en: "Shop slips enter the magic machine — real coins come out!",
  },
  animationKey: "transform-list",
  interactiveExercise: {
    prompt: {
      bn: "দুই স্ট্রিং সংখ্যা যোগ করে আসল যোগফল দেখান।",
      en: "Add two numeric strings and log the numeric sum.",
    },
    starterCode: `const a = "10";
const b = "5";
// TODO: numeric sum
`,
    solution: `const a = "10";
const b = "5";
const sum = Number(a) + Number(b);
console.log(sum); // 15`,
    hints: [
      {
        bn: "Number(a) + Number(b)",
        en: "Use Number() or unary +.",
      },
    ],
  },
  commonMistake: {
    bn: "অজান্তে সবকিছু স্ট্রিং বানিয়ে ফেলা।",
    en: "Accidentally stringifying everything with `\"\" + value`.",
  },
  debuggingChallenge: {
    brokenCode: `const price = "100";
const tax = "10";
const total = price + tax;
console.log(total); // "10010"`,
    prompt: {
      bn: "মোট যেন ১১০ হয়।",
      en: "Make total equal 110.",
    },
    fix: `const price = "100";
const tax = "10";
const total = Number(price) + Number(tax);
console.log(total); // 110`,
  },
  quiz: [
    {
      question: {
        bn: "`\"2\" + 2` কী দেয়?",
        en: "What is `\"2\" + 2`?",
      },
      options: [
        { bn: "4", en: "4" },
        { bn: '"22"', en: '"22"' },
        { bn: "NaN", en: "NaN" },
        { bn: "true", en: "true" },
      ],
      correctIndex: 1,
      explanation: {
        bn: "স্ট্রিং থাকলে জোড়া লাগে।",
        en: "+ concatenates when a string is involved.",
      },
    },
    {
      question: {
        bn: "সচেতন বদল কোনটা?",
        en: "Which is explicit conversion?",
      },
      options: [
        { bn: '"5" * 2', en: '"5" * 2' },
        { bn: "Number(\"5\")", en: "Number(\"5\")" },
        { bn: "if (\"\") {}", en: "if (\"\") {}" },
        { bn: "true + false", en: "true + false" },
      ],
      correctIndex: 1,
      explanation: {
        bn: "Number() ইচ্ছা করে বদলায়।",
        en: "Number() is explicit conversion.",
      },
    },
    {
      question: {
        bn: "`Number(\"abc\")` কী?",
        en: "What is `Number(\"abc\")`?",
      },
      options: [
        { bn: "0", en: "0" },
        { bn: "NaN", en: "NaN" },
        { bn: "null", en: "null" },
        { bn: '"abc"', en: '"abc"' },
      ],
      correctIndex: 1,
      explanation: {
        bn: "বোঝা যায় না = NaN।",
        en: "Invalid numbers become NaN.",
      },
    },
  ],
};
