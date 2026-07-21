import type { Topic } from "../../types";

export const containerLifecycle: Topic = {
  id: "container-lifecycle",
  moduleId: "foundations",
  order: 10,
  difficulty: "beginner",
  estimatedMinutes: 14,
  prerequisites: ["images-vs-containers","client-and-daemon"],
  title: { bn: "Container lifecycle", en: "Container lifecycle" },
  explanation: { bn: "Container তৈরি হয়, চলে, থামে, আবার চালু হতে পারে, শেষে মুছে যায়। Stop মানে মুছা নয়।", en: "A container is created, runs, stops, can start again, and is finally removed. Stop is not delete." },
  easyExample: { bn: "গেম ক্যারেক্টার: স্পন → খেলা → পজ → আবার খেলা → ডিলিট।", en: "Game character: spawn → play → pause → play again → delete." },
  boardUnderstanding: { bn: "সাধারণ স্টেট: created → running → paused → exited → removed (সরলীকৃত)।\ndocker run প্রায়ই create+start একসাথে।\ndocker stop সিগন্যাল দিয়ে থামায়; docker rm মুছে।\n--rm রান শেষে অটো মুছে (পরে মডিউল)।", en: "Common states: created → running → paused → exited → removed (simplified).\ndocker run often create+start together.\ndocker stop signals a halt; docker rm deletes.\n--rm auto-removes on exit (later module)." },
  whyImportant: { bn: "ডিস্কে “অদৃশ্য” থামানো container জমে থাকা বোঝা যায়।", en: "Explains why stopped containers still consume disk until removed." },
  realWorldExample: { bn: "API ক্র্যাশ করে exited হয়; restart policy আবার চালু করে (পরে) অথবা আপনি লগ পড়ে ফিক্স করেন।", en: "An API crashes to exited; a restart policy may bring it back (later) or you fix via logs." },
  codeExample: "# Lifecycle commands you will practice in Module 2:\ndocker run --name life-demo -d nginx:alpine\ndocker ps\ndocker stop life-demo\ndocker ps -a\ndocker start life-demo\ndocker rm -f life-demo",
  expectedOutput: "# docker ps shows running containers\n# docker ps -a also shows exited ones\n# After rm, the container no longer appears in ps -a",
  visualIdea: { bn: "স্টেট মেশিন হাইলাইট: run → stop → start → rm।", en: "State machine highlight: run → stop → start → rm." },
  animationKey: "container-lifecycle",
  interactiveExercise: {
    prompt: { bn: "ক্রম সাজান: pull, run, stop, rm — এবং প্রতিটি কী করে এক লাইন।", en: "Order: pull, run, stop, rm — one line each on what it does." },
    starterCode: "1) ...\n2) ...\n3) ...\n4) ...\n",
    solution: "1) pull — download image layers to the host\n2) run — create and start a container from an image\n3) stop — signal the container processes to halt (still exists)\n4) rm — delete the container record/filesystem layer for that instance\n",
    hints: [
      { bn: "থামানো ≠ মুছা।", en: "Stopped ≠ deleted." }
    ],
  },
  commonMistake: { bn: "stop করেই জায়গা খালি হবে ভাবা — rm/image cleanup আলাদা।", en: "Thinking stop frees all disk — rm/image cleanup are separate." },
  debuggingChallenge: {
    brokenCode: "docker run --name life-demo nginx:alpine\n# Error: Conflict. The container name \"/life-demo\" is already in use",
    prompt: { bn: "নাম ধরে আছে — কী করবেন?", en: "Name is taken — what should you do?" },
    fix: "docker ps -a\n# If an old life-demo exists:\ndocker rm life-demo\n# Or choose a new name:\ndocker run --name life-demo-2 nginx:alpine",
  },
  quiz: [
    {
    question: { bn: "docker stop কী করে?", en: "What does docker stop do?" },
    options: [
      { bn: "প্রসেস থামায়; container থেকে যায়", en: "Stops processes; container still exists" },
      { bn: "Image মুছে দেয়", en: "Deletes the image" },
      { bn: "Registry মুছে দেয়", en: "Deletes the registry" },
      { bn: "Wi‑Fi বন্ধ করে", en: "Turns off Wi‑Fi" }
    ],
    correctIndex: 0,
    explanation: { bn: "stop ≠ rm।", en: "stop ≠ rm." },
  },
    {
    question: { bn: "exited container দেখতে কোন কমান্ড?", en: "Which command shows exited containers too?" },
    options: [
      { bn: "docker ps -a", en: "docker ps -a" },
      { bn: "docker paint", en: "docker paint" },
      { bn: "docker wifi", en: "docker wifi" },
      { bn: "docker moon", en: "docker moon" }
    ],
    correctIndex: 0,
    explanation: { bn: "ps -a সব স্টেট দেখায়।", en: "ps -a lists all states." },
  },
    {
    question: { bn: "আবার চালু করতে?", en: "To run a stopped container again?" },
    options: [
      { bn: "docker start NAME", en: "docker start NAME" },
      { bn: "docker delete-forever", en: "docker delete-forever" },
      { bn: "docker format-disk", en: "docker format-disk" },
      { bn: "docker ignore", en: "docker ignore" }
    ],
    correctIndex: 0,
    explanation: { bn: "start থামানো container আবার চালায়।", en: "start resumes a stopped container." },
  }
  ],
  securityConsiderations: { bn: "পুরনো exited container-এ সিক্রেট env থাকতে পারে — প্রোডে নিয়মিত পরিষ্কার ও secret ম্যানেজমেন্ট করুন।", en: "Stopped containers may still hold secret env values — clean up and manage secrets properly in production." },
  practiceContext: "both",
  commandLesson: {
    flags: [
      { flag: "docker stop NAME", meaning: { bn: "চলমান container থামায়", en: "Stops a running container" } },
      { flag: "docker start NAME", meaning: { bn: "থামানো container আবার চালায়", en: "Starts a stopped container" } },
      { flag: "docker rm NAME", meaning: { bn: "container মুছে ফেলে (ধ্বংসাত্মক)", en: "Removes a container (destructive)" } },
      { flag: "docker rm -f NAME", meaning: { bn: "জোর করে মুছে (চলমান থাকলেও)", en: "Force remove (even if running)" } }
    ],
    expectedOutput: "life-demo\n# Many commands print the container name/ID on success",
    internalChanges: { bn: "Daemon কন্টেইনার স্টেট আপডেট করে, সিগন্যাল পাঠায়, বা ফাইলসিস্টেম লেয়ার মুছে।", en: "Daemon updates container state, sends signals, or deletes the container filesystem layer." },
    cleanupCommand: "docker rm -f life-demo 2>/dev/null || true\n# Safe lab cleanup for the fictional demo name",
    destructiveWarning: { bn: "rm ডেটা মুছে যেতে পারে যদি শুধু কন্টেইনার লেয়ারে রাখা হয় — ভলিউম আলাদা।", en: "rm can destroy data kept only in the container layer — volumes are separate." },
  },
};
