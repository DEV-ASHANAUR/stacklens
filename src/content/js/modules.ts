import type { LearningModule } from "./types";

export const jsModules: LearningModule[] = [
  {
    id: "foundations",
    order: 1,
    title: {
      bn: "মডিউল ১ — শুরুর কথা",
      en: "Module 1 — Foundations",
    },
    description: {
      bn: "JavaScript কী, ব্রাউজারে কীভাবে চলে, var/let/const, টাইপ আর অপারেটর।",
      en: "What JavaScript is, how it runs in the browser, variables, types, and operators.",
    },
    animationTheme: {
      bn: "ব্রাউজার → ইঞ্জিন → মেমোরি",
      en: "Browser → engine → memory boxes",
    },
    estimatedHours: 4,
    topicIds: [
      "introduction",
      "how-js-works",
      "variables",
      "data-types",
      "operators",
      "type-conversion",
      "truthy-falsy",
    ],
    project: {
      title: {
        bn: "টিপ ক্যালকুলেটর",
        en: "Tip calculator",
      },
      description: {
        bn: "বিল ও টিপ হিসাব করুন — টাইপ ও অপারেটর মাথায় রেখে।",
        en: "Split a bill with tip rate and people count — stay aware of types and operators.",
      },
      goals: [
        {
          bn: "ইনপুট থেকে সংখ্যা নিরাপদে নিন",
          en: "Parse number inputs safely",
        },
        {
          bn: "অজান্তে টাইপ বদল এড়ান",
          en: "Avoid accidental coercion",
        },
        {
          bn: "ফলাফল পরিষ্কার দেখান",
          en: "Display results clearly",
        },
      ],
    },
    assessment: {
      title: {
        bn: "মডিউল ১ টেস্ট",
        en: "Foundations assessment",
      },
      description: {
        bn: "১০টা প্রশ্ন + ১টা বাগ ফিক্স",
        en: "10 questions + 1 debug task",
      },
      questionCount: 10,
    },
    status: "available",
  },
  {
    id: "control-flow",
    order: 2,
    title: { bn: "মডিউল ২ — if, switch, লুপ", en: "Module 2 — Control flow" },
    description: {
      bn: "শর্ত, switch আর লুপ দিয়ে প্রোগ্রাম কোন পথে যাবে ঠিক করা।",
      en: "Steer programs with conditions, switch, and loops.",
    },
    animationTheme: {
      bn: "সিদ্ধান্তের দুই রাস্তা + লুপ কাউন্টার",
      en: "Decision diamonds + loop counters",
    },
    estimatedHours: 2,
    topicIds: ["conditionals", "switch-statements", "loops"],
    project: {
      title: { bn: "নাম্বার গেসিং গেম", en: "Number guessing game" },
      description: {
        bn: "লুপ ও if দিয়ে সংখ্যা অনুমান খেলা — বেশি/কম হিন্ট।",
        en: "Guessing game with loops and conditions — high/low hints, max attempts.",
      },
      goals: [
        {
          bn: "র‍্যান্ডম সংখ্যা নিন",
          en: "Pick a random target number",
        },
        {
          bn: "while/for দিয়ে অনুমান চালান",
          en: "Run a guess loop with while/for",
        },
        {
          bn: "বেশি / কম / জিতেছেন মেসেজ দেখান",
          en: "Show high / low / win messages",
        },
      ],
    },
    assessment: {
      title: { bn: "মডিউল ২ টেস্ট", en: "Control flow assessment" },
      description: { bn: "কোন পথে যাবে আর লুপ ট্রেস", en: "Branch and loop tracing" },
      questionCount: 8,
    },
    status: "available",
  },
  {
    id: "functions",
    order: 3,
    title: { bn: "মডিউল ৩ — ফাংশন", en: "Module 3 — Functions" },
    description: {
      bn: "ডিক্লারেশন থেকে কলব্যাক, HOF, পিওর ফাংশন ও রিকার্শন।",
      en: "From declarations to callbacks, HOFs, pure functions, and recursion.",
    },
    animationTheme: {
      bn: "কল স্ট্যাক + কলব্যাক হ্যান্ডঅফ",
      en: "Call stack + callback handoff",
    },
    estimatedHours: 5,
    topicIds: [],
    project: {
      title: { bn: "টুডু ফিল্টার", en: "Todo filter" },
      description: {
        bn: "HOF দিয়ে ফিল্টার/সর্ট এবং রিকার্সিভ কাউন্ট।",
        en: "Filter/sort with HOFs and a recursive count.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "ফাংশন অ্যাসেসমেন্ট", en: "Functions assessment" },
      description: { bn: "পিওর রিরাইট ও রিকার্শন", en: "Pure rewrites and recursion" },
      questionCount: 10,
    },
    status: "coming-soon",
  },
  {
    id: "scope-engine",
    order: 4,
    title: {
      bn: "মডিউল ৪ — স্কোপ ও ইঞ্জিন",
      en: "Module 4 — Scope & engine",
    },
    description: {
      bn: "স্কোপ, হোইস্টিং, TDZ, ক্লোজার, this, call/apply/bind।",
      en: "Scope, hoisting, TDZ, closures, this, call/apply/bind.",
    },
    animationTheme: {
      bn: "নেস্টেড স্কোপ + ক্লোজার ব্যাকপ্যাক",
      en: "Nested scopes + closure backpack",
    },
    estimatedHours: 5,
    topicIds: [],
    project: {
      title: { bn: "কাউন্টার ফ্যাক্টরি", en: "Counter factory" },
      description: {
        bn: "ক্লোজার ও bind দিয়ে ইভেন্ট হ্যান্ডলার।",
        en: "Closures and bind for event handlers.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "স্কোপ অ্যাসেসমেন্ট", en: "Scope assessment" },
      description: { bn: "আউটপুট প্রেডিকশন", en: "Predict the output" },
      questionCount: 12,
    },
    status: "coming-soon",
  },
  {
    id: "arrays",
    order: 5,
    title: { bn: "মডিউল ৫ — অ্যারে", en: "Module 5 — Arrays" },
    description: {
      bn: "অ্যারে, ডিস্ট্রাকচারিং, স্প্রেড/রেস্ট ও আধুনিক মেথড।",
      en: "Arrays, destructuring, spread/rest, and modern methods.",
    },
    animationTheme: {
      bn: "ম্যাপ → ফিল্টার → রিডিউস পাইপলাইন",
      en: "Map → filter → reduce pipeline",
    },
    estimatedHours: 3,
    topicIds: [],
    project: {
      title: { bn: "প্রোডাক্ট ক্যাটালগ", en: "Product catalog" },
      description: {
        bn: "ফিল্টার ও টোটাল ক্যালকুলেশন।",
        en: "Filters and totals.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "অ্যারে অ্যাসেসমেন্ট", en: "Arrays assessment" },
      description: { bn: "পাইপলাইন লিখুন", en: "Write a pipeline" },
      questionCount: 8,
    },
    status: "coming-soon",
  },
  {
    id: "objects",
    order: 6,
    title: { bn: "মডিউল ৬ — অবজেক্ট", en: "Module 6 — Objects" },
    description: {
      bn: "অবজেক্ট, অপশনাল চেইনিং, কপি ও ইমিউটেবিলিটি।",
      en: "Objects, optional chaining, copying, and immutability.",
    },
    animationTheme: {
      bn: "শেয়ারড vs কপিড মেমোরি গ্রাফ",
      en: "Shared vs copied memory graphs",
    },
    estimatedHours: 4,
    topicIds: [],
    project: {
      title: { bn: "ইমিউটেবল কার্ট", en: "Immutable cart" },
      description: {
        bn: "মিউটেশন ছাড়া কার্ট আপডেট।",
        en: "Update a cart without mutation.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "অবজেক্ট অ্যাসেসমেন্ট", en: "Objects assessment" },
      description: { bn: "মিউটেশন বাগ খুঁজুন", en: "Spot mutation bugs" },
      questionCount: 8,
    },
    status: "coming-soon",
  },
  {
    id: "builtins",
    order: 7,
    title: { bn: "মডিউল ৭ — বিল্ট-ইন", en: "Module 7 — Built-ins" },
    description: {
      bn: "স্ট্রিং, নাম্বার, ডেট, রেজেক্স ও ফ্লোটিং পয়েন্ট।",
      en: "Strings, numbers, dates, regex, and floating point.",
    },
    animationTheme: {
      bn: "স্ট্রিং স্ক্যানার / টাইমজোন স্ট্রিপ",
      en: "String scanner / timezone strip",
    },
    estimatedHours: 3,
    topicIds: [],
    project: {
      title: { bn: "ইনভয়েস ফরম্যাটার", en: "Invoice formatter" },
      description: {
        bn: "রেজেক্স ভ্যালিডেশনসহ ফরম্যাটিং।",
        en: "Formatting with regex validation.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "বিল্ট-ইন অ্যাসেসমেন্ট", en: "Built-ins assessment" },
      description: { bn: "মানি ও টাইমজোন কেস", en: "Money and timezone cases" },
      questionCount: 8,
    },
    status: "coming-soon",
  },
  {
    id: "dom-events",
    order: 8,
    title: { bn: "মডিউল ৮ — DOM ও ইভেন্ট", en: "Module 8 — DOM & events" },
    description: {
      bn: "DOM স্ট্রাকচার, ফর্ম, বাবলিং, ক্যাপচারিং, ডেলিগেশন।",
      en: "DOM structure, forms, bubbling, capturing, delegation.",
    },
    animationTheme: {
      bn: "DOM ট্রি + বাবল/ক্যাপচার পাথ",
      en: "DOM tree + bubble/capture path",
    },
    estimatedHours: 4,
    topicIds: [],
    project: {
      title: { bn: "ডায়নামিক ফর্ম বিল্ডার", en: "Dynamic form builder" },
      description: {
        bn: "ডেলিগেটেড ইভেন্টসহ ফর্ম।",
        en: "Forms with delegated events.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "DOM অ্যাসেসমেন্ট", en: "DOM assessment" },
      description: { bn: "ইভেন্ট পাথ ট্রেসিং", en: "Event path tracing" },
      questionCount: 10,
    },
    status: "coming-soon",
  },
  {
    id: "async",
    order: 9,
    title: { bn: "মডিউল ৯ — অ্যাসিঙ্ক JS", en: "Module 9 — Async JS" },
    description: {
      bn: "প্রমিস, async/await, ইভেন্ট লুপ ও কিউ।",
      en: "Promises, async/await, event loop, and queues.",
    },
    animationTheme: {
      bn: "ইভেন্ট লুপ থিয়েটার",
      en: "Event loop theater",
    },
    estimatedHours: 6,
    topicIds: [],
    project: {
      title: { bn: "মাল্টি-API ড্যাশবোর্ড", en: "Multi-API dashboard" },
      description: {
        bn: "all / race ও এরর UI।",
        en: "all / race and error UI.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "অ্যাসিঙ্ক অ্যাসেসমেন্ট", en: "Async assessment" },
      description: { bn: "লগ অর্ডার পাজল", en: "Log-order puzzles" },
      questionCount: 12,
    },
    status: "coming-soon",
  },
  {
    id: "errors-modules",
    order: 10,
    title: {
      bn: "মডিউল ১০ — এরর ও মডিউল",
      en: "Module 10 — Errors & modules",
    },
    description: {
      bn: "try/catch, কাস্টম এরর, ESM ও ডায়নামিক ইমপোর্ট।",
      en: "try/catch, custom errors, ESM, and dynamic imports.",
    },
    animationTheme: {
      bn: "মডিউল গ্রাফ লোডিং",
      en: "Module graph loading",
    },
    estimatedHours: 3,
    topicIds: [],
    project: {
      title: { bn: "ছোট লাইব্রেরি", en: "Small library" },
      description: {
        bn: "মাল্টি-ফাইল + AppError।",
        en: "Multi-file + AppError.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "মডিউল অ্যাসেসমেন্ট", en: "Modules assessment" },
      description: { bn: "ইমপোর্ট/এক্সপোর্ট ফিক্স", en: "Fix import/export" },
      questionCount: 8,
    },
    status: "coming-soon",
  },
  {
    id: "http-apis",
    order: 11,
    title: { bn: "মডিউল ১১ — HTTP ও API", en: "Module 11 — HTTP & APIs" },
    description: {
      bn: "HTTP, REST, Fetch, প্যাজিনেশন, CORS।",
      en: "HTTP, REST, Fetch, pagination, CORS.",
    },
    animationTheme: {
      bn: "রিকোয়েস্ট/রেসপন্স পাইপলাইন",
      en: "Request/response pipeline",
    },
    estimatedHours: 5,
    topicIds: [],
    project: {
      title: { bn: "API এক্সপ্লোরার", en: "API explorer" },
      description: {
        bn: "প্যাজিনেটেড পাবলিক API UI।",
        en: "Paginated public API UI.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "API অ্যাসেসমেন্ট", en: "API assessment" },
      description: { bn: "স্টেট ও CORS", en: "States and CORS" },
      questionCount: 10,
    },
    status: "coming-soon",
  },
  {
    id: "storage",
    order: 12,
    title: { bn: "মডিউল ১২ — স্টোরেজ", en: "Module 12 — Storage" },
    description: {
      bn: "কুকি, localStorage, sessionStorage, IndexedDB।",
      en: "Cookies, localStorage, sessionStorage, IndexedDB.",
    },
    animationTheme: {
      bn: "ডেটা কোথায় থাকে",
      en: "Where data lives",
    },
    estimatedHours: 2,
    topicIds: [],
    project: {
      title: { bn: "অফলাইন নোটস", en: "Offline notes" },
      description: {
        bn: "localStorage + IndexedDB ড্রাফট।",
        en: "localStorage + IndexedDB draft.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "স্টোরেজ অ্যাসেসমেন্ট", en: "Storage assessment" },
      description: { bn: "সঠিক স্টোরেজ বাছুন", en: "Pick the right storage" },
      questionCount: 6,
    },
    status: "coming-soon",
  },
  {
    id: "oop",
    order: 13,
    title: { bn: "মডিউল ১৩ — OOP", en: "Module 13 — OOP" },
    description: {
      bn: "প্রোটোটাইপ, ক্লাস, ইনহেরিটেন্স ও কম্পোজিশন।",
      en: "Prototypes, classes, inheritance, and composition.",
    },
    animationTheme: {
      bn: "প্রোটোটাইপ চেইন ওয়াক",
      en: "Prototype chain walk",
    },
    estimatedHours: 4,
    topicIds: [],
    project: {
      title: { bn: "UI কম্পোনেন্ট মডেল", en: "UI component model" },
      description: {
        bn: "কম্পোজিশন ফার্স্ট ডিজাইন।",
        en: "Composition-first design.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "OOP অ্যাসেসমেন্ট", en: "OOP assessment" },
      description: { bn: "ইনহেরিটেন্স → কম্পোজিশন", en: "Inheritance → composition" },
      questionCount: 8,
    },
    status: "coming-soon",
  },
  {
    id: "functional",
    order: 14,
    title: {
      bn: "মডিউল ১৪ — ফাংশনাল",
      en: "Module 14 — Functional",
    },
    description: {
      bn: "ইমিউটেবিলিটি, কম্পোজিশন, কারিং, মেমোইজেশন।",
      en: "Immutability, composition, currying, memoization.",
    },
    animationTheme: {
      bn: "ফাংশন পাইপ",
      en: "Function pipe",
    },
    estimatedHours: 3,
    topicIds: [],
    project: {
      title: { bn: "প্রাইস পাইপলাইন", en: "Price pipeline" },
      description: {
        bn: "ট্যাক্স → ডিসকাউন্ট → ফরম্যাট।",
        en: "Tax → discount → format.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "FP অ্যাসেসমেন্ট", en: "FP assessment" },
      description: { bn: "কম্পোজ vs নেস্ট", en: "Compose vs nest" },
      questionCount: 8,
    },
    status: "coming-soon",
  },
  {
    id: "patterns",
    order: 15,
    title: {
      bn: "মডিউল ১৫ — ডিজাইন প্যাটার্ন",
      en: "Module 15 — Design patterns",
    },
    description: {
      bn: "Module, Factory, Observer, Strategy, DI।",
      en: "Module, Factory, Observer, Strategy, DI.",
    },
    animationTheme: {
      bn: "রোল কার্ড কানেকশন",
      en: "Role-card connections",
    },
    estimatedHours: 4,
    topicIds: [],
    project: {
      title: { bn: "নোটিফিকেশন সিস্টেম", en: "Notification system" },
      description: {
        bn: "Observer + Strategy।",
        en: "Observer + Strategy.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "প্যাটার্ন অ্যাসেসমেন্ট", en: "Patterns assessment" },
      description: { bn: "সমস্যায় প্যাটার্ন মিলান", en: "Match pattern to problem" },
      questionCount: 8,
    },
    status: "coming-soon",
  },
  {
    id: "testing",
    order: 16,
    title: { bn: "মডিউল ১৬ — টেস্টিং", en: "Module 16 — Testing" },
    description: {
      bn: "ইউনিট, ইন্টিগ্রেশন, E2E, মক ও অ্যাসিঙ্ক টেস্ট।",
      en: "Unit, integration, E2E, mocks, and async tests.",
    },
    animationTheme: {
      bn: "টেস্ট পিরামিড",
      en: "Test pyramid",
    },
    estimatedHours: 4,
    topicIds: [],
    project: {
      title: { bn: "Fetch হেল্পার টেস্ট", en: "Fetch helper tests" },
      description: {
        bn: "মকড অ্যাসিঙ্ক সুইট।",
        en: "Mocked async suite.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "টেস্টিং অ্যাসেসমেন্ট", en: "Testing assessment" },
      description: { bn: "বাগি ফাংশনের টেস্ট", en: "Tests for a buggy function" },
      questionCount: 8,
    },
    status: "coming-soon",
  },
  {
    id: "perf-debug",
    order: 17,
    title: {
      bn: "মডিউল ১৭ — পারফ ও ডিবাগ",
      en: "Module 17 — Perf & debug",
    },
    description: {
      bn: "DevTools, debounce/throttle, lazy load, মেমোরি।",
      en: "DevTools, debounce/throttle, lazy load, memory.",
    },
    animationTheme: {
      bn: "ইনপুট টাইমলাইন",
      en: "Input timeline",
    },
    estimatedHours: 4,
    topicIds: [],
    project: {
      title: { bn: "সার্চ + ইনফিনিট লিস্ট", en: "Search + infinite list" },
      description: {
        bn: "Debounce ও lazy loading।",
        en: "Debounce and lazy loading.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "পারফ অ্যাসেসমেন্ট", en: "Perf assessment" },
      description: { bn: "লিক ও টাইমিং", en: "Leaks and timing" },
      questionCount: 8,
    },
    status: "coming-soon",
  },
  {
    id: "security",
    order: 18,
    title: { bn: "মডিউল ১৮ — সিকিউরিটি", en: "Module 18 — Security" },
    description: {
      bn: "XSS, CSRF, ভ্যালিডেশন, অথ ও টোকেন।",
      en: "XSS, CSRF, validation, auth, and tokens.",
    },
    animationTheme: {
      bn: "অ্যাটাক vs সেফ পাথ",
      en: "Attack vs safe path",
    },
    estimatedHours: 3,
    topicIds: [],
    project: {
      title: { bn: "সেফ কমেন্ট রেন্ডার", en: "Safe comment render" },
      description: {
        bn: "এস্কেপ ও টোকেন রুলস।",
        en: "Escape and token rules.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "সিকিউরিটি অ্যাসেসমেন্ট", en: "Security assessment" },
      description: { bn: "অসুরক্ষিত স্নিপেট", en: "Spot insecure snippets" },
      questionCount: 8,
    },
    status: "coming-soon",
  },
  {
    id: "nodejs",
    order: 19,
    title: { bn: "মডিউল ১৯ — Node.js", en: "Module 19 — Node.js" },
    description: {
      bn: "npm, env, FS, HTTP সার্ভার, মিডলওয়্যার, DB।",
      en: "npm, env, FS, HTTP servers, middleware, DB.",
    },
    animationTheme: {
      bn: "মিডলওয়্যার অনিয়ন",
      en: "Middleware onion",
    },
    estimatedHours: 5,
    topicIds: [],
    project: {
      title: { bn: "নোটস API", en: "Notes API" },
      description: {
        bn: "ছোট REST API নমুনা।",
        en: "Small REST API sample.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "Node অ্যাসেসমেন্ট", en: "Node assessment" },
      description: { bn: "মিডলওয়্যার অর্ডার", en: "Middleware order" },
      questionCount: 10,
    },
    status: "coming-soon",
  },
  {
    id: "advanced-apis",
    order: 20,
    title: {
      bn: "মডিউল ২০ — অ্যাডভান্সড API",
      en: "Module 20 — Advanced APIs",
    },
    description: {
      bn: "Iterator, Generator, Proxy, Workers, Streams, AbortController।",
      en: "Iterators, generators, Proxy, workers, streams, AbortController.",
    },
    animationTheme: {
      bn: "Worker অফ-থ্রেড + abort",
      en: "Worker off-thread + abort",
    },
    estimatedHours: 4,
    topicIds: [],
    project: {
      title: { bn: "ক্যান্সেলেবল সার্চ", en: "Cancellable search" },
      description: {
        bn: "AbortController + SW ক্যাশ ডায়াগ্রাম।",
        en: "AbortController + SW cache diagram.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "অ্যাডভান্সড অ্যাসেসমেন্ট", en: "Advanced assessment" },
      description: { bn: "কখন কোন API", en: "When to use which API" },
      questionCount: 10,
    },
    status: "coming-soon",
  },
];

export function getModule(moduleId: string) {
  return jsModules.find((m) => m.id === moduleId);
}
