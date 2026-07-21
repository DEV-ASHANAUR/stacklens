import fs from "node:fs";
import path from "node:path";

function setBn(src: string, field: string, bn: string, multiline = false): string {
  const re = new RegExp(
    `(${field}:\\s*\\{[\\s\\S]*?bn:\\s*)(\`[\\s\\S]*?\`|"(?:\\\\.|[^"\\\\])*")`,
    "m",
  );
  if (!re.test(src)) throw new Error(`missing ${field}`);
  const value = multiline
    ? `\`${bn.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${")}\``
    : JSON.stringify(bn);
  return src.replace(re, `$1${value}`);
}

function setNestedBn(
  src: string,
  parent: string,
  field: string,
  bn: string,
): string {
  const re = new RegExp(
    `(${parent}:\\s*\\{[\\s\\S]*?${field}:\\s*\\{[\\s\\S]*?bn:\\s*)(\`[\\s\\S]*?\`|"(?:\\\\.|[^"\\\\])*")`,
    "m",
  );
  if (!re.test(src)) throw new Error(`missing ${parent}.${field}`);
  return src.replace(re, `$1${JSON.stringify(bn)}`);
}

function setFirstHint(src: string, bn: string): string {
  const re =
    /(hints:\s*\[\s*\{\s*bn:\s*)(\`[\s\S]*?\`|"(?:\\.|[^"\\])*")/m;
  if (!re.test(src)) throw new Error("missing hint");
  return src.replace(re, `$1${JSON.stringify(bn)}`);
}

/** Replace bn strings inside quiz in order: for each of 3 questions → question, 4 options, explanation */
function setQuizBn(
  src: string,
  quiz: Array<{ q: string; opts: string[]; exp: string }>,
): string {
  const start = src.indexOf("quiz:");
  if (start < 0) throw new Error("no quiz");
  let head = src.slice(0, start);
  let tail = src.slice(start);
  const values: string[] = [];
  for (const item of quiz) {
    values.push(item.q, ...item.opts, item.exp);
  }
  let i = 0;
  tail = tail.replace(
    /bn:\s*(?:\`[\s\S]*?\`|"(?:\\.|[^"\\])*")/g,
    (match) => {
      if (i >= values.length) return match;
      const next = `bn: ${JSON.stringify(values[i])}`;
      i += 1;
      return next;
    },
  );
  if (i !== values.length) {
    throw new Error(`quiz bn count ${i} != ${values.length}`);
  }
  return head + tail;
}

type Easy = {
  file: string;
  title: string;
  explanation: string;
  easyExample: string;
  boardUnderstanding: string;
  whyImportant: string;
  realWorldExample: string;
  visualIdea: string;
  commonMistake: string;
  prompt: string;
  hint: string;
  debug: string;
  quiz: Array<{ q: string; opts: string[]; exp: string }>;
};

const all: Easy[] = [
  {
    file: "m01/introduction.ts",
    title: "JavaScript কী?",
    explanation:
      "JavaScript ওয়েবপেজকে জীবন্ত করে। ক্লিক, ফর্ম, অ্যানিমেশন, ডেটা আনা — এসব JS দিয়ে হয়। ব্রাউজারে চলে, Node.js দিয়ে সার্ভারেও চলে।",
    easyExample:
      "সহজ করে: HTML = কাপ, CSS = রং, JavaScript = হাত। হাত ছাড়া কাপ শুধু দাঁড়িয়ে থাকে।",
    boardUnderstanding:
      "শুধু HTML/CSS থাকলে পেজ সাড়া দেয় না। JS যোগ করলে বাটন কাজ করে।\n\nওয়েব ছাড়াও অনেক টুল JS দিয়ে হয়। তাই শিখলে অনেক কাজে লাগে।\n\nভুল হলে ভয় পাবেন না। Console দেখে শিখবেন — এটাই স্বাভাবিক।",
    whyImportant: "ওয়েব শিখতে চাইলে JS প্রায় লাগবেই।",
    realWorldExample:
      "YouTube-এ লাইক চাপলে পুরো পেজ রিফ্রেশ হয় না। এটা JavaScript।",
    visualIdea: "কাপ → রং → হাত। দেখে বুঝুন JS কী করে।",
    commonMistake: "JavaScript আর Java এক নয়। নাম কাছাকাছি, ভাষা আলাদা।",
    prompt: "নিজের নাম দিয়ে স্বাগতম মেসেজ লগ করুন।",
    hint: "console.log দিয়ে লিখুন।",
    debug: "এই লাইনে কেন এরর? ঠিক করুন।",
    quiz: [
      {
        q: "JavaScript মূলত কী করে?",
        opts: ["শুধু রং ঠিক করে", "পেজকে সাড়া দিতে সাহায্য করে", "শুধু ছবি ছোট করে", "হার্ডওয়্যার বানায়"],
        exp: "ক্লিক ও অ্যানিমেশনের মতো কাজ JS করে।",
      },
      {
        q: "JS কোথায় চলতে পারে?",
        opts: ["শুধু মোবাইলে", "শুধু প্রিন্টারে", "ব্রাউজার ও Node.js-এ", "শুধু ডাটাবেসে"],
        exp: "ব্রাউজার ও Node.js দুটোতেই চলে।",
      },
      {
        q: "কোনটা JavaScript?",
        opts: ["Java", "JavaScript", "শুধু HTML", "শুধু CSS"],
        exp: "ভাষার নাম JavaScript।",
      },
    ],
  },
  {
    file: "m01/how-js-works.ts",
    title: "ব্রাউজারে JS কীভাবে চলে",
    explanation:
      "ব্রাউজার আগে HTML পড়ে, তারপর CSS লাগায়, তারপর JavaScript চালায়। JS পেজ বদলাতে ও ক্লিকে সাড়া দিতে পারে।",
    easyExample:
      "রেস্টুরেন্ট: ওয়েটার = ব্রাউজার, রান্নাঘর = JS, টেবিল = স্ক্রিন।",
    boardUnderstanding:
      "HTML থেকে DOM নামের গাছ বানায়। JS সেই গাছ পড়ে বা বদলায়।\n\nস্ক্রিপ্ট তাড়াতাড়ি চললে element নাও পেতে পারেন — তখন null।\n\nবড় স্ক্রিপ্ট পেজ ধীর করতে পারে। পরে ভালো উপায় শিখব।",
    whyImportant: "বাগ ও ধীর লোডিং বুঝতে এই ধাপ জানা দরকার।",
    realWorldExample: "স্ক্রিপ্ট মাথায় ব্লক করলে পেজ দেরিতে আসে। অনেকে defer ব্যবহার করে।",
    visualIdea: "অর্ডার → মেনু পড়া → রান্না → টেবিল।",
    commonMistake: "পেজ তৈরির আগে element খুঁজে null পাওয়া।",
    prompt: "DOMContentLoaded এ একটা মেসেজ লগ করুন।",
    hint: "addEventListener ব্যবহার করুন।",
    debug: "কেন ক্র্যাশ হতে পারে? নিরাপদ করুন।",
    quiz: [
      {
        q: "DOM মানে কী?",
        opts: ["Document Object Model", "Data Object Memory", "Direct Output Mode", "Disk Operating Map"],
        exp: "DOM = পেজের HTML মডেল।",
      },
      {
        q: "Chrome কোন ইঞ্জিন ব্যবহার করে?",
        opts: ["SpiderMonkey", "V8", "Chakra", "Java VM"],
        exp: "Chrome ও Node.js এ V8।",
      },
      {
        q: "স্ক্রিপ্ট ব্লক কমাতে কী ব্যবহার হয়?",
        opts: ["defer", "bold", "float", "zoom"],
        exp: "defer পরে স্ক্রিপ্ট চালায়।",
      },
    ],
  },
  {
    file: "m01/variables.ts",
    title: "var, let, const",
    explanation:
      "ভ্যারিয়েবল = নাম দিয়ে মান রাখা। let দিয়ে পরে বদলানো যায়। const দিয়ে নাম আটকে যায়। var পুরনো — নতুন কোডে এড়ান।",
    easyExample:
      "let = লাঞ্চবক্স (বদলানো যায়)। const = লক লেবেল। var = ফুটো ব্যাগ।",
    boardUnderstanding:
      "নিয়ম: আগে const। বদলাতে হলে let। var বাদ।\n\nconst মানে অবজেক্ট জমে যাওয়া নয় — শুধু নাম আটকা।\n\nlet/const ব্লকের ভিতর থাকে। var লিক করতে পারে।",
    whyImportant: "সঠিক ভ্যারিয়েবল বাগ কমায়।",
    realWorldExample: "ইউজার আইডি const। থিম টগল let।",
    visualIdea: "ফুটো ব্যাগ, লাঞ্চবক্স, লক বাক্স।",
    commonMistake: "const মানে অবজেক্ট বদলানো যাবে না — ভুল ধারণা।",
    prompt: "PI কে const, count কে let দিয়ে লিখুন, count বাড়ান।",
    hint: "const PI = 3.14; let count = 0;",
    debug: "এরর ফিক্স করুন — মোট বাড়াতে দিন।",
    quiz: [
      {
        q: "নতুন কোডে কোনটা এড়াবেন?",
        opts: ["let", "const", "var", "template string"],
        exp: "var বিভ্রান্তিকর হতে পারে।",
      },
      {
        q: "const দিয়ে কী যায় না?",
        opts: ["মান পড়া", "আবার নতুন মান সেট", "ফাংশনে পাঠানো", "প্রিন্ট করা"],
        exp: "const নামে আবার অ্যাসাইন যায় না।",
      },
      {
        q: "ব্লক স্কোপ কোনগুলোর?",
        opts: ["শুধু var", "let ও const", "শুধু function", "কোনোটাই না"],
        exp: "let ও const ব্লকে আটকে থাকে।",
      },
    ],
  },
  {
    file: "m01/data-types.ts",
    title: "Primitive ও Reference",
    explanation:
      "নাম্বার/স্ট্রিং কপি হলে আলাদা কপি হয়। অবজেক্ট/অ্যারে কপি করলে প্রায়ই একই জিনিস শেয়ার হয়।",
    easyExample:
      "ফটোকপি vs Google Doc: নাম্বার = ফটোকপি। অবজেক্ট = একই ডক।",
    boardUnderstanding:
      "Primitive আলাদা কপি। Object একই জায়গা দেখাতে পারে।\n\nআলাদা করতে {...obj} লাগে।\n\ntypeof null === \"object\" — পুরনো অদ্ভুত জিনিস।",
    whyImportant: "অজান্তে ডেটা বদলে যাওয়া বাগ এড়াতে লাগে।",
    realWorldExample: "অবজেক্ট ফাংশনে দিয়ে নাম বদলালে বাইরেও বদলায়।",
    visualIdea: "ফটোকপি না শেয়ারড ডক?",
    commonMistake: "arr2 = arr1 কে কপি ভাবা — একই অ্যারে।",
    prompt: "অবজেক্ট কপি করে নাম বদলান, আসল যেন না বদলায়।",
    hint: "{ ...original } ব্যবহার করুন।",
    debug: "backup আলাদা অ্যারে হোক।",
    quiz: [
      {
        q: "কোনটা primitive?",
        opts: ["object", "array", "number", "function"],
        exp: "number primitive।",
      },
      {
        q: "অবজেক্ট অ্যাসাইন করলে কী শেয়ার হয়?",
        opts: ["রেফারেন্স", "ডিপ কপি", "শুধু স্ট্রিং", "কিছুই না"],
        exp: "একই অবজেক্ট শেয়ার হয়।",
      },
      {
        q: "typeof null কী দেয়?",
        opts: ['"null"', '"object"', '"undefined"', '"boolean"'],
        exp: "পুরনো quirk: \"object\"।",
      },
    ],
  },
  {
    file: "m01/operators.ts",
    title: "অপারেটর",
    explanation:
      "অপারেটর দিয়ে হিসাব, তুলনা ও শর্ত হয়। সম্ভব হলে == না, === ব্যবহার করুন।",
    easyExample: "+ যোগ করে। === জিজ্ঞেস করে ‘একদম একই তো?’",
    boardUnderstanding:
      "গণিত, তুলনা, && || — সব অপারেটর।\n\n== মাঝে টাইপ বদলায়। === নিরাপদ।\n\nছোট সিদ্ধান্তে ? : ভালো। বড় লজিক if/else।",
    whyImportant: "প্রতিদিনের হিসাব ও if অপারেটরে দাঁড়ায়।",
    realWorldExample: "টোটাল >= 1000 হলে ফ্রি ডেলিভারি।",
    visualIdea: "যোগ করো, তুলনা করো, সিদ্ধান্ত নাও।",
    commonMistake: "== দিয়ে তুলনা — লুকানো বাগ।",
    prompt: "age >= 18 হলে canVote true করুন।",
    hint: ">= ব্যবহার করুন।",
    debug: "কেন ম্যাচ হচ্ছে না? ঠিক করুন।",
    quiz: [
      {
        q: "কঠোর সমতা কোনটা?",
        opts: ["==", "===", "=", "!="],
        exp: "=== টাইপসহ তুলনা করে।",
      },
      {
        q: "5 % 2 কত?",
        opts: ["2.5", "1", "0", "7"],
        exp: "% ভাগশেষ দেয়।",
      },
      {
        q: "true && false কী?",
        opts: ["true", "false", "null", "undefined"],
        exp: "দুটোই true না হলে false।",
      },
    ],
  },
  {
    file: "m01/type-conversion.ts",
    title: "টাইপ বদলানো",
    explanation:
      "Number(\"5\") দিয়ে আপনি বদলান — এটা স্পষ্ট। ইঞ্জিন চুপিচুপি বদলালে বাগ হতে পারে।",
    easyExample:
      "স্লিপে ‘১০’ আর আসল ১০ টাকা আলাদা। জোড়ালে ‘১০৫’, নাম্বার করলে ১৫।",
    boardUnderstanding:
      "ফর্ম ইনপুট প্রায়ই স্ট্রিং। গণিতের আগে Number() করুন।\n\n\"5\" + 2 = \"52\"। \"5\" * 2 = 10।\n\nNumber(\"abc\") = NaN।",
    whyImportant: "স্ট্রিং যোগ হয়ে গেলে হিসাব ভুল হয়।",
    realWorldExample: "ইনপুট \"99\" Number না করলে টোটাল স্ট্রিং জোড়া হয়।",
    visualIdea: "স্লিপ → Number() → আসল টাকা।",
    commonMistake: "অজান্তে সবকিছু স্ট্রিং বানিয়ে ফেলা।",
    prompt: "দুই স্ট্রিং সংখ্যা যোগ করে আসল যোগফল দেখান।",
    hint: "Number(a) + Number(b)",
    debug: "মোট যেন ১১০ হয়।",
    quiz: [
      {
        q: '"2" + 2 কী দেয়?',
        opts: ["4", '"22"', "NaN", "true"],
        exp: "স্ট্রিং থাকলে জোড়া লাগে।",
      },
      {
        q: "সচেতন বদল কোনটা?",
        opts: ['"5" * 2', 'Number("5")', 'if ("") {}', "true + false"],
        exp: "Number() ইচ্ছা করে বদলায়।",
      },
      {
        q: 'Number("abc") কী?',
        opts: ["0", "NaN", "null", '"abc"'],
        exp: "বোঝা যায় না = NaN।",
      },
    ],
  },
  {
    file: "m01/truthy-falsy.ts",
    title: "Truthy ও Falsy",
    explanation:
      "if-এ JS মানকে true/false-এর মতো দেখে। খালি ধরা হয়: false, 0, \"\", null, undefined, NaN। বাকি প্রায় সব truthy — খালি [] সহ।",
    easyExample:
      "ফ্রিজ খালি? 0 বা \"\" = খালি। কিন্তু খালি বক্স [] = ‘বক্স আছে’ বলে ধরে।",
    boardUnderstanding:
      "Falsy কম কয়েকটা। বাকি truthy।\n\nফাঁদ: [] truthy। লিস্ট খালি কি না? length দেখুন।\n\n|| দিয়ে ডিফল্ট দেওয়া যায়, কিন্তু 0 কেও খালি ভেবে ফেলতে পারে।",
    whyImportant: "লগইন চেক ও খালি লিস্টে এখানেই বাগ হয়।",
    realWorldExample: "খালি নাম হলে if (userName) লগআউট দেখায়।",
    visualIdea: "ফ্রিজ খালি? ০ = খালি, [] = বক্স আছে!",
    commonMistake: "[] কে falsy ভাবা — আসলে truthy।",
    prompt: 'username খালি হলে "Guest" দেখান।',
    hint: 'username || "Guest"',
    debug: 'খালি অ্যারেতে "No items" দেখান।',
    quiz: [
      {
        q: "কোনটা falsy?",
        opts: ['"0"', "[]", "0", "{}"],
        exp: "০ falsy; \"0\" truthy।",
      },
      {
        q: "Boolean([]) কী?",
        opts: ["false", "true", "null", "NaN"],
        exp: "খালি অ্যারেও truthy।",
      },
      {
        q: 'null || "default" কী দেয়?',
        opts: ["null", '"default"', "false", "undefined"],
        exp: "বাম falsy হলে ডান নেয়।",
      },
    ],
  },
  {
    file: "m02/conditionals.ts",
    title: "if / else",
    explanation:
      "if দিয়ে শর্ত চেক। মিললে এক কাজ, নাহলে else। ছোট সিদ্ধান্তে ? : ব্যবহার করা যায়।",
    easyExample: "বৃষ্টি হলে ছাতা, নাহলে চশমা। এটাই if/else।",
    boardUnderstanding:
      "এক শর্তে if। কয়েক ধাপে else if। শেষে else।\n\nছোট লাইনে ternary। লম্বা কোড if/else।\n\nif (x = 1) মান সেট করে — তুলনা নয়।",
    whyImportant: "লগইন, ডিসকাউন্ট, এরর — সব if/else।",
    realWorldExample: "স্টক ০ হলে Out of stock দেখানো।",
    visualIdea: "বৃষ্টি → ছাতা, রোদ → চশমা।",
    commonMistake: "if (score = 50) — অ্যাসাইন, তুলনা নয়।",
    prompt: 'score >= 50 হলে "Pass", নাহলে "Fail"।',
    hint: "if / else লিখুন।",
    debug: "কেন সবসময় Adult? ঠিক করুন।",
    quiz: [
      {
        q: "else কখন চলে?",
        opts: ["সবসময়", "আগের if না মিললে", "শুধু লুপের শুরুতে", "কখনোই না"],
        exp: "else ব্যাকআপ পথ।",
      },
      {
        q: 'x ? "A" : "B" কী?',
        opts: ["লুপ", "ছোট if (ternary)", "ফাংশন", "অ্যারে"],
        exp: "ছোট কন্ডিশন।",
      },
      {
        q: 'if (0) console.log("hi") এ কী হবে?',
        opts: ["hi দেখাবে", "কিছুই না", "এরর", "অনন্ত লুপ"],
        exp: "০ falsy বলে চলে না।",
      },
    ],
  },
  {
    file: "m02/switch-statements.ts",
    title: "switch",
    explanation:
      "এক মানের সাথে অনেক অপশন মেলাতে switch সুবিধা। প্রতি case-এ সাধারণত break দিন।",
    easyExample: "মেনু: ১ = বিরিয়ানি, ২ = তেহারি, অন্য = নেই।",
    boardUnderstanding:
      "অনেক অপশন থাকলে switch পড়তে সহজ।\n\nbreak না দিলে নিচের caseও চলে।\n\ndefault রাখুন — অজানা মান হ্যান্ডল করতে।",
    whyImportant: "স্ট্যাটাস ও মেনু পরিষ্কার রাখে।",
    realWorldExample: "pending / shipped / delivered মেসেজ।",
    visualIdea: "মেনু বোর্ডে কোড মিলিয়ে খাবার।",
    commonMistake: "break ভুলে যাওয়া।",
    prompt: "দিন নাম্বার দিয়ে weekday নাম লগ করুন।",
    hint: "প্রতি case-এ break দিন।",
    debug: "কেন দুই মেসেজ আসছে? ঠিক করুন।",
    quiz: [
      {
        q: "default কখন চলে?",
        opts: ["প্রথম case-এ", "কোনো case না মিললে", "সবসময় শেষে", "শুধু এররে"],
        exp: "default ব্যাকআপ।",
      },
      {
        q: "Fall-through মানে কী?",
        opts: ["break ছাড়া পরের case চলা", "লুপ বন্ধ", "রিটার্ন", "স্ট্রিং জোড়া"],
        exp: "break না থাকলে নিচে পড়ে।",
      },
      {
        q: "switch কীভাবে ম্যাচ করে?",
        opts: ["শুধু রেঞ্জ", "=== দিয়ে", "শুধু regex", "টাইপ নাম"],
        exp: "কঠোর সমতা ব্যবহার হয়।",
      },
    ],
  },
  {
    file: "m02/loops.ts",
    title: "লুপ",
    explanation:
      "লুপ একই কাজ বারবার করে। for = কতবার জানা। while = শর্ত থাকলে। for...of = অ্যারের মান।",
    easyExample: "সিঙ্গাড়া: আছে? → খাও → আবার চেক। লুপ মানে এটাই।",
    boardUnderstanding:
      "কতবার জানা → for। শর্ত → while। অ্যারে → for...of।\n\ni <= length দিলে undefined আসতে পারে। সাধারণত i < length।\n\nwhile (true) আর বেরোনোর উপায় না থাকলে ট্যাব জমে।",
    whyImportant: "লিস্ট ও হিসাব প্রায় লুপে হয়।",
    realWorldExample: "কার্টের আইটেম ঘুরে টোটাল যোগ।",
    visualIdea: "সিঙ্গাড়া পার্টি: জাগাও → আছে? → খাও → আবার!",
    commonMistake: "i <= length দিয়ে বাইরে চলে যাওয়া।",
    prompt: "1 থেকে 5 লগ করুন।",
    hint: "for (let i = 1; i <= 5; i++)",
    debug: "কেন শেষে undefined? ঠিক করুন।",
    quiz: [
      {
        q: "for...of কী দেয়?",
        opts: ["অবজেক্ট কী", "অ্যারের মান", "শুধু ইনডেক্স", "শুধু DOM"],
        exp: "মানগুলো দেয়।",
      },
      {
        q: "break কী করে?",
        opts: ["লুপ থামে", "এক রাউন্ড স্কিপ", "ফাংশন মুছে", "সর্ট করে"],
        exp: "লুপ থেকে বেরোয়।",
      },
      {
        q: "while (true) {} এর ঝুঁকি?",
        opts: ["কিছুই না", "অনন্ত লুপ হতে পারে", "শুধু স্ট্রিং এরর", "শুধু নেট স্লো"],
        exp: "বেরোনোর উপায় না থাকলে জমে।",
      },
    ],
  },
];

for (const t of all) {
  const file = path.join("src/content/js/topics", t.file);
  let src = fs.readFileSync(file, "utf8");
  src = setBn(src, "title", t.title);
  src = setBn(src, "explanation", t.explanation);
  src = setBn(src, "easyExample", t.easyExample, true);
  src = setBn(src, "boardUnderstanding", t.boardUnderstanding, true);
  src = setBn(src, "whyImportant", t.whyImportant);
  src = setBn(src, "realWorldExample", t.realWorldExample);
  src = setBn(src, "visualIdea", t.visualIdea);
  src = setBn(src, "commonMistake", t.commonMistake);
  src = setNestedBn(src, "interactiveExercise", "prompt", t.prompt);
  src = setFirstHint(src, t.hint);
  src = setNestedBn(src, "debuggingChallenge", "prompt", t.debug);
  // Quiz updated in a second pass (nested quotes break simple regex)
  fs.writeFileSync(file, src);
  console.log("OK", t.file);
}

console.log("Done simplifying Bangla topics");
