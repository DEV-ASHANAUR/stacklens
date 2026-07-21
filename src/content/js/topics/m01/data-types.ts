import type { Topic } from "../../types";

export const dataTypes: Topic = {
  id: "data-types",
  moduleId: "foundations",
  order: 4,
  difficulty: "beginner",
  estimatedMinutes: 20,
  prerequisites: ["variables"],
  title: {
    bn: "Primitive ও Reference",
    en: "Primitive and reference data types",
  },
  explanation: {
    bn: "নাম্বার/স্ট্রিং কপি হলে আলাদা কপি হয়। অবজেক্ট/অ্যারে কপি করলে প্রায়ই একই জিনিস শেয়ার হয়।",
    en: "Primitives (string, number, boolean, null, undefined, symbol, bigint) are copied by value. Objects/arrays are references and can share the same memory.",
  },
  easyExample: {
    bn: `ফটোকপি vs Google Doc: নাম্বার = ফটোকপি। অবজেক্ট = একই ডক।`,
    en: `Photocopy vs shared Google Doc: numbers/strings copy into separate pages; objects mean everyone edits the same doc.`,
  },
  boardUnderstanding: {
    bn: `Primitive আলাদা কপি। Object একই জায়গা দেখাতে পারে।

আলাদা করতে {...obj} লাগে।

typeof null === "object" — পুরনো অদ্ভুত জিনিস।`,
    en: `Primitives (string, number, boolean, null, undefined, symbol, bigint) copy by value. Reference types (object, array, function) share a memory address.

So \`const a = b\` for objects is the same thing. Real separation needs spread or structuredClone.

\`typeof null === "object"\` is a historical quirk — remembering it saves debug time. Immutability and deep copy modules will make this clearer.`,
  },
  whyImportant: {
    bn: "অজান্তে ডেটা বদলে যাওয়া বাগ এড়াতে লাগে।",
    en: "Knowing value vs reference prevents surprising mutations and bugs.",
  },
  realWorldExample: {
    bn: "অবজেক্ট ফাংশনে দিয়ে নাম বদলালে বাইরেও বদলায়।",
    en: "Passing a user object into a function and changing a property also changes the original.",
  },
  codeExample: `let a = 10;
let b = a;
b = 20;
console.log(a); // 10 — copied value

const user = { name: "Maya" };
const ref = user;
ref.name = "Nila";
console.log(user.name); // "Nila" — same object`,
  visualIdea: {
    bn: "ফটোকপি না শেয়ারড ডক?",
    en: "Photocopy or Google Doc? Values copy, objects share the drama.",
  },
  animationKey: "compare-cards",
  interactiveExercise: {
    prompt: {
      bn: "অবজেক্ট কপি করে নাম বদলান, আসল যেন না বদলায়।",
      en: "Shallow-copy an object and change the name without mutating the original.",
    },
    starterCode: `const original = { name: "Maya" };
// TODO: copy, then change copy.name
`,
    solution: `const original = { name: "Maya" };
const copy = { ...original };
copy.name = "Nila";
console.log(original.name, copy.name);`,
    hints: [
      {
        bn: "{ ...original } ব্যবহার করুন।",
        en: "Use the spread `{ ...original }`.",
      },
    ],
  },
  commonMistake: {
    bn: "arr2 = arr1 কে কপি ভাবা — একই অ্যারে।",
    en: "Thinking `const arr2 = arr1` copies the array — it is the same array.",
  },
  debuggingChallenge: {
    brokenCode: `const scores = [10, 20];
const backup = scores;
backup.push(30);
console.log(scores); // unexpectedly [10,20,30]`,
    prompt: {
      bn: "backup আলাদা অ্যারে হোক।",
      en: "Make backup a separate array.",
    },
    fix: `const scores = [10, 20];
const backup = [...scores];
backup.push(30);
console.log(scores); // [10, 20]`,
  },
  quiz: [
    {
      question: {
        bn: "কোনটা primitive?",
        en: "Which is a primitive?",
      },
      options: [
        { bn: "object", en: "object" },
        { bn: "array", en: "array" },
        { bn: "number", en: "number" },
        { bn: "function", en: "function" },
      ],
      correctIndex: 2,
      explanation: {
        bn: "number primitive।",
        en: "number is a primitive type.",
      },
    },
    {
      question: {
        bn: "অবজেক্ট অ্যাসাইন করলে কী শেয়ার হয়?",
        en: "Assigning an object usually shares what?",
      },
      options: [
        { bn: "রেফারেন্স", en: "A reference" },
        { bn: "ডিপ কপি", en: "A deep copy" },
        { bn: "শুধু স্ট্রিং", en: "Only a string" },
        { bn: "কিছুই না", en: "Nothing" },
      ],
      correctIndex: 0,
      explanation: {
        bn: "একই অবজেক্ট শেয়ার হয়।",
        en: "Object assignment shares a reference.",
      },
    },
    {
      question: {
        bn: "typeof null কী দেয়?",
        en: "What does `typeof null` return?",
      },
      options: [
        { bn: '"null"', en: '"null"' },
        { bn: '"object"', en: '"object"' },
        { bn: '"undefined"', en: '"undefined"' },
        { bn: '"boolean"', en: '"boolean"' },
      ],
      correctIndex: 1,
      explanation: {
        bn: "ঐতিহাসিক quirk: typeof null === \"object\"।",
        en: "Historical quirk: typeof null === \"object\".",
      },
    },
  ],
};
