import type { Topic } from "../../types";

export const dockerHubRegistries: Topic = {
  id: "docker-hub-registries",
  moduleId: "foundations",
  order: 9,
  difficulty: "beginner",
  estimatedMinutes: 12,
  prerequisites: ["docker-architecture"],
  title: { bn: "Docker Hub ও registries", en: "Docker Hub and registries" },
  explanation: { bn: "Registry হলো image রাখার ও শেয়ারের জায়গা। Docker Hub জনপ্রিয় পাবলিক registry। প্রাইভেট registryও থাকে।", en: "A registry stores and shares images. Docker Hub is a popular public registry. Private registries also exist." },
  easyExample: { bn: "অ্যাপ স্টোরের মতো — কিন্তু কন্টেইনার image-এর জন্য।", en: "Like an app store — but for container images." },
  boardUnderstanding: { bn: "docker pull nginx:alpine সাধারণত Hub (বা কনফিগার্ড registry) থেকে আনে।\nঅফিসিয়াল image খুঁজুন, ট্যাগ পিন করুন, latest এড়িয়ে চলুন যখন সম্ভব।\nপ্রাইভেট registry টিম ইমেজ রাখে (GHCR, ক্লাউড registries — পরে)।", en: "docker pull nginx:alpine usually fetches from Hub (or your configured registry).\nPrefer official images, pin tags, avoid latest when you can.\nPrivate registries hold team images (GHCR, cloud registries — later)." },
  whyImportant: { bn: "প্রতিটি pull/push-এর উৎস বোঝা সিকিউরিটির অংশ।", en: "Knowing where every pull/push comes from is part of security." },
  realWorldExample: { bn: "টিম ghcr.io/example-org/shop-api:1.4.2 থেকে প্রোডাকশন image টানে — কাল্পনিক অর্গ।", en: "A team pulls production images from ghcr.io/example-org/shop-api:1.4.2 — fictional org." },
  codeExample: "# Conceptual pull (requires install + network)\ndocker pull nginx:alpine\n\n# Always treat registry credentials as secrets — use fictional values in docs:\n# Username: demo-user\n# Password/token: demo-token-not-real",
  expectedOutput: "alpine: Pulling from library/nginx\n...\nStatus: Downloaded newer image for nginx:alpine\n# Or: Image is up to date for nginx:alpine",
  visualIdea: { bn: "ক্লাউড তাক থেকে image বক্স নামছে।", en: "Image boxes downloading from a cloud shelf." },
  animationKey: "flow-pipeline",
  interactiveExercise: {
    prompt: { bn: "পাবলিক Hub vs প্রাইভেট registry — কখন কোনটা লিখুন।", en: "When to use public Hub vs a private registry." },
    starterCode: "Public Hub good for: ...\nPrivate registry good for: ...\n",
    solution: "Public Hub good for: learning with official base images like nginx, redis\nPrivate registry good for: your company's app images and access control\n",
    hints: [
      { bn: "শেখা vs কোম্পানি কোড।", en: "Learning bases vs company app images." }
    ],
  },
  commonMistake: { bn: "অপরীক্ষিত র‍্যান্ডম ব্যবহারকারীর image প্রোডাকশনে চালানো।", en: "Running random unverified user images in production." },
  debuggingChallenge: {
    brokenCode: "docker pull some-random-user/totally-safe-app:latest\n# \"It has many stars so it must be safe\"",
    prompt: { bn: "কেন এই যুক্তি বিপজ্জনক?", en: "Why is this reasoning dangerous?" },
    fix: "# Stars ≠ security review\n# Prefer official/verified sources, pin versions, scan images, and avoid unknown publishers",
  },
  quiz: [
    {
    question: { bn: "Registry কী রাখে?", en: "What does a registry store?" },
    options: [
      { bn: "Container images", en: "Container images" },
      { bn: "শুধু চাবি", en: "Only physical keys" },
      { bn: "শুধু PDF ম্যানুয়াল", en: "Only PDF manuals" },
      { bn: "শুধু ওয়ালপেপার", en: "Only wallpapers" }
    ],
    correctIndex: 0,
    explanation: { bn: "Registry = image স্টোরেজ/শেয়ার।", en: "Registry = image storage/sharing." },
  },
    {
    question: { bn: "Docker Hub কী?", en: "What is Docker Hub?" },
    options: [
      { bn: "একটি জনপ্রিয় পাবলিক registry", en: "A popular public registry" },
      { bn: "একটি প্রোগ্রামিং ভাষা", en: "A programming language" },
      { bn: "একটি ডাটাবেস ইঞ্জিন", en: "A database engine" },
      { bn: "একটি ফায়ারওয়াল ব্র্যান্ড", en: "A firewall brand" }
    ],
    correctIndex: 0,
    explanation: { bn: "Hub পাবলিক image registry।", en: "Hub is a public image registry." },
  },
    {
    question: { bn: "শুরুতে কোন অভ্যাস ভালো?", en: "Which habit is better early on?" },
    options: [
      { bn: "অফিসিয়াল image + পিন করা ট্যাগ", en: "Official images + pinned tags" },
      { bn: "অজানা latest সবসময়", en: "Unknown latest always" },
      { bn: "পাসওয়ার্ড image-এ লেখা", en: "Passwords baked into images" },
      { bn: "স্ক্যান এড়ানো", en: "Avoid all scanning" }
    ],
    correctIndex: 0,
    explanation: { bn: "বিশ্বাসযোগ্য উৎস + পিন ট্যাগ।", en: "Trusted sources + pinned tags." },
  }
  ],
  securityConsiderations: { bn: "রেজিস্ট্রি লগইনে আসল টোকেন কমিট করবেন না। উদাহরণে demo-token ব্যবহার করুন।", en: "Never commit real registry tokens. Use fictional demo tokens in examples." },
  practiceContext: "both",
  commandLesson: {
    flags: [
      { flag: "IMAGE[:TAG]", meaning: { bn: "কোন image/ট্যাগ টানবে", en: "Which image/tag to download" } }
    ],
    expectedOutput: "Status: Downloaded newer image for nginx:alpine",
    internalChanges: { bn: "Client daemon-কে বলে; daemon registry থেকে লেয়ার ডাউনলোড করে লোকাল store-এ রাখে।", en: "Client asks daemon; daemon downloads layers from the registry into local storage." },
    cleanupCommand: "docker rmi nginx:alpine\n# Only if you no longer need the image. Destructive for that local image tag.",
    destructiveWarning: { bn: "rmi লোকাল image মুছে — চলমান container থাকলে ব্যর্থ হতে পারে।", en: "rmi deletes the local image — may fail if containers still use it." },
  },
};
