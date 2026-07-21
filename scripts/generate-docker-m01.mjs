import fs from "fs";
import path from "path";

const outDir = "src/content/docker/topics/m01";

function esc(s) {
  return JSON.stringify(s);
}

function locale(bn, en) {
  return `{ bn: ${esc(bn)}, en: ${esc(en)} }`;
}

function quiz(q) {
  return `{
    question: ${locale(q.q.bn, q.q.en)},
    options: [
      ${q.options.map((o) => locale(o.bn, o.en)).join(",\n      ")}
    ],
    correctIndex: ${q.correct},
    explanation: ${locale(q.exp.bn, q.exp.en)},
  }`;
}

function writeTopic(camel, data) {
  const commandBlock = data.commandLesson
    ? `  commandLesson: {
    flags: [
      ${data.commandLesson.flags
        .map(
          (f) =>
            `{ flag: ${esc(f.flag)}, meaning: ${locale(f.bn, f.en)} }`,
        )
        .join(",\n      ")}
    ],
    expectedOutput: ${esc(data.commandLesson.expectedOutput)},
    internalChanges: ${locale(
      data.commandLesson.internal.bn,
      data.commandLesson.internal.en,
    )},
    cleanupCommand: ${esc(data.commandLesson.cleanup)},
    ${
      data.commandLesson.destructive
        ? `destructiveWarning: ${locale(
            data.commandLesson.destructive.bn,
            data.commandLesson.destructive.en,
          )},`
        : ""
    }
  },`
    : "";

  const content = `import type { Topic } from "../../types";

export const ${camel}: Topic = {
  id: ${esc(data.id)},
  moduleId: "foundations",
  order: ${data.order},
  difficulty: ${esc(data.difficulty)},
  estimatedMinutes: ${data.minutes},
  prerequisites: ${JSON.stringify(data.prerequisites)},
  title: ${locale(data.title.bn, data.title.en)},
  explanation: ${locale(data.explanation.bn, data.explanation.en)},
  easyExample: ${locale(data.easyExample.bn, data.easyExample.en)},
  boardUnderstanding: ${locale(
    data.boardUnderstanding.bn,
    data.boardUnderstanding.en,
  )},
  whyImportant: ${locale(data.whyImportant.bn, data.whyImportant.en)},
  realWorldExample: ${locale(
    data.realWorldExample.bn,
    data.realWorldExample.en,
  )},
  codeExample: ${esc(data.codeExample)},
  expectedOutput: ${esc(data.expectedOutput)},
  visualIdea: ${locale(data.visualIdea.bn, data.visualIdea.en)},
  animationKey: ${esc(data.animationKey)},
  interactiveExercise: {
    prompt: ${locale(data.exercise.prompt.bn, data.exercise.prompt.en)},
    starterCode: ${esc(data.exercise.starter)},
    solution: ${esc(data.exercise.solution)},
    hints: [
      ${data.exercise.hints.map((h) => locale(h.bn, h.en)).join(",\n      ")}
    ],
  },
  commonMistake: ${locale(data.commonMistake.bn, data.commonMistake.en)},
  debuggingChallenge: {
    brokenCode: ${esc(data.debug.broken)},
    prompt: ${locale(data.debug.prompt.bn, data.debug.prompt.en)},
    fix: ${esc(data.debug.fix)},
  },
  quiz: [
    ${data.quiz.map(quiz).join(",\n    ")}
  ],
  securityConsiderations: ${locale(data.security.bn, data.security.en)},
  practiceContext: ${esc(data.practiceContext)},
${commandBlock}
};
`;
  fs.writeFileSync(path.join(outDir, `${data.id}.ts`), content);
  console.log("Wrote", data.id);
}

