import type { Topic } from "../../types";

export const switchStatements: Topic = {
  id: "switch-statements",
  moduleId: "control-flow",
  order: 2,
  difficulty: "beginner",
  estimatedMinutes: 18,
  prerequisites: ["conditionals"],
  title: {
    bn: "switch",
    en: "Switch statements",
  },
  explanation: {
    bn: "এক মানের সাথে অনেক অপশন মেলাতে switch সুবিধা। প্রতি case-এ সাধারণত break দিন।",
    en: "`switch` is handy for matching one value against many cases. Usually add `break` in each `case` or you get fall-through. `default` is the fallback.",
  },
  easyExample: {
    bn: `মেনু: ১ = বিরিয়ানি, ২ = তেহারি, অন্য = নেই।`,
    en: `Menu board: code ‘1’ → biryani, ‘2’ → tehari, anything else → ‘not on the menu’. Switch is that board.`,
  },
  boardUnderstanding: {
    bn: `অনেক অপশন থাকলে switch পড়তে সহজ।

break না দিলে নিচের caseও চলে।

default রাখুন — অজানা মান হ্যান্ডল করতে।`,
    en: `With many discrete values, switch reads cleaner than a long if/else. Usually break each case — otherwise fall-through runs the next one too.

Sometimes fall-through is intentional (several cases, one action). Leave a comment so future-you is not scared.

Do not skip default — unknown statuses become silent production bugs.`,
  },
  whyImportant: {
    bn: "স্ট্যাটাস ও মেনু পরিষ্কার রাখে।",
    en: "Menus, status codes, and roles — many discrete options stay readable.",
  },
  realWorldExample: {
    bn: "pending / shipped / delivered মেসেজ।",
    en: "Order status: show different messages for pending / shipped / delivered.",
  },
  codeExample: `const status = "shipped";

switch (status) {
  case "pending":
    console.log("We are preparing your order");
    break;
  case "shipped":
    console.log("On the way");
    break;
  case "delivered":
    console.log("Delivered");
    break;
  default:
    console.log("Unknown status");
}`,
  visualIdea: {
    bn: "মেনু বোর্ডে কোড মিলিয়ে খাবার।",
    en: "Match the menu code, get the dish — wrong code? “Not on the menu!”",
  },
  animationKey: "decision-flow",
  interactiveExercise: {
    prompt: {
      bn: "দিন নাম্বার দিয়ে weekday নাম লগ করুন।",
      en: "Log weekday name from day number (1=Mon ... 5=Fri), otherwise Weekend.",
    },
    starterCode: `const day = 3;
// TODO: switch
`,
    solution: `const day = 3;
switch (day) {
  case 1:
    console.log("Mon");
    break;
  case 2:
    console.log("Tue");
    break;
  case 3:
    console.log("Wed");
    break;
  case 4:
    console.log("Thu");
    break;
  case 5:
    console.log("Fri");
    break;
  default:
    console.log("Weekend");
}`,
    hints: [
      {
        bn: "প্রতি case-এ break দিন।",
        en: "Put break after each case.",
      },
    ],
  },
  commonMistake: {
    bn: "break ভুলে যাওয়া।",
    en: "Forgetting `break` — the next case also runs (fall-through).",
  },
  debuggingChallenge: {
    brokenCode: `const role = "admin";
switch (role) {
  case "admin":
    console.log("Full access");
  case "editor":
    console.log("Can edit");
    break;
  default:
    console.log("Read only");
}`,
    prompt: {
      bn: "কেন দুই মেসেজ আসছে? ঠিক করুন।",
      en: "Why do two messages print? Fix it.",
    },
    fix: `const role = "admin";
switch (role) {
  case "admin":
    console.log("Full access");
    break;
  case "editor":
    console.log("Can edit");
    break;
  default:
    console.log("Read only");
}`,
  },
  quiz: [
    {
      question: {
        bn: "default কখন চলে?",
        en: "When does `default` run?",
      },
      options: [
        { bn: "প্রথম case এ", en: "On the first case" },
        {
          bn: "কোনো case না মিললে",
          en: "When no case matches",
        },
        { bn: "সবসময় শেষে", en: "Always at the end" },
        { bn: "শুধু এররে", en: "Only on errors" },
      ],
      correctIndex: 1,
      explanation: {
        bn: "default ব্যাকআপ।",
        en: "`default` is the fallback case.",
      },
    },
    {
      question: {
        bn: "Fall-through মানে কী?",
        en: "What is fall-through?",
      },
      options: [
        {
          bn: "break ছাড়া পরের case চলা",
          en: "Next case runs without break",
        },
        { bn: "লুপ বন্ধ", en: "Stopping a loop" },
        { bn: "ফাংশন রিটার্ন", en: "Returning from a function" },
        { bn: "স্ট্রিং জোড়া", en: "String concatenation" },
      ],
      correctIndex: 0,
      explanation: {
        bn: "break না থাকলে নিচে পড়ে।",
        en: "Without break, execution continues into the next case.",
      },
    },
    {
      question: {
        bn: "switch কীভাবে ম্যাচ করে?",
        en: "What does switch usually match with?",
      },
      options: [
        { bn: "শুধু রেঞ্জ", en: "Only ranges" },
        { bn: "=== দিয়ে", en: "Strict equality (===)" },
        { bn: "রেজেক্স", en: "Regex only" },
        { bn: "টাইপ নাম", en: "Type names" },
      ],
      correctIndex: 1,
      explanation: {
        bn: "কঠোর সমতা ব্যবহার হয়।",
        en: "Case matching uses strict equality.",
      },
    },
  ],
};
