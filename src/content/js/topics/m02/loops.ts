import type { Topic } from "../../types";

export const loops: Topic = {
  id: "loops",
  moduleId: "control-flow",
  order: 3,
  difficulty: "beginner",
  estimatedMinutes: 25,
  prerequisites: ["conditionals"],
  title: {
    bn: "লুপ",
    en: "Loops",
  },
  explanation: {
    bn: "লুপ একই কাজ বারবার করে। for = কতবার জানা। while = শর্ত থাকলে। for...of = অ্যারের মান।",
    en: "`for`, `while`, and `do...while` repeat work. `for...of` walks array values; `for...in` walks object keys. `break` stops; `continue` skips to the next iteration.",
  },
  easyExample: {
    bn: `সিঙ্গাড়া: আছে? → খাও → আবার চেক। লুপ মানে এটাই।`,
    en: `Like counting prayer beads: the same small action repeats until done. A loop is the computer’s beads — without getting tired.`,
  },
  boardUnderstanding: {
    bn: `কতবার জানা → for। শর্ত → while। অ্যারে → for...of।

i <= length দিলে undefined আসতে পারে। সাধারণত i < length।

while (true) আর বেরোনোর উপায় না থাকলে ট্যাব জমে।`,
    en: `Use \`for\` when you know the count, \`while\` when it depends on a condition, and \`for...of\` for clean array values.

Off-by-one bugs are common: \`i <= length\` yields undefined. \`break\` stops the loop; \`continue\` skips only that round.

Infinite loops (\`while (true)\` with no exit) freeze the tab — double-check condition and update. Later, map/filter make many loops more declarative.`,
  },
  whyImportant: {
    bn: "লিস্ট ও হিসাব প্রায় লুপে হয়।",
    en: "Rendering lists, searching, aggregating — most data work rests on loops.",
  },
  realWorldExample: {
    bn: "কার্টের আইটেম ঘুরে টোটাল যোগ।",
    en: "Walk each cart item and sum the total price.",
  },
  codeExample: `const prices = [120, 80, 50];
let total = 0;

for (const price of prices) {
  total += price;
}
console.log(total); // 250

for (let i = 0; i < 3; i++) {
  console.log("tick", i);
}

let n = 3;
while (n > 0) {
  console.log(n);
  n--;
}`,
  visualIdea: {
    bn: "সিঙ্গাড়া পার্টি: জাগাও → আছে? → খাও → আবার!",
    en: "Singara party loop: wake i → any left? → eat one → go again!",
  },
  animationKey: "loop-counter",
  interactiveExercise: {
    prompt: {
      bn: "1 থেকে 5 লগ করুন।",
      en: "Log numbers 1 through 5 with a for loop.",
    },
    starterCode: `// TODO: for loop 1..5
`,
    solution: `for (let i = 1; i <= 5; i++) {
  console.log(i);
}`,
    hints: [
      {
        bn: "for (let i = 1; i <= 5; i++)",
        en: "Use `for (let i = 1; i <= 5; i++)`.",
      },
    ],
  },
  commonMistake: {
    bn: "i <= length দিয়ে বাইরে চলে যাওয়া।",
    en: "Off-by-one errors — using `i <= arr.length` and going out of bounds.",
  },
  debuggingChallenge: {
    brokenCode: `const nums = [10, 20, 30];
for (let i = 0; i <= nums.length; i++) {
  console.log(nums[i]);
}`,
    prompt: {
      bn: "কেন শেষে undefined? ঠিক করুন।",
      en: "Why is the last value undefined? Fix it.",
    },
    fix: `const nums = [10, 20, 30];
for (let i = 0; i < nums.length; i++) {
  console.log(nums[i]);
}`,
  },
  quiz: [
    {
      question: {
        bn: "for...of কী দেয়?",
        en: "What does `for...of` usually give you?",
      },
      options: [
        { bn: "অবজেক্টের কী", en: "Object keys" },
        { bn: "অ্যারের মান", en: "Values of an iterable" },
        { bn: "শুধু ইনডেক্স", en: "Only indexes" },
        { bn: "DOM নোড", en: "DOM nodes only" },
      ],
      correctIndex: 1,
      explanation: {
        bn: "মানগুলো দেয়।",
        en: "`for...of` yields values (e.g. array elements).",
      },
    },
    {
      question: {
        bn: "break কী করে?",
        en: "What does `break` do?",
      },
      options: [
        { bn: "লুপ থামে", en: "Stops the loop entirely" },
        { bn: "শুধু এক ইটারেশন স্কিপ", en: "Skips only one iteration" },
        { bn: "ফাংশন ডিলিট করে", en: "Deletes the function" },
        { bn: "অ্যারে সর্ট করে", en: "Sorts the array" },
      ],
      correctIndex: 0,
      explanation: {
        bn: "লুপ থেকে বেরোয়।",
        en: "`break` exits the loop.",
      },
    },
    {
      question: {
        bn: "while (true) {} এর ঝুঁকি?",
        en: "Risk of `while (true) {}`?",
      },
      options: [
        { bn: "কিছুই না", en: "None" },
        {
          bn: "অনন্ত লুপ হতে পারে",
          en: "Infinite loop without an exit condition",
        },
        { bn: "স্ট্রিং এরর", en: "String error" },
        { bn: "শুধু স্লো নেটওয়ার্ক", en: "Only slow network" },
      ],
      correctIndex: 1,
      explanation: {
        bn: "বেরোনোর উপায় না থাকলে জমে।",
        en: "Without an exit/break it loops forever.",
      },
    },
  ],
};