const topics = [
  {
    id: "what-is-docker",
    camel: "whatIsDocker",
    order: 1,
    difficulty: "beginner",
    minutes: 12,
    prerequisites: [],
    title: { bn: "Docker কী?", en: "What Docker is" },
    explanation: {
      bn: "Docker হলো টুল যা অ্যাপ ও তার ডিপেন্ডেন্সি একসাথে প্যাক করে কন্টেইনারে চালায়। এক মেশিনে যা চলে, অন্য মেশিনেও একইভাবে চলার কথা।",
      en: "Docker is a tool that packages an app with its dependencies into a container so it can run the same way on different machines.",
    },
    easyExample: {
      bn: "চা বিক্রির স্টল ভাবা: কাপ, চাপাতা, চিনি এক বক্সে। যেখানেই নিয়ে যান, একই চা বানাতে পারবেন।",
      en: "Think of a tea stall kit in one sealed box: cups, tea, sugar. Open it anywhere and make the same tea.",
    },
    boardUnderstanding: {
      bn: "Docker অ্যাপকে কন্টেইনারে চালায়। ভিতরে কোড, লাইব্রেরি, রানটাইম থাকে।\nহোস্টের Linux কার্নেল শেয়ার হয় — পুরো VM-এর মতো ভারী নয়।\n“আমার মেশিনে চলছিল” সমস্যা কমাতে টিম Docker ব্যবহার করে।",
      en: "Docker runs apps in containers with code, libraries, and runtime inside.\nContainers share the host Linux kernel, so they are lighter than full VMs.\nTeams use Docker to reduce “it worked on my machine” drift.",
    },
    whyImportant: {
      bn: "আধুনিক ডেভ ও ডিপ্লয়ের ভিত্তি — এক প্যাকেজ, অনেক জায়গা।",
      en: "Foundation of modern local development and many deploy pipelines — one package, many places.",
    },
    realWorldExample: {
      bn: "shop-demo ওয়েবসাইট ল্যাপটপ, CI, ও সার্ভারে একই nginx কন্টেইনারে চলে।",
      en: "The shop-demo website runs in the same nginx container on laptop, CI, and server.",
    },
    codeExample: `# After Docker is installed (later module)
docker --version

# Mental model:
# App + deps  -->  Image  -->  Container (running)`,
    expectedOutput: `Docker version 27.x.x, build ........
# Exact version varies. A version line means the CLI is available.`,
    visualIdea: {
      bn: "অ্যাপ জিনিসপত্র বক্সে ঢোকে → বক্স যেকোনো টেবিলে খোলে।",
      en: "App parts pack into a box → the box opens the same way on any table.",
    },
    animationKey: "flow-pipeline",
    exercise: {
      prompt: {
        bn: "২ লাইনে লিখুন: Docker কী প্যাক করে এবং কেন।",
        en: "In two lines: what Docker packages and why that helps.",
      },
      starter: `# Docker packages: ...
# This helps because: ...
`,
      solution: `# Docker packages: the app plus libraries and settings it needs
# This helps because: the same package can run on laptop, CI, and server
`,
      hints: [
        {
          bn: "শুধু কোড নয় — ডিপেন্ডেন্সিও ভাবুন।",
          en: "Think beyond source code — include dependencies.",
        },
      ],
    },
    commonMistake: {
      bn: "Docker শুধু প্রোডাকশন টুল ভাবা — লোকাল ডেভেও কাজে লাগে।",
      en: "Thinking Docker is only for production — it is also huge for local development.",
    },
    debug: {
      broken: `# Wrong
# "Docker is a programming language like JavaScript"`,
      prompt: {
        bn: "এই সংজ্ঞা ভুল কেন? ঠিক করুন।",
        en: "Why is this wrong? Fix it.",
      },
      fix: `# Correct
# "Docker is a platform for packaging and running apps in containers"`,
    },
    quiz: [
      {
        q: { bn: "Docker মূলত কী করে?", en: "What does Docker mainly do?" },
        options: [
          { bn: "শুধু ওয়েবসাইট ডিজাইন", en: "Only designs websites" },
          {
            bn: "অ্যাপ প্যাক ও কন্টেইনারে চালায়",
            en: "Packages and runs apps in containers",
          },
          { bn: "শুধু পাসওয়ার্ড রাখে", en: "Only stores passwords" },
          { bn: "শুধু ইমেইল পাঠায়", en: "Only sends email" },
        ],
        correct: 1,
        exp: {
          bn: "প্যাকেজিং ও কন্টেইনার রানই মূল কাজ।",
          en: "Packaging and running containers is the core job.",
        },
      },
      {
        q: {
          bn: "Container কেন সাধারণত VM থেকে হালকা?",
          en: "Why are containers usually lighter than VMs?",
        },
        options: [
          { bn: "Wi‑Fi ব্যবহার করে না", en: "They never use Wi‑Fi" },
          {
            bn: "হোস্ট কার্নেল শেয়ার করে",
            en: "They share the host kernel",
          },
          { bn: "কোড লেখা যায় না", en: "You cannot write code" },
          { bn: "শুধু ছবি দেখায়", en: "They only show pictures" },
        ],
        correct: 1,
        exp: {
          bn: "শেয়ার্ড কার্নেল মানে আলাদা পুরো OS লাগে না।",
          en: "A shared kernel avoids a full guest OS per app.",
        },
      },
      {
        q: {
          bn: "“আমার মেশিনে চলছিল” এ Docker কীভাবে সাহায্য করে?",
          en: "How does Docker help with “works on my machine”?",
        },
        options: [
          {
            bn: "একই প্যাকেজ পরিবেশ শেয়ার করে",
            en: "By sharing the same packaged environment",
          },
          { bn: "ইন্টারনেট বন্ধ করে", en: "By turning off the internet" },
          { bn: "কোড মুছে দেয়", en: "By deleting the code" },
          { bn: "শুধু ফন্ট বদলায়", en: "By changing fonts only" },
        ],
        correct: 0,
        exp: {
          bn: "একই image মানে কাছাকাছি একই পরিবেশ।",
          en: "The same image means a much closer environment everywhere.",
        },
      },
    ],
    security: {
      bn: "অজানা image চালাবেন না। অফিসিয়াল/বিশ্বাসযোগ্য image দিয়ে শুরু করুন।",
      en: "Do not run random images. Prefer official or trusted images.",
    },
    practiceContext: "both",
  },
  {
    id: "problems-docker-solves",
    camel: "problemsDockerSolves",
    order: 2,
    difficulty: "beginner",
    minutes: 10,
    prerequisites: ["what-is-docker"],
    title: {
      bn: "Docker কী সমস্যা সমাধান করে",
      en: "Problems Docker solves",
    },
    explanation: {
      bn: "ভিন্ন OS, ভিন্ন লাইব্রেরি ভার্সন, জটিল সেটআপ — Docker এগুলোকে image-এ বেঁধে পুনরাবৃত্তিযোগ্য করে।",
      en: "Different OS setups, library versions, and long install guides — Docker bundles them into a repeatable image.",
    },
    easyExample: {
      bn: "তিন ল্যাপটপে Node ১৮/২০/২২ — প্রজেক্ট ভাঙে। এক Docker image সবাইকে এক ভার্সনে আনে।",
      en: "Three laptops have Node 18/20/22 and the project breaks. One image pins the same version for everyone.",
    },
    boardUnderstanding: {
      bn: "সাধারণ সমস্যা: ডিপেন্ডেন্সি অমিল, ধীর অনবোর্ডিং, CI vs লোকাল আলাদা আচরণ, হাতে ইনস্টল করা সার্ভার।\nDocker রেসিপি ফ্রিজ করে। খারাপ Dockerfile খারাপ ফল দেয় — কিন্তু পরিবেশ ড্রিফট কমায়।",
      en: "Common problems: dependency mismatch, slow onboarding, CI vs laptop drift, hand-installed servers.\nDocker freezes the recipe. A bad Dockerfile still hurts — but environment drift shrinks.",
    },
    whyImportant: {
      bn: "কেন শিখছেন বোঝা — কমান্ড মুখস্থ নয়, সমস্যা সমাধান।",
      en: "Knowing the why keeps you solving drift, not only memorizing commands.",
    },
    realWorldExample: {
      bn: "নতুন ডেভ এক কমান্ডে demo API চালু করে — ঘণ্টার ম্যানুয়াল সেটআপ বাদ।",
      en: "A new developer starts the demo API with one command instead of hours of setup.",
    },
    codeExample: `# Without Docker (fragile)
# install node@20, postgres@16, match OS packages...

# With Docker (repeatable idea — Compose comes later)
docker compose up`,
    expectedOutput: `# Goal: one command brings up a known environment
# Exact output depends on the project file`,
    visualIdea: {
      bn: "এলোমেলো টুলবক্স vs এক সিল করা কিট।",
      en: "Messy toolbox vs one sealed kit.",
    },
    animationKey: "compare-cards",
    exercise: {
      prompt: {
        bn: "৩টা “মেশিন আলাদা” সমস্যা ও Docker কীভাবে সাহায্য করে লিখুন।",
        en: "List 3 “machines differ” problems and how Docker helps.",
      },
      starter: `1) Problem: ...
   Docker helps by: ...
2) Problem: ...
   Docker helps by: ...
3) Problem: ...
   Docker helps by: ...
`,
      solution: `1) Problem: Node version differs
   Docker helps by: pinning Node inside the image
2) Problem: Postgres missing locally
   Docker helps by: running Postgres as a container
3) Problem: CI uses different libraries
   Docker helps by: building/testing inside the same image
`,
      hints: [
        {
          bn: "ভার্সন, ডাটাবেস, OS প্যাকেজ ভাবুন।",
          en: "Think versions, databases, and OS packages.",
        },
      ],
    },
    commonMistake: {
      bn: "মনে করা Docker সব বাগ সরায় — অ্যাপ লজিক বাগ থেকে যায়।",
      en: "Believing Docker removes all bugs — application logic bugs remain.",
    },
    debug: {
      broken: `# Claim
# "If we use Docker, we never need tests or code review."`,
      prompt: { bn: "দাবিটি ভুল কেন?", en: "Why is this claim wrong?" },
      fix: `# Corrected
# "Docker stabilizes the environment; tests and review still catch app bugs."`,
    },
    quiz: [
      {
        q: {
          bn: "Docker কোন সমস্যায় সবচেয়ে সাহায্য করে?",
          en: "Which problem does Docker help most with?",
        },
        options: [
          { bn: "পরিবেশের অমিল", en: "Environment mismatch" },
          { bn: "খারাপ ভেরিয়েবল নাম", en: "Poor variable names only" },
          { bn: "স্পেলিং মিসটেক", en: "Spelling mistakes only" },
          { bn: "কীবোর্ড রং", en: "Keyboard color" },
        ],
        correct: 0,
        exp: {
          bn: "পরিবেশ ফ্রিজ করাই বড় উপকার।",
          en: "Freezing the environment is the big win.",
        },
      },
      {
        q: {
          bn: "Docker কি অ্যাপ লজিক বাগ মুছে দেয়?",
          en: "Does Docker erase application logic bugs?",
        },
        options: [
          { bn: "হ্যাঁ, সবসময়", en: "Yes, always" },
          { bn: "না", en: "No" },
          { bn: "শুধু Python-এ", en: "Only for Python" },
          { bn: "শুধু মোবাইলে", en: "Only on mobile" },
        ],
        correct: 1,
        exp: {
          bn: "পরিবেশ স্থিতিশীল ≠ সঠিক বিজনেস লজিক।",
          en: "Environment stability is not correct business logic.",
        },
      },
      {
        q: {
          bn: "অনবোর্ডিং কেন দ্রুত হতে পারে?",
          en: "Why can onboarding get faster?",
        },
        options: [
          { bn: "ডকুমেন্টেশন মুছে ফেলা হয়", en: "Docs are deleted" },
          {
            bn: "একই রান রেসিপি শেয়ার হয়",
            en: "The same run recipe is shared",
          },
          { bn: "ইন্টারনেট লাগে না", en: "Internet is never needed" },
          { bn: "কোড অটো লেখা হয়", en: "Code writes itself" },
        ],
        correct: 1,
        exp: {
          bn: "শেয়ার্ড image/compose রেসিপি সেটআপ ছোট করে।",
          en: "Shared image/compose recipes shrink setup.",
        },
      },
    ],
    security: {
      bn: "সেটআপ ব্যথায় অজানা থার্ড-পার্টি image টেনে আনবেন না।",
      en: "Do not solve setup pain by pulling untrusted third-party images.",
    },
    practiceContext: "both",
  },
  {
    id: "vms-vs-containers",
    camel: "vmsVsContainers",
    order: 3,
    difficulty: "beginner",
    minutes: 14,
    prerequisites: ["what-is-docker", "problems-docker-solves"],
    title: {
      bn: "Virtual machine vs container",
      en: "Virtual machines vs containers",
    },
    explanation: {
      bn: "VM আলাদা guest OS চালায়। Container হোস্ট কার্নেল শেয়ার করে এবং প্রসেস আইসোলেট করে — তাই সাধারণত দ্রুত ও হালকা।",
      en: "A VM runs a full guest OS. A container shares the host kernel and isolates processes — usually faster and lighter.",
    },
    easyExample: {
      bn: "VM = আলাদা বাড়ি প্রতি অ্যাপের জন্য। Container = একই ভবনে আলাদা ফ্ল্যাট।",
      en: "VM = a whole house per app. Container = separate apartments in one building.",
    },
    boardUnderstanding: {
      bn: "VM: হাইপারভাইজার + guest OS + অ্যাপ। বেশি RAM/CPU, বেশি আইসোলেশন।\nContainer: namespaces/cgroups দিয়ে আইসোলেশন, শেয়ার্ড কার্নেল।\nদুটোই দরকারি — কখনো VM-এর ভিতরে Docker চলে (Desktop)।",
      en: "VM: hypervisor + guest OS + app. More RAM/CPU, stronger isolation.\nContainer: namespaces/cgroups isolation, shared kernel.\nBoth matter — Docker Desktop often runs Linux containers inside a VM on Mac/Windows.",
    },
    whyImportant: {
      bn: "ভুল মডেল থাকলে সিকিউরিটি ও পারফরম্যান্স ভুল বুঝবেন।",
      en: "A wrong mental model leads to wrong security and performance expectations.",
    },
    realWorldExample: {
      bn: "পুরনো monolithic অ্যাপ পুরো VM-এ; নতুন মাইক্রোসার্ভিসগুলো কন্টেইনারে।",
      en: "A legacy monolith stays on a VM; new microservices run as containers.",
    },
    codeExample: `# Not runnable — comparison notes
# VM boot: often tens of seconds to minutes
# Container start: often about a second for a small app
#
# Isolation strength: VM generally stronger boundary
# Density: containers usually pack more apps per host`,
    expectedOutput: `# Conceptual topic — no required command output yet`,
    visualIdea: {
      bn: "বাড়ি vs ফ্ল্যাট পাশাপাশি তুলনা কার্ড।",
      en: "House vs apartment comparison cards side by side.",
    },
    animationKey: "compare-cards",
    exercise: {
      prompt: {
        bn: "টেবিল বানান: Startup speed, Isolation, Kernel — VM vs container।",
        en: "Make a table: Startup speed, Isolation, Kernel — VM vs container.",
      },
      starter: `| Topic | VM | Container |
|-------|----|-----------|
| Startup | | |
| Isolation | | |
| Kernel | | |
`,
      solution: `| Topic | VM | Container |
|-------|----|-----------|
| Startup | slower | faster |
| Isolation | stronger (guest OS) | process-level on shared kernel |
| Kernel | own guest kernel | shares host kernel |
`,
      hints: [
        {
          bn: "Kernel কলামটি সবচেয়ে গুরুত্বপূর্ণ।",
          en: "The kernel row is the key insight.",
        },
      ],
    },
    commonMistake: {
      bn: "Container = ছোট VM ভাবা। আসলে শেয়ার্ড কার্নেল মডেল আলাদা।",
      en: "Calling a container a tiny VM — the shared-kernel model is different.",
    },
    debug: {
      broken: `# Wrong architecture note
# "Each container includes a full Windows/Linux guest OS like a VM"`,
      prompt: {
        bn: "নোটটি ঠিক করুন।",
        en: "Correct the note.",
      },
      fix: `# Correct
# "Containers share the host kernel; they do not each ship a full guest OS like a VM"`,
    },
    quiz: [
      {
        q: {
          bn: "Container সাধারণত কী শেয়ার করে?",
          en: "What do containers usually share?",
        },
        options: [
          { bn: "হোস্ট কার্নেল", en: "The host kernel" },
          { bn: "আলাদা guest OS প্রতিটি", en: "A full guest OS each" },
          { bn: "শুধু প্রিন্টার", en: "Only the printer" },
          { bn: "শুধু মনিটর", en: "Only the monitor" },
        ],
        correct: 0,
        exp: {
          bn: "শেয়ার্ড কার্নেলই মূল পার্থক্য।",
          en: "Shared kernel is the core difference.",
        },
      },
      {
        q: {
          bn: "সাধারণত কোনটা বেশি আইসোলেটেড?",
          en: "Which is usually more strongly isolated?",
        },
        options: [
          { bn: "Container", en: "Container" },
          { bn: "VM", en: "VM" },
          { bn: "একটি টেক্সট ফাইল", en: "A text file" },
          { bn: "একটি PNG", en: "A PNG" },
        ],
        correct: 1,
        exp: {
          bn: "Guest OS বাউন্ডারি সাধারণত শক্তিশালী।",
          en: "A guest OS boundary is generally stronger.",
        },
      },
      {
        q: {
          bn: "Mac-এ Docker Desktop প্রায়ই কী করে?",
          en: "On Mac, Docker Desktop often does what?",
        },
        options: [
          {
            bn: "Linux কন্টেইনারের জন্য হালকা VM ব্যবহার করে",
            en: "Uses a lightweight VM for Linux containers",
          },
          { bn: "কোড মুছে দেয়", en: "Deletes your code" },
          { bn: "Wi‑Fi বন্ধ করে", en: "Disables Wi‑Fi" },
          { bn: "শুধু PDF খোলে", en: "Only opens PDFs" },
        ],
        correct: 0,
        exp: {
          bn: "Linux কন্টেইনারের জন্য VM লেয়ার থাকে।",
          en: "A VM layer supports Linux containers on Mac/Windows.",
        },
      },
    ],
    security: {
      bn: "Container আইসোলেশন যথেষ্ট মনে করে privileged মোড চালাবেন না।",
      en: "Do not assume container isolation is enough — avoid privileged mode casually.",
    },
    practiceContext: "both",
  },
  {
    id: "images-vs-containers",
    camel: "imagesVsContainers",
    order: 4,
    difficulty: "beginner",
    minutes: 12,
    prerequisites: ["vms-vs-containers"],
    title: {
      bn: "Image vs container",
      en: "Images vs containers",
    },
    explanation: {
      bn: "Image হলো শুধু-পড়ার টেমপ্লেট। Container হলো সেই টেমপ্লেট থেকে তৈরি চলমান (বা থামানো) ইনস্ট্যান্স।",
      en: "An image is a read-only template. A container is a runnable instance created from that image.",
    },
    easyExample: {
      bn: "Image = কুকির ছাঁচ। Container = বেক করা কুকি। এক ছাঁচ থেকে অনেক কুকি।",
      en: "Image = cookie cutter. Container = baked cookie. One cutter, many cookies.",
    },
    boardUnderstanding: {
      bn: "docker pull image আনে। docker run image থেকে container তৈরি করে চালায়।\nঅনেক container একই image ব্যবহার করতে পারে।\nContainer মুছলে image থেকে যায় (যদি আলাদা করে না মুছেন)।",
      en: "docker pull fetches an image. docker run creates and starts a container from it.\nMany containers can use one image.\nRemoving a container does not remove the image unless you also remove the image.",
    },
    whyImportant: {
      bn: "কমান্ড ও ডিবাগে গুলিয়ে ফেলা বন্ধ হয়।",
      en: "Stops confusion when reading commands and debugging.",
    },
    realWorldExample: {
      bn: "nginx:alpine image থেকে web-1 ও web-2 দুটি container আলাদা পোর্টে চলে।",
      en: "From nginx:alpine, containers web-1 and web-2 run on different ports.",
    },
    codeExample: `# Later you will run (fictional names):
docker pull nginx:alpine
docker run --name web-demo -d -p 8080:80 nginx:alpine

# Image list vs container list (next module):
# docker images
# docker ps -a`,
    expectedOutput: `# After pull/run (examples vary):
# REPOSITORY   TAG     IMAGE ID
# nginx        alpine  ...
# CONTAINER ID   IMAGE          STATUS
# abc123         nginx:alpine   Up ...`,
    visualIdea: {
      bn: "ছাঁচ → অনেক কুকি তৈরি হচ্ছে।",
      en: "One cutter stamping out many cookies.",
    },
    animationKey: "transform-list",
    exercise: {
      prompt: {
        bn: "বাক্য সম্পূর্ণ করুন: Image is ... / Container is ...",
        en: "Complete: Image is ... / Container is ...",
      },
      starter: `Image is: ...
Container is: ...
One image can create: ... containers
`,
      solution: `Image is: a read-only template (blueprint)
Container is: a running or stopped instance of that template
One image can create: many containers
`,
      hints: [
        {
          bn: "টেমপ্লেট vs ইনস্ট্যান্স।",
          en: "Template vs instance.",
        },
      ],
    },
    commonMistake: {
      bn: "docker rm দিয়ে image মুছে যাবে ভাবা — rm container মুছে; rmi image মুছে।",
      en: "Thinking docker rm deletes images — rm removes containers; rmi removes images.",
    },
    debug: {
      broken: `# Confused commands
docker rmi web-demo   # trying to remove a container named web-demo`,
      prompt: {
        bn: "কন্টেইনার সরাতে সঠিক কমান্ড কী?",
        en: "What is the correct command to remove a container?",
      },
      fix: `docker rm web-demo
# Use docker rmi only for images, e.g. docker rmi nginx:alpine`,
    },
    quiz: [
      {
        q: { bn: "Image কী?", en: "What is an image?" },
        options: [
          { bn: "শুধু-পড়ার টেমপ্লেট", en: "A read-only template" },
          { bn: "শুধু একটি লগ", en: "Only a log line" },
          { bn: "একটি কিবোর্ড", en: "A keyboard" },
          { bn: "একটি DNS সার্ভার", en: "A DNS server" },
        ],
        correct: 0,
        exp: {
          bn: "Image টেমপ্লেট; container ইনস্ট্যান্স।",
          en: "Image is the template; container is the instance.",
        },
      },
      {
        q: {
          bn: "এক image থেকে কয়টি container?",
          en: "How many containers from one image?",
        },
        options: [
          { bn: "ঠিক একটা", en: "Exactly one" },
          { bn: "অনেকগুলো সম্ভব", en: "Many are possible" },
          { bn: "শূন্যই সম্ভব নয়", en: "Zero is impossible forever" },
          { bn: "শুধু দুইটা", en: "Only two" },
        ],
        correct: 1,
        exp: {
          bn: "এক টেমপ্লেট থেকে অনেক ইনস্ট্যান্স।",
          en: "One template can create many instances.",
        },
      },
      {
        q: {
          bn: "container মুছলে image কি মুছে যায়?",
          en: "Does deleting a container delete its image?",
        },
        options: [
          { bn: "হ্যাঁ, সবসময়", en: "Yes, always" },
          { bn: "না, আলাদা করে image মুছতে হয়", en: "No, remove the image separately" },
          { bn: "শুধু Windows-এ", en: "Only on Windows" },
          { bn: "শুধু রাতে", en: "Only at night" },
        ],
        correct: 1,
        exp: {
          bn: "rm ও rmi আলাদা কাজ।",
          en: "rm and rmi are different operations.",
        },
      },
    ],
    security: {
      bn: "Image বিশ্বাসযোগ্য কিনা যাচাই করুন — container চালানো মানে সেই ফাইলসিস্টেম চালানো।",
      en: "Trust the image — running a container executes that filesystem contents.",
    },
    practiceContext: "both",
  },
  {
    id: "docker-architecture",
    camel: "dockerArchitecture",
    order: 5,
    difficulty: "beginner",
    minutes: 14,
    prerequisites: ["images-vs-containers"],
    title: {
      bn: "Docker architecture",
      en: "Docker architecture",
    },
    explanation: {
      bn: "আপনি Docker client ব্যবহার করেন। Client daemon-কে কমান্ড পাঠায়। Daemon image, container, network, volume ম্যানেজ করে। Registry থেকে image আনে।",
      en: "You use the Docker client. The client talks to the daemon. The daemon manages images, containers, networks, and volumes. Registries store images.",
    },
    easyExample: {
      bn: "রেস্টুরেন্ট: আপনি ওয়েটার (client), রান্নাঘর (daemon), গুদাম (registry)।",
      en: "Restaurant: you speak to the waiter (client), kitchen cooks (daemon), warehouse supplies (registry).",
    },
    boardUnderstanding: {
      bn: "Client: docker CLI বা Desktop UI।\nDaemon (dockerd): আসল কাজ।\nHost: যেখানে daemon চলে।\nRegistry: Docker Hub বা প্রাইভেট registry।\nএই ফ্লো না বুঝলে “কমান্ড চালালাম কিন্তু কিছু হয়নি” ডিবাগ কঠিন।",
      en: "Client: docker CLI or Desktop UI.\nDaemon (dockerd): does the real work.\nHost: where the daemon runs.\nRegistry: Docker Hub or a private registry.\nWithout this flow, “I ran a command and nothing happened” is hard to debug.",
    },
    whyImportant: {
      bn: "প্রতিটি কমান্ড কোথায় কাজ করে বোঝা যায়।",
      en: "You understand where each command actually takes effect.",
    },
    realWorldExample: {
      bn: "ল্যাপটপের CLI ক্লাউড VM-এর daemon-কে নির্দেশ দিতে পারে (DOOD/remote context) — সাবধানে।",
      en: "A laptop CLI can point at a remote daemon (advanced/remote context) — use carefully.",
    },
    codeExample: `# Local architecture check commands (next modules deepen these)
docker version   # shows client and server sections
docker info      # shows daemon/host details`,
    expectedOutput: `Client: Docker Engine - Community
 Version:           27.x.x
Server: Docker Engine - Community
 Engine:
  Version:          27.x.x
# If Server is missing, the daemon is not reachable`,
    visualIdea: {
      bn: "Client → Daemon → Registry তীরচিহ্ন অ্যানিমেশন।",
      en: "Animated arrows: Client → Daemon → Registry.",
    },
    animationKey: "client-daemon",
    exercise: {
      prompt: {
        bn: "তিন বাক্স লেবেল করুন: Client, Daemon, Registry — প্রত্যেকের এক কাজ।",
        en: "Label three boxes: Client, Daemon, Registry — one job each.",
      },
      starter: `Client: ...
Daemon: ...
Registry: ...
`,
      solution: `Client: sends commands (CLI/UI)
Daemon: creates/runs containers and manages local objects
Registry: stores and serves images
`,
      hints: [
        {
          bn: "কে আদেশ দেয়, কে রান্না করে, কে মাল রাখে।",
          en: "Who orders, who cooks, who warehouses.",
        },
      ],
    },
    commonMistake: {
      bn: "মনে করা docker কমান্ড নিজেই কন্টেইনার চালায় — আসলে daemon চালায়।",
      en: "Thinking the CLI itself runs containers — the daemon does.",
    },
    debug: {
      broken: `# Symptom note
# docker run hello-world
# error: Cannot connect to the Docker daemon`,
      prompt: {
        bn: "সমস্যা কোথায় — client নাকি daemon?",
        en: "Is the problem the client or the daemon side?",
      },
      fix: `# Diagnosis
# CLI (client) works enough to print the error, but cannot reach dockerd.
# Fix daemon/Desktop service, permissions, or context — not "rewrite the app".`,
    },
    quiz: [
      {
        q: { bn: "dockerd কী?", en: "What is dockerd?" },
        options: [
          { bn: "Docker daemon প্রসেস", en: "The Docker daemon process" },
          { bn: "একটি CSS ফাইল", en: "A CSS file" },
          { bn: "একটি ডোমেইন নাম", en: "A domain name" },
          { bn: "একটি কীবোর্ড শর্টকাট", en: "A keyboard shortcut" },
        ],
        correct: 0,
        exp: {
          bn: "dockerd হলো daemon।",
          en: "dockerd is the daemon.",
        },
      },
      {
        q: {
          bn: "Registry মূলত কী রাখে?",
          en: "What does a registry mainly store?",
        },
        options: [
          { bn: "Images", en: "Images" },
          { bn: "কীবোর্ড", en: "Keyboards" },
          { bn: "শুধু PDF", en: "Only PDFs" },
          { bn: "শুধু Wi‑Fi পাসওয়ার্ড", en: "Only Wi‑Fi passwords" },
        ],
        correct: 0,
        exp: {
          bn: "Registry image হাব।",
          en: "Registries are image hubs.",
        },
      },
      {
        q: {
          bn: "docker version-এ Server না দেখালে কী বোঝায়?",
          en: "If docker version shows no Server section, what does that mean?",
        },
        options: [
          {
            bn: "Daemon পৌঁছানো যাচ্ছে না",
            en: "The daemon is not reachable",
          },
          { bn: "সব ঠিক আছে", en: "Everything is fine" },
          { bn: "ইন্টারনেট বেশি দ্রুত", en: "Internet is too fast" },
          { bn: "কফি শেষ", en: "Coffee ran out" },
        ],
        correct: 0,
        exp: {
          bn: "Client আছে কিন্তু Server/daemon নেই।",
          en: "Client exists but server/daemon is missing.",
        },
      },
    ],
    security: {
      bn: "যে daemon-এ কানেক্ট করবেন সেটি বিশ্বাসযোগ্য হতে হবে — remote daemon = সেই হোস্টের ক্ষমতা।",
      en: "Only connect to trusted daemons — remote daemon access is powerful on that host.",
    },
    practiceContext: "both",
  },
  {
    id: "client-and-daemon",
    camel: "clientAndDaemon",
    order: 6,
    difficulty: "beginner",
    minutes: 12,
    prerequisites: ["docker-architecture"],
    title: {
      bn: "Docker client ও daemon",
      en: "Docker client and daemon",
    },
    explanation: {
      bn: "Client হলো docker কমান্ড (বা UI)। Daemon (dockerd) API শোনে এবং কন্টেইনার/image ম্যানেজ করে। তারা সাধারণত একই মেশিনে থাকে।",
      en: "The client is the docker command (or UI). The daemon (dockerd) listens on an API and manages containers/images. They usually live on the same machine.",
    },
    easyExample: {
      bn: "আপনি ফোন অ্যাপে অর্ডার দেন (client); রান্নাঘর রান্না করে (daemon)।",
      en: "You place an order in a phone app (client); the kitchen cooks (daemon).",
    },
    boardUnderstanding: {
      bn: "Client ছাড়া daemon চলতে পারে কিন্তু আপনি সহজে কমান্ড দিতে পারবেন না।\nDaemon ছাড়া client শুধু এরর দেখাবে।\nLinux-এ প্রায়ই Unix socket: /var/run/docker.sock — এই সকেট অ্যাক্সেস প্রায় root-এর সমান ক্ষমতা।",
      en: "A daemon can run without your CLI session, but you cannot easily drive it.\nWithout a daemon, the client only shows connection errors.\nOn Linux the API is often a Unix socket: /var/run/docker.sock — access is nearly root-equivalent.",
    },
    whyImportant: {
      bn: "ডিবাগ ও সিকিউরিটি দুটোতেই client/daemon সীমা জানা জরুরি।",
      en: "Debugging and security both need a clear client/daemon boundary.",
    },
    realWorldExample: {
      bn: "Desktop বন্ধ থাকলে CLI বলে daemon নেই — অ্যাপ কোড ভাঙেনি।",
      en: "When Desktop is stopped, the CLI says no daemon — your app code is not “broken”.",
    },
    codeExample: `docker version
# Look for Client: and Server: sections

# If daemon is down you may see:
# Cannot connect to the Docker daemon at unix:///var/run/docker.sock`,
    expectedOutput: `Client:
 Version:    27.x.x
Server:
 Engine:
  Version:   27.x.x`,
    visualIdea: {
      bn: "টার্মিনাল বুদবুদ daemon বাক্সে উড়ে যায়।",
      en: "Terminal speech bubbles fly into a daemon box.",
    },
    animationKey: "client-daemon",
    exercise: {
      prompt: {
        bn: "লিখুন: client কী পাঠায়, daemon কী করে।",
        en: "Write: what the client sends, what the daemon does.",
      },
      starter: `Client sends: ...
Daemon does: ...
If daemon is stopped: ...
`,
      solution: `Client sends: API requests / commands
Daemon does: pull images, create/start containers, networks, volumes
If daemon is stopped: client errors; containers are not managed
`,
      hints: [
        {
          bn: "অর্ডার vs রান্নাঘর।",
          en: "Order vs kitchen.",
        },
      ],
    },
    commonMistake: {
      bn: "docker.sock যেকোনো কন্টেইনারে মাউন্ট করা — সেটি হোস্ট নিয়ন্ত্রণের মতো।",
      en: "Mounting docker.sock into random containers — that is near host control.",
    },
    debug: {
      broken: `permission denied while trying to connect to the Docker daemon socket`,
      prompt: {
        bn: "সম্ভাব্য কারণ কী? (সমাধান ধারণা লিখুন, আসল সিক্রেট নয়)",
        en: "Likely causes? (write safe fix ideas, no real secrets)",
      },
      fix: `# Common safe fixes (pick what matches your OS):
# - Start Docker Desktop / dockerd service
# - Use an account in the docker group (Linux) instead of random sudo habits
# - Check DOCKER_HOST / context is intentional
# Never paste real credentials into examples`,
    },
    quiz: [
      {
        q: {
          bn: "docker CLI মূলত কী?",
          en: "What is the docker CLI mainly?",
        },
        options: [
          { bn: "Client", en: "A client" },
          { bn: "Registry নিজেই", en: "The registry itself" },
          { bn: "একটি ডাটাবেস", en: "A database" },
          { bn: "একটি CPU", en: "A CPU" },
        ],
        correct: 0,
        exp: {
          bn: "CLI হলো client টুল।",
          en: "The CLI is the client tool.",
        },
      },
      {
        q: {
          bn: "docker.sock অ্যাক্সেস কেন সংবেদনশীল?",
          en: "Why is docker.sock access sensitive?",
        },
        options: [
          {
            bn: "হোস্টে প্রায় root-সমতুল্য নিয়ন্ত্রণ দিতে পারে",
            en: "It can grant near root-equivalent host control",
          },
          { bn: "শুধু রং বদলায়", en: "It only changes colors" },
          { bn: "শুধু ফন্ট বদলায়", en: "It only changes fonts" },
          { bn: "কিছু করে না", en: "It does nothing" },
        ],
        correct: 0,
        exp: {
          bn: "Daemon API শক্তিশালী।",
          en: "The daemon API is powerful.",
        },
      },
      {
        q: {
          bn: "Daemon বন্ধ থাকলে client কী দেখায়?",
          en: "If the daemon is stopped, what does the client show?",
        },
        options: [
          { bn: "কানেक्शन এরর", en: "A connection error" },
          { bn: "সবসময় সফল রান", en: "Always a successful run" },
          { bn: "শুধু গান", en: "Only music" },
          { bn: "শুধু মানচিত্র", en: "Only a map" },
        ],
        correct: 0,
        exp: {
          bn: "Client daemon খুঁজে না পেলে এরর দেয়।",
          en: "The client errors when it cannot reach the daemon.",
        },
      },
    ],
    security: {
      bn: "docker.sock শেয়ার ও remote daemon এক্সপোজার সীমিত রাখুন।",
      en: "Limit docker.sock sharing and remote daemon exposure.",
    },
    practiceContext: "both",
    commandLesson: {
      flags: [
        {
          flag: "(none for docker version)",
          bn: "মূল কমান্ড — ক্লায়েন্ট/সার্ভার ভার্সন দেখায়",
          en: "Base command — shows client and server versions",
        },
      ],
      expectedOutput: `Client: ...\nServer: ...`,
      internal: {
        bn: "Client লোকাল বাইনারি তথ্য প্রিন্ট করে এবং daemon API থেকে সার্ভার তথ্য চায়।",
        en: "Client prints local binary info and asks the daemon API for server info.",
      },
      cleanup: `# No resources created — nothing to delete`,
    },
  },
  {
    id: "docker-engine",
    camel: "dockerEngine",
    order: 7,
    difficulty: "beginner",
    minutes: 11,
    prerequisites: ["client-and-daemon"],
    title: {
      bn: "Docker Engine",
      en: "Docker Engine",
    },
    explanation: {
      bn: "Docker Engine হলো কোর রানটাইম স্ট্যাক: daemon, APIs, এবং কন্টেইনার চালানোর উপাদান। Desktop Engine-কে সহজ UI দিয়ে মোড়ায়।",
      en: "Docker Engine is the core runtime stack: daemon, APIs, and components that run containers. Desktop wraps Engine with a friendlier UI.",
    },
    easyExample: {
      bn: "Engine = গাড়ির ইঞ্জিন। Desktop = ড্যাশবোর্ড ও চাবি।",
      en: "Engine = car engine. Desktop = dashboard and key fob.",
    },
    boardUnderstanding: {
      bn: "কথায় “Docker” বললে প্রায়ই Engine + CLI বোঝায়।\nভিতরে containerd/runc-এর মতো অংশ থাকে (মডিউল ২০তে গভীর)।\nএখন জানুন: Engine ছাড়া কন্টেইনার চলে না।",
      en: "People say “Docker” meaning Engine + CLI.\nUnder the hood sit pieces like containerd/runc (deeper in module 20).\nFor now: without Engine, containers do not run.",
    },
    whyImportant: {
      bn: "Desktop vs Engine ডক্স পড়ার সময় গুলিয়ে যাওয়া কমে।",
      en: "Stops confusion when docs say Desktop vs Engine.",
    },
    realWorldExample: {
      bn: "CI সার্ভারে প্রায়ই Docker Engine ইনস্টল থাকে — পুরো Desktop UI নয়।",
      en: "CI servers often install Docker Engine — not the full Desktop UI.",
    },
    codeExample: `docker info
# Look for lines about Server Version / runtime — Engine is healthy if Server responds`,
    expectedOutput: `Client: Docker Engine - Community
Server:
 Server Version: 27.x.x
 ...`,
    visualIdea: {
      bn: "ইঞ্জিন ব্লক হাইলাইট, UI আলাদা লেয়ার।",
      en: "Engine block highlighted, UI as a separate layer.",
    },
    animationKey: "flow-pipeline",
    exercise: {
      prompt: {
        bn: "এক বাক্যে Engine ও Desktop পার্থক্য লিখুন।",
        en: "One sentence: Engine vs Desktop.",
      },
      starter: `Docker Engine is: ...
Docker Desktop is: ...
`,
      solution: `Docker Engine is: the core daemon/runtime that runs containers
Docker Desktop is: an app that installs/manages Engine plus UI/tools on Mac/Windows (and options on Linux)
`,
      hints: [
        {
          bn: "ইঞ্জিন vs ড্যাশবোর্ড।",
          en: "Engine vs dashboard.",
        },
      ],
    },
    commonMistake: {
      bn: "মনে করা Desktop ছাড়া Linux সার্ভারে Docker সম্ভব নয় — Engine দিয়ে হয়।",
      en: "Thinking Linux servers need Desktop — Engine alone is common.",
    },
    debug: {
      broken: `# Wrong assumption
# "CI failed because Docker Desktop GUI was not open on the server"`,
      prompt: {
        bn: "CI-তে সাধারণত কী দরকার?",
        en: "What does CI usually need?",
      },
      fix: `# Corrected
# "CI needs a working Docker Engine (daemon) and CLI — not a desktop GUI session"`,
    },
    quiz: [
      {
        q: {
          bn: "Docker Engine মূলত কী?",
          en: "What is Docker Engine primarily?",
        },
        options: [
          {
            bn: "কোর রানটাইম/daemon স্ট্যাক",
            en: "The core runtime/daemon stack",
          },
          { bn: "একটি পেইন্ট অ্যাপ", en: "A paint app" },
          { bn: "একটি স্প্রেডশিট", en: "A spreadsheet" },
          { bn: "একটি গেম কনসোল", en: "A game console" },
        ],
        correct: 0,
        exp: {
          bn: "Engine কন্টেইনার চালায়।",
          en: "Engine runs containers.",
        },
      },
      {
        q: {
          bn: "CI-তে সাধারণত কী ইনস্টল থাকে?",
          en: "What do CI hosts usually install?",
        },
        options: [
          { bn: "Docker Engine", en: "Docker Engine" },
          { bn: "শুধু Photoshop", en: "Only Photoshop" },
          { bn: "শুধু Excel", en: "Only Excel" },
          { bn: "শুধু Spotify", en: "Only Spotify" },
        ],
        correct: 0,
        exp: {
          bn: "Engine/CLI — GUI নয়।",
          en: "Engine/CLI — not a GUI.",
        },
      },
      {
        q: {
          bn: "Desktop এর সাথে Engine-এর সম্পর্ক?",
          en: "How does Desktop relate to Engine?",
        },
        options: [
          {
            bn: "Desktop প্রায়ই Engine ম্যানেজ/মোড়ায়",
            en: "Desktop often manages/wraps Engine",
          },
          { bn: "এরা একই জিনিস সবসময়", en: "They are always identical" },
          { bn: "Engine শুধু ফন্ট", en: "Engine is only fonts" },
          { bn: "Desktop শুধু DNS", en: "Desktop is only DNS" },
        ],
        correct: 0,
        exp: {
          bn: "Desktop সুবিধার লেয়ার; Engine কোর।",
          en: "Desktop is convenience; Engine is core.",
        },
      },
    ],
    security: {
      bn: "Engine আপডেট ও ন্যূনতম অ্যাক্সেস — পুরনো Engine ঝুঁকি বাড়ায়।",
      en: "Keep Engine updated and access minimal — old Engine increases risk.",
    },
    practiceContext: "both",
  },
  {
    id: "docker-desktop",
    camel: "dockerDesktop",
    order: 8,
    difficulty: "beginner",
    minutes: 10,
    prerequisites: ["docker-engine"],
    title: {
      bn: "Docker Desktop",
      en: "Docker Desktop",
    },
    explanation: {
      bn: "Docker Desktop Mac/Windows (এবং Linux অপশন) এ Engine, UI, এবং টুল একসাথে দেয়। লোকাল ডেভের জন্য সুবিধাজনক।",
      en: "Docker Desktop packages Engine, UI, and tools for Mac/Windows (and a Linux option). Convenient for local development.",
    },
    easyExample: {
      bn: "ফোনের “অল‑ইন‑ওয়ান” অ্যাপ: স্টার্ট বাটন, সেটিংস, স্ট্যাটাস লাইট।",
      en: "An all-in-one phone app: start button, settings, status lights.",
    },
    boardUnderstanding: {
      bn: "Desktop VM/লিনাক্স এনভায়রনমেন্ট ম্যানেজ করতে পারে।\nরিসোর্স স্লাইডার (CPU/RAM) ডেভ মেশিনকে প্রভাবিত করে।\nপ্রোডাকশন সার্ভারে Desktop চালানো সাধারণ অনুশীলন নয় — Engine ব্যবহার হয়।\nলাইসেন্স/সংস্থার নিয়ম মেনে চলুন।",
      en: "Desktop may manage a VM/Linux environment.\nResource sliders (CPU/RAM) affect your laptop.\nProduction servers usually run Engine, not Desktop.\nFollow license and organization rules.",
    },
    whyImportant: {
      bn: "অনেক শিক্ষার্থীর প্রথম ইনস্টল পথ Desktop।",
      en: "For many learners, Desktop is the first install path.",
    },
    realWorldExample: {
      bn: "দলের সবাই Desktop দিয়ে একই Compose স্ট্যাক চালায়; সার্ভারে Engine।",
      en: "The team runs the same Compose stack via Desktop; servers use Engine.",
    },
    codeExample: `# After Desktop is running:
docker version
docker info

# If these fail, open Desktop and wait until it shows "running"`,
    expectedOutput: `# Healthy Desktop usually means both Client and Server sections appear`,
    visualIdea: {
      bn: "ডেস্কটপ উইন্ডো → ভিতরে Engine গিয়ার ঘোরে।",
      en: "Desktop window → Engine gears spinning inside.",
    },
    animationKey: "flow-pipeline",
    exercise: {
      prompt: {
        bn: "লোকাল ডেভ vs প্রোডাকশন সার্ভারে Desktop কখন ব্যবহার করবেন লিখুন।",
        en: "When to use Desktop for local vs production servers.",
      },
      starter: `Local learning laptop: ...
Production Linux server: ...
`,
      solution: `Local learning laptop: Docker Desktop is a common, convenient choice
Production Linux server: prefer Docker Engine (no Desktop GUI dependency)
`,
      hints: [
        {
          bn: "সুবিধা vs সার্ভার ন্যূনতমতা।",
          en: "Convenience vs server minimalism.",
        },
      ],
    },
    commonMistake: {
      bn: "Desktop বন্ধ রেখে কমান্ড চালানো — daemon নেই বলে এরর।",
      en: "Running CLI commands while Desktop is stopped — daemon errors.",
    },
    debug: {
      broken: `docker ps
# Cannot connect to the Docker daemon`,
      prompt: {
        bn: "Desktop ব্যবহারকারী হিসেবে প্রথম কী চেক করবেন?",
        en: "As a Desktop user, what do you check first?",
      },
      fix: `# Start Docker Desktop and wait until the engine is running, then retry docker ps`,
    },
    quiz: [
      {
        q: {
          bn: "Docker Desktop কার জন্য সবচেয়ে সুবিধাজনক?",
          en: "Who is Docker Desktop most convenient for?",
        },
        options: [
          {
            bn: "লোকাল ডেভেলপার (বিশেষত Mac/Windows)",
            en: "Local developers (especially Mac/Windows)",
          },
          { bn: "শুধু প্রিন্টার", en: "Only printers" },
          { bn: "শুধু রাউটার ফার্মওয়্যার", en: "Only router firmware" },
          { bn: "শুধু কফি মেশিন", en: "Only coffee machines" },
        ],
        correct: 0,
        exp: {
          bn: "লোকাল ডেভ UX-এর জন্য Desktop।",
          en: "Desktop targets local developer UX.",
        },
      },
      {
        q: {
          bn: "প্রোডাকশন Linux সার্ভারে সাধারণ পছন্দ?",
          en: "Common choice on production Linux servers?",
        },
        options: [
          { bn: "Docker Engine", en: "Docker Engine" },
          { bn: "শুধু Desktop GUI সেশন", en: "Only a Desktop GUI session" },
          { bn: "শুধু Paint", en: "Only Paint" },
          { bn: "শুধু Notepad", en: "Only Notepad" },
        ],
        correct: 0,
        exp: {
          bn: "সার্ভারে Engine সাধারণ।",
          en: "Servers commonly use Engine.",
        },
      },
      {
        q: {
          bn: "Desktop রিসোর্স স্লাইডার কী প্রভাব করে?",
          en: "What do Desktop resource sliders affect?",
        },
        options: [
          {
            bn: "ল্যাপটপের CPU/RAM বরাদ্দ",
            en: "CPU/RAM allocated on your laptop",
          },
          { bn: "চাঁদের কক্ষপথ", en: "The moon orbit" },
          { bn: "শুধু ফন্ট সাইজ", en: "Only font size" },
          { bn: "শুধু ওয়ালপেপার", en: "Only wallpaper" },
        ],
        correct: 0,
        exp: {
          bn: "VM/Engine রিসোর্স সীমা।",
          en: "They bound VM/Engine resources.",
        },
      },
    ],
    security: {
      bn: "Desktop সেটিংসে ফাইল শেয়ারিং ও Kubernetes অপশন সচেতনভাবে চালু করুন।",
      en: "Enable file sharing and optional Kubernetes features deliberately in Desktop settings.",
    },
    practiceContext: "development",
  },
  {
    id: "docker-hub-registries",
    camel: "dockerHubRegistries",
    order: 9,
    difficulty: "beginner",
    minutes: 12,
    prerequisites: ["docker-architecture"],
    title: {
      bn: "Docker Hub ও registries",
      en: "Docker Hub and registries",
    },
    explanation: {
      bn: "Registry হলো image রাখার ও শেয়ারের জায়গা। Docker Hub জনপ্রিয় পাবলিক registry। প্রাইভেট registryও থাকে।",
      en: "A registry stores and shares images. Docker Hub is a popular public registry. Private registries also exist.",
    },
    easyExample: {
      bn: "অ্যাপ স্টোরের মতো — কিন্তু কন্টেইনার image-এর জন্য।",
      en: "Like an app store — but for container images.",
    },
    boardUnderstanding: {
      bn: "docker pull nginx:alpine সাধারণত Hub (বা কনফিগার্ড registry) থেকে আনে।\nঅফিসিয়াল image খুঁজুন, ট্যাগ পিন করুন, latest এড়িয়ে চলুন যখন সম্ভব।\nপ্রাইভেট registry টিম ইমেজ রাখে (GHCR, ক্লাউড registries — পরে)।",
      en: "docker pull nginx:alpine usually fetches from Hub (or your configured registry).\nPrefer official images, pin tags, avoid latest when you can.\nPrivate registries hold team images (GHCR, cloud registries — later).",
    },
    whyImportant: {
      bn: "প্রতিটি pull/push-এর উৎস বোঝা সিকিউরিটির অংশ।",
      en: "Knowing where every pull/push comes from is part of security.",
    },
    realWorldExample: {
      bn: "টিম ghcr.io/example-org/shop-api:1.4.2 থেকে প্রোডাকশন image টানে — কাল্পনিক অর্গ।",
      en: "A team pulls production images from ghcr.io/example-org/shop-api:1.4.2 — fictional org.",
    },
    codeExample: `# Conceptual pull (requires install + network)
docker pull nginx:alpine

# Always treat registry credentials as secrets — use fictional values in docs:
# Username: demo-user
# Password/token: demo-token-not-real`,
    expectedOutput: `alpine: Pulling from library/nginx
...
Status: Downloaded newer image for nginx:alpine
# Or: Image is up to date for nginx:alpine`,
    visualIdea: {
      bn: "ক্লাউড তাক থেকে image বক্স নামছে।",
      en: "Image boxes downloading from a cloud shelf.",
    },
    animationKey: "flow-pipeline",
    exercise: {
      prompt: {
        bn: "পাবলিক Hub vs প্রাইভেট registry — কখন কোনটা লিখুন।",
        en: "When to use public Hub vs a private registry.",
      },
      starter: `Public Hub good for: ...
Private registry good for: ...
`,
      solution: `Public Hub good for: learning with official base images like nginx, redis
Private registry good for: your company's app images and access control
`,
      hints: [
        {
          bn: "শেখা vs কোম্পানি কোড।",
          en: "Learning bases vs company app images.",
        },
      ],
    },
    commonMistake: {
      bn: "অপরীক্ষিত র‍্যান্ডম ব্যবহারকারীর image প্রোডাকশনে চালানো।",
      en: "Running random unverified user images in production.",
    },
    debug: {
      broken: `docker pull some-random-user/totally-safe-app:latest
# "It has many stars so it must be safe"`,
      prompt: {
        bn: "কেন এই যুক্তি বিপজ্জনক?",
        en: "Why is this reasoning dangerous?",
      },
      fix: `# Stars ≠ security review
# Prefer official/verified sources, pin versions, scan images, and avoid unknown publishers`,
    },
    quiz: [
      {
        q: { bn: "Registry কী রাখে?", en: "What does a registry store?" },
        options: [
          { bn: "Container images", en: "Container images" },
          { bn: "শুধু চাবি", en: "Only physical keys" },
          { bn: "শুধু PDF ম্যানুয়াল", en: "Only PDF manuals" },
          { bn: "শুধু ওয়ালপেপার", en: "Only wallpapers" },
        ],
        correct: 0,
        exp: {
          bn: "Registry = image স্টোরেজ/শেয়ার।",
          en: "Registry = image storage/sharing.",
        },
      },
      {
        q: {
          bn: "Docker Hub কী?",
          en: "What is Docker Hub?",
        },
        options: [
          {
            bn: "একটি জনপ্রিয় পাবলিক registry",
            en: "A popular public registry",
          },
          { bn: "একটি প্রোগ্রামিং ভাষা", en: "A programming language" },
          { bn: "একটি ডাটাবেস ইঞ্জিন", en: "A database engine" },
          { bn: "একটি ফায়ারওয়াল ব্র্যান্ড", en: "A firewall brand" },
        ],
        correct: 0,
        exp: {
          bn: "Hub পাবলিক image registry।",
          en: "Hub is a public image registry.",
        },
      },
      {
        q: {
          bn: "শুরুতে কোন অভ্যাস ভালো?",
          en: "Which habit is better early on?",
        },
        options: [
          {
            bn: "অফিসিয়াল image + পিন করা ট্যাগ",
            en: "Official images + pinned tags",
          },
          {
            bn: "অজানা latest সবসময়",
            en: "Unknown latest always",
          },
          { bn: "পাসওয়ার্ড image-এ লেখা", en: "Passwords baked into images" },
          { bn: "স্ক্যান এড়ানো", en: "Avoid all scanning" },
        ],
        correct: 0,
        exp: {
          bn: "বিশ্বাসযোগ্য উৎস + পিন ট্যাগ।",
          en: "Trusted sources + pinned tags.",
        },
      },
    ],
    security: {
      bn: "রেজিস্ট্রি লগইনে আসল টোকেন কমিট করবেন না। উদাহরণে demo-token ব্যবহার করুন।",
      en: "Never commit real registry tokens. Use fictional demo tokens in examples.",
    },
    practiceContext: "both",
    commandLesson: {
      flags: [
        {
          flag: "IMAGE[:TAG]",
          bn: "কোন image/ট্যাগ টানবে",
          en: "Which image/tag to download",
        },
      ],
      expectedOutput: `Status: Downloaded newer image for nginx:alpine`,
      internal: {
        bn: "Client daemon-কে বলে; daemon registry থেকে লেয়ার ডাউনলোড করে লোকাল store-এ রাখে।",
        en: "Client asks daemon; daemon downloads layers from the registry into local storage.",
      },
      cleanup: `docker rmi nginx:alpine
# Only if you no longer need the image. Destructive for that local image tag.`,
      destructive: {
        bn: "rmi লোকাল image মুছে — চলমান container থাকলে ব্যর্থ হতে পারে।",
        en: "rmi deletes the local image — may fail if containers still use it.",
      },
    },
  },
  {
    id: "container-lifecycle",
    camel: "containerLifecycle",
    order: 10,
    difficulty: "beginner",
    minutes: 14,
    prerequisites: ["images-vs-containers", "client-and-daemon"],
    title: {
      bn: "Container lifecycle",
      en: "Container lifecycle",
    },
    explanation: {
      bn: "Container তৈরি হয়, চলে, থামে, আবার চালু হতে পারে, শেষে মুছে যায়। Stop মানে মুছা নয়।",
      en: "A container is created, runs, stops, can start again, and is finally removed. Stop is not delete.",
    },
    easyExample: {
      bn: "গেম ক্যারেক্টার: স্পন → খেলা → পজ → আবার খেলা → ডিলিট।",
      en: "Game character: spawn → play → pause → play again → delete.",
    },
    boardUnderstanding: {
      bn: "সাধারণ স্টেট: created → running → paused → exited → removed (সরলীকৃত)।\ndocker run প্রায়ই create+start একসাথে।\ndocker stop সিগন্যাল দিয়ে থামায়; docker rm মুছে।\n--rm রান শেষে অটো মুছে (পরে মডিউল)।",
      en: "Common states: created → running → paused → exited → removed (simplified).\ndocker run often create+start together.\ndocker stop signals a halt; docker rm deletes.\n--rm auto-removes on exit (later module).",
    },
    whyImportant: {
      bn: "ডিস্কে “অদৃশ্য” থামানো container জমে থাকা বোঝা যায়।",
      en: "Explains why stopped containers still consume disk until removed.",
    },
    realWorldExample: {
      bn: "API ক্র্যাশ করে exited হয়; restart policy আবার চালু করে (পরে) অথবা আপনি লগ পড়ে ফিক্স করেন।",
      en: "An API crashes to exited; a restart policy may bring it back (later) or you fix via logs.",
    },
    codeExample: `# Lifecycle commands you will practice in Module 2:
docker run --name life-demo -d nginx:alpine
docker ps
docker stop life-demo
docker ps -a
docker start life-demo
docker rm -f life-demo`,
    expectedOutput: `# docker ps shows running containers
# docker ps -a also shows exited ones
# After rm, the container no longer appears in ps -a`,
    visualIdea: {
      bn: "স্টেট মেশিন হাইলাইট: run → stop → start → rm।",
      en: "State machine highlight: run → stop → start → rm.",
    },
    animationKey: "container-lifecycle",
    exercise: {
      prompt: {
        bn: "ক্রম সাজান: pull, run, stop, rm — এবং প্রতিটি কী করে এক লাইন।",
        en: "Order: pull, run, stop, rm — one line each on what it does.",
      },
      starter: `1) ...
2) ...
3) ...
4) ...
`,
      solution: `1) pull — download image layers to the host
2) run — create and start a container from an image
3) stop — signal the container processes to halt (still exists)
4) rm — delete the container record/filesystem layer for that instance
`,
      hints: [
        {
          bn: "থামানো ≠ মুছা।",
          en: "Stopped ≠ deleted.",
        },
      ],
    },
    commonMistake: {
      bn: "stop করেই জায়গা খালি হবে ভাবা — rm/image cleanup আলাদা।",
      en: "Thinking stop frees all disk — rm/image cleanup are separate.",
    },
    debug: {
      broken: `docker run --name life-demo nginx:alpine
# Error: Conflict. The container name "/life-demo" is already in use`,
      prompt: {
        bn: "নাম ধরে আছে — কী করবেন?",
        en: "Name is taken — what should you do?",
      },
      fix: `docker ps -a
# If an old life-demo exists:
docker rm life-demo
# Or choose a new name:
docker run --name life-demo-2 nginx:alpine`,
    },
    quiz: [
      {
        q: {
          bn: "docker stop কী করে?",
          en: "What does docker stop do?",
        },
        options: [
          {
            bn: "প্রসেস থামায়; container থেকে যায়",
            en: "Stops processes; container still exists",
          },
          { bn: "Image মুছে দেয়", en: "Deletes the image" },
          { bn: "Registry মুছে দেয়", en: "Deletes the registry" },
          { bn: "Wi‑Fi বন্ধ করে", en: "Turns off Wi‑Fi" },
        ],
        correct: 0,
        exp: {
          bn: "stop ≠ rm।",
          en: "stop ≠ rm.",
        },
      },
      {
        q: {
          bn: "exited container দেখতে কোন কমান্ড?",
          en: "Which command shows exited containers too?",
        },
        options: [
          { bn: "docker ps -a", en: "docker ps -a" },
          { bn: "docker paint", en: "docker paint" },
          { bn: "docker wifi", en: "docker wifi" },
          { bn: "docker moon", en: "docker moon" },
        ],
        correct: 0,
        exp: {
          bn: "ps -a সব স্টেট দেখায়।",
          en: "ps -a lists all states.",
        },
      },
      {
        q: {
          bn: "আবার চালু করতে?",
          en: "To run a stopped container again?",
        },
        options: [
          { bn: "docker start NAME", en: "docker start NAME" },
          { bn: "docker delete-forever", en: "docker delete-forever" },
          { bn: "docker format-disk", en: "docker format-disk" },
          { bn: "docker ignore", en: "docker ignore" },
        ],
        correct: 0,
        exp: {
          bn: "start থামানো container আবার চালায়।",
          en: "start resumes a stopped container.",
        },
      },
    ],
    security: {
      bn: "পুরনো exited container-এ সিক্রেট env থাকতে পারে — প্রোডে নিয়মিত পরিষ্কার ও secret ম্যানেজমেন্ট করুন।",
      en: "Stopped containers may still hold secret env values — clean up and manage secrets properly in production.",
    },
    practiceContext: "both",
    commandLesson: {
      flags: [
        {
          flag: "docker stop NAME",
          bn: "চলমান container থামায়",
          en: "Stops a running container",
        },
        {
          flag: "docker start NAME",
          bn: "থামানো container আবার চালায়",
          en: "Starts a stopped container",
        },
        {
          flag: "docker rm NAME",
          bn: "container মুছে ফেলে (ধ্বংসাত্মক)",
          en: "Removes a container (destructive)",
        },
        {
          flag: "docker rm -f NAME",
          bn: "জোর করে মুছে (চলমান থাকলেও)",
          en: "Force remove (even if running)",
        },
      ],
      expectedOutput: `life-demo
# Many commands print the container name/ID on success`,
      internal: {
        bn: "Daemon কন্টেইনার স্টেট আপডেট করে, সিগন্যাল পাঠায়, বা ফাইলসিস্টেম লেয়ার মুছে।",
        en: "Daemon updates container state, sends signals, or deletes the container filesystem layer.",
      },
      cleanup: `docker rm -f life-demo 2>/dev/null || true
# Safe lab cleanup for the fictional demo name`,
      destructive: {
        bn: "rm ডেটা মুছে যেতে পারে যদি শুধু কন্টেইনার লেয়ারে রাখা হয় — ভলিউম আলাদা।",
        en: "rm can destroy data kept only in the container layer — volumes are separate.",
      },
    },
  },
];

for (const t of topics) writeTopic(t.camel, t);
console.log("Wrote", topics.length, "topics");
