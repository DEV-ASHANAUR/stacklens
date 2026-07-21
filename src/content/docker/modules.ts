import type { LearningModule } from "./types";

export const dockerModules: LearningModule[] = [
  {
    id: "foundations",
    order: 1,
    title: {
      bn: "মডিউল ১ — Docker পরিচিতি",
      en: "Module 1 — Docker foundations",
    },
    description: {
      bn: "Docker কী, কেন লাগে, VM vs container, image vs container, architecture ও lifecycle।",
      en: "What Docker is, problems it solves, VMs vs containers, images vs containers, architecture, and lifecycle.",
    },
    animationTheme: {
      bn: "অ্যাপ → বক্স → যেকোনো মেশিনে একইভাবে চলে",
      en: "App → sealed box → same run everywhere",
    },
    estimatedHours: 4,
    topicIds: [
      "what-is-docker",
      "problems-docker-solves",
      "vms-vs-containers",
      "images-vs-containers",
      "docker-architecture",
      "client-and-daemon",
      "docker-engine",
      "docker-desktop",
      "docker-hub-registries",
      "container-lifecycle",
    ],
    project: {
      title: {
        bn: "Docker ধারণা ম্যাপ",
        en: "Docker concept map",
      },
      description: {
        bn: "দলের জন্য এক পাতায়: সমস্যা → container → image → registry → lifecycle আঁকুন।",
        en: "Draw a one-page map for your team: problem → container → image → registry → lifecycle.",
      },
      goals: [
        {
          bn: "VM ও container পার্থক্য লিখুন",
          en: "Contrast VMs and containers in your own words",
        },
        {
          bn: "Image ও container আলাদা করুন",
          en: "Separate image vs container clearly",
        },
        {
          bn: "Client → daemon → registry ফ্লো দেখান",
          en: "Show client → daemon → registry flow",
        },
      ],
      requirements: [
        {
          bn: "কোনো বাস্তব সিক্রেট ব্যবহার করবেন না",
          en: "Do not use real secrets or company data",
        },
        {
          bn: "কাল্পনিক অ্যাপ নাম ব্যবহার করুন (যেমন shop-demo)",
          en: "Use a fictional app name (for example shop-demo)",
        },
      ],
      expectedCommands: [
        "# Conceptual module — no Docker install required yet",
        "echo 'Map: problem -> image -> container -> registry'",
      ],
      validationSteps: [
        {
          bn: "সহকর্মীকে ২ মিনিটে ব্যাখ্যা করতে পারবেন",
          en: "You can explain the map to a teammate in two minutes",
        },
        {
          bn: "Image ও running container আলাদা লেবেল আছে",
          en: "Image and running container are labeled separately",
        },
      ],
      failureScenarios: [
        {
          bn: "Image ও container একই জিনিস ধরা",
          en: "Treating image and container as the same thing",
        },
        {
          bn: "VM ছবি container-এর মতো দেখানো",
          en: "Drawing a full guest OS inside every container",
        },
      ],
      assessmentQuestions: [
        {
          question: {
            bn: "Container মূলত কী শেয়ার করে?",
            en: "What do containers mainly share with the host?",
          },
          options: [
            { bn: "পুরো guest OS", en: "A full guest OS each" },
            { bn: "হোস্ট কার্নেল", en: "The host kernel" },
            { bn: "শুধু GPU", en: "Only the GPU" },
            { bn: "শুধু প্রিন্টার", en: "Only the printer" },
          ],
          correctIndex: 1,
          explanation: {
            bn: "Container হোস্ট কার্নেল শেয়ার করে; VM আলাদা OS চালায়।",
            en: "Containers share the host kernel; VMs run separate guest OSes.",
          },
        },
        {
          question: {
            bn: "Image কী?",
            en: "What is an image?",
          },
          options: [
            { bn: "চলমান প্রসেস", en: "A running process" },
            { bn: "শুধু লগ ফাইল", en: "Only a log file" },
            {
              bn: "শুধু-পড়ার টেমপ্লেট",
              en: "A read-only template for containers",
            },
            { bn: "নেটওয়ার্ক কেবল", en: "A network cable" },
          ],
          correctIndex: 2,
          explanation: {
            bn: "Image হলো টেমপ্লেট; container হলো চলমান ইনস্ট্যান্স।",
            en: "An image is the template; a container is a running instance.",
          },
        },
        {
          question: {
            bn: "Docker Hub কী?",
            en: "What is Docker Hub?",
          },
          options: [
            { bn: "একটি কোড এডিটর", en: "A code editor" },
            { bn: "একটি কন্টেইনার রেজিস্ট্রি", en: "A container image registry" },
            { bn: "একটি ডাটাবেস", en: "A database engine" },
            { bn: "একটি ফায়ারওয়াল", en: "A firewall product" },
          ],
          correctIndex: 1,
          explanation: {
            bn: "Docker Hub image সংরক্ষণ ও শেয়ারের জনপ্রিয় registry।",
            en: "Docker Hub is a popular registry for storing and sharing images.",
          },
        },
        {
          question: {
            bn: "Daemon কী করে?",
            en: "What does the Docker daemon do?",
          },
          options: [
            { bn: "শুধু UI দেখায়", en: "Only shows a UI" },
            {
              bn: "কন্টেইনার ও image ম্যানেজ করে",
              en: "Manages images and containers",
            },
            { bn: "শুধু CSS লেখে", en: "Only writes CSS" },
            { bn: "ইন্টারনেট বন্ধ করে", en: "Turns off the internet" },
          ],
          correctIndex: 1,
          explanation: {
            bn: "Daemon (dockerd) আসল কাজ করে; client কমান্ড পাঠায়।",
            en: "The daemon (dockerd) does the work; the client sends commands.",
          },
        },
        {
          question: {
            bn: "Stopped container কি মুছে যায়?",
            en: "Does stopping a container delete it?",
          },
          options: [
            { bn: "হ্যাঁ, সবসময়", en: "Yes, always" },
            {
              bn: "না — stop থামায়; rm মুছে",
              en: "No — stop halts it; rm removes it",
            },
            { bn: "শুধু Windows-এ", en: "Only on Windows" },
            { bn: "শুধু macOS-এ", en: "Only on macOS" },
          ],
          correctIndex: 1,
          explanation: {
            bn: "stop প্রসেস থামায়; rm container মুছে ফেলে।",
            en: "stop ends the process; rm deletes the container.",
          },
        },
      ],
      debuggingExercise: {
        brokenCode: `# Wrong mental model
# "A container is a tiny virtual machine with its own full OS"`,
        prompt: {
          bn: "এই বাক্যটি কেন ভুল? সঠিক বাক্য লিখুন।",
          en: "Why is this sentence wrong? Rewrite it correctly.",
        },
        fix: `# Correct mental model
# "A container packages an app and its deps, sharing the host kernel"`,
      },
    },
    assessment: {
      title: {
        bn: "মডিউল ১ টেস্ট",
        en: "Foundations assessment",
      },
      description: {
        bn: "৫টি প্রশ্ন + ১টি ধারণা ডিবাগ",
        en: "5 questions + 1 concept debug",
      },
      questionCount: 5,
    },
    status: "available",
  },
  {
    id: "cli-basics",
    order: 2,
    title: {
      bn: "মডিউল ২ — ইনস্টল ও CLI",
      en: "Module 2 — Install & CLI basics",
    },
    description: {
      bn: "Docker ইনস্টল, version/info, pull/run/ps, lifecycle কমান্ড, logs/exec/inspect/stats।",
      en: "Install Docker, version/info, pull/run/ps, lifecycle commands, logs/exec/inspect/stats.",
    },
    animationTheme: {
      bn: "টার্মিনাল → daemon → চলমান বক্স",
      en: "Terminal → daemon → running box",
    },
    estimatedHours: 5,
    topicIds: [
      "installing-docker",
      "docker-version",
      "docker-info",
      "docker-pull",
      "docker-run",
      "docker-ps",
      "docker-stop",
      "docker-start",
      "docker-restart",
      "docker-rm",
      "docker-images",
      "docker-rmi",
      "docker-logs",
      "docker-exec",
      "docker-inspect",
      "docker-stats",
    ],
    project: {
      title: {
        bn: "প্রথম কন্টেইনার ল্যাব",
        en: "First container lab",
      },
      description: {
        bn: "nginx:alpine পুল, রান, লগ পড়ুন, exec, তারপর নিরাপদে পরিষ্কার করুন।",
        en: "Pull nginx:alpine, run it, read logs, exec in, then clean up safely.",
      },
      goals: [
        {
          bn: "চলমান ও বন্ধ container তালিকা দেখুন",
          en: "List running and stopped containers",
        },
        {
          bn: "লগ ও exec ব্যবহার করুন",
          en: "Use logs and exec",
        },
        {
          bn: "rm/rmi দিয়ে পরিষ্কার করুন",
          en: "Clean up with rm/rmi",
        },
      ],
    },
    assessment: {
      title: { bn: "CLI অ্যাসেসমেন্ট", en: "CLI assessment" },
      description: {
        bn: "কমান্ড অর্ডার ও নিরাপদ cleanup",
        en: "Command order and safe cleanup",
      },
      questionCount: 10,
    },
    status: "coming-soon",
  },
  {
    id: "run-options",
    order: 3,
    title: {
      bn: "মডিউল ৩ — docker run অপশন",
      en: "Module 3 — docker run options",
    },
    description: {
      bn: "Detached/interactive, নাম, পোর্ট, env, restart policy, --rm।",
      en: "Detached/interactive modes, names, ports, env vars, restart policies, and --rm.",
    },
    animationTheme: {
      bn: "ফ্ল্যাগ → কন্টেইনার আচরণ বদলায়",
      en: "Flags → container behavior changes",
    },
    estimatedHours: 3,
    topicIds: [
      "detached-mode",
      "interactive-mode",
      "container-names",
      "port-mapping",
      "environment-variables",
      "restart-policies",
      "automatic-removal",
    ],
    project: {
      title: {
        bn: "পোর্ট ও env ল্যাব",
        en: "Ports and env lab",
      },
      description: {
        bn: "নামসহ detatched container, পোর্ট ম্যাপ, env সেট, restart policy পরীক্ষা।",
        en: "Named detached container with port map, env vars, and a restart policy test.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "Run options টেস্ট", en: "Run options assessment" },
      description: { bn: "ফ্ল্যাগ বাছাই", en: "Pick the right flags" },
      questionCount: 8,
    },
    status: "coming-soon",
  },
  {
    id: "images-deep-dive",
    order: 4,
    title: {
      bn: "মডিউল ৪ — Image গভীরে",
      en: "Module 4 — Images deep dive",
    },
    description: {
      bn: "লেয়ার, ট্যাগ, digest, ক্যাশ, history — image কীভাবে তৈরি ও শেয়ার হয়।",
      en: "Layers, tags, digests, caching, and history — how images are built and shared.",
    },
    animationTheme: {
      bn: "লেয়ার কেক + ট্যাগ লেবেল",
      en: "Layer cake + tag labels",
    },
    estimatedHours: 3,
    topicIds: [
      "image-layers",
      "image-tags",
      "image-digests",
      "image-caching",
      "image-history",
    ],
    project: {
      title: {
        bn: "Image পরিদর্শন ল্যাব",
        en: "Image inspection lab",
      },
      description: {
        bn: "ট্যাগ vs digest তুলনা এবং history পড়ে লেয়ার বুঝুন।",
        en: "Compare tags vs digests and read history to understand layers.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "Image অ্যাসেসমেন্ট", en: "Images assessment" },
      description: { bn: "ট্যাগ ও ক্যাশ", en: "Tags and cache" },
      questionCount: 8,
    },
    status: "coming-soon",
  },
  {
    id: "dockerfile",
    order: 5,
    title: {
      bn: "মডিউল ৫ — Dockerfile",
      en: "Module 5 — Dockerfile",
    },
    description: {
      bn: "কাস্টম image বানানো: FROM থেকে HEALTHCHECK, context, .dockerignore, ক্যাশ।",
      en: "Build custom images: FROM through HEALTHCHECK, context, .dockerignore, and cache.",
    },
    animationTheme: {
      bn: "Dockerfile → লেয়ার → image",
      en: "Dockerfile → layers → image",
    },
    estimatedHours: 6,
    topicIds: [
      "building-custom-images",
      "dockerfile-basics",
      "dockerfile-from",
      "dockerfile-workdir",
      "dockerfile-copy",
      "dockerfile-add",
      "dockerfile-run",
      "dockerfile-cmd",
      "dockerfile-entrypoint",
      "cmd-vs-entrypoint",
      "dockerfile-env",
      "dockerfile-arg",
      "dockerfile-expose",
      "dockerfile-user",
      "dockerfile-label",
      "dockerfile-volume",
      "dockerfile-healthcheck",
      "build-context",
      "dockerignore",
      "build-cache",
      "cache-invalidation",
      "shell-vs-exec-form",
    ],
    project: {
      title: {
        bn: "স্ট্যাটিক সাইট + Nginx",
        en: "Static website with Nginx",
      },
      description: {
        bn: "ছোট HTML সাইটের Dockerfile, .dockerignore, build ও run — মেজর প্রজেক্ট ১।",
        en: "Dockerfile + .dockerignore for a tiny HTML site — major project 1.",
      },
      goals: [
        {
          bn: "সম্পূর্ণ Dockerfile লিখুন",
          en: "Write a complete Dockerfile",
        },
        {
          bn: "Build ও browser-এ যাচাই করুন",
          en: "Build and verify in a browser",
        },
      ],
    },
    assessment: {
      title: { bn: "Dockerfile টেস্ট", en: "Dockerfile assessment" },
      description: {
        bn: "ইনস্ট্রাকশন ও ক্যাশ অর্ডার",
        en: "Instructions and cache order",
      },
      questionCount: 12,
    },
    status: "coming-soon",
  },
  {
    id: "containerize-apps",
    order: 6,
    title: {
      bn: "মডিউল ৬ — অ্যাপ কন্টেইনারাইজ",
      en: "Module 6 — Containerizing apps",
    },
    description: {
      bn: "Static, Node, Express, React, Next.js, Python, Java + config, logs, signals, PID 1।",
      en: "Static, Node, Express, React, Next.js, Python, Java plus config, logs, signals, and PID 1.",
    },
    animationTheme: {
      bn: "কোডফোল্ডার → image → চলমান সার্ভিস",
      en: "Code folder → image → running service",
    },
    estimatedHours: 7,
    topicIds: [
      "containerize-static-site",
      "containerize-nodejs",
      "containerize-express",
      "containerize-react",
      "containerize-nextjs",
      "containerize-python",
      "containerize-java",
      "application-configuration",
      "application-logging",
      "graceful-shutdown",
      "signal-handling",
      "pid1-behavior",
    ],
    project: {
      title: {
        bn: "Node.js REST API",
        en: "Node.js REST API",
      },
      description: {
        bn: "ছোট Express API কন্টেইনারাইজ — মেজর প্রজেক্ট ২। Next.jsও আলাদা ধাপে — মেজর ৩।",
        en: "Containerize a small Express API — major project 2. Next.js as a follow-on — major project 3.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "App packaging টেস্ট", en: "App packaging assessment" },
      description: {
        bn: "Dev vs prod Dockerfile পার্থক্য",
        en: "Dev vs production Dockerfile differences",
      },
      questionCount: 10,
    },
    status: "coming-soon",
  },
  {
    id: "storage",
    order: 7,
    title: {
      bn: "মডিউল ৭ — স্টোরেজ",
      en: "Module 7 — Storage",
    },
    description: {
      bn: "Ephemeral vs persistent, volumes, bind mounts, tmpfs, backup, permissions।",
      en: "Ephemeral vs persistent storage, volumes, bind mounts, tmpfs, backup, and permissions.",
    },
    animationTheme: {
      bn: "কন্টেইনার মুছে গেলেও ডেটা থাকে",
      en: "Container gone — data still there",
    },
    estimatedHours: 5,
    topicIds: [
      "ephemeral-storage",
      "persistent-storage",
      "docker-volumes",
      "named-volumes",
      "bind-mounts",
      "tmpfs-mounts",
      "volumes-vs-bind-mounts",
      "sharing-data",
      "read-only-mounts",
      "database-persistence",
      "volume-backup-restore",
      "file-permissions",
    ],
    project: {
      title: {
        bn: "PostgreSQL + persistent volume",
        en: "PostgreSQL with persistent storage",
      },
      description: {
        bn: "Named volume দিয়ে DB টিকে রাখুন — মেজর প্রজেক্ট ৪।",
        en: "Keep database data with a named volume — major project 4.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "Storage টেস্ট", en: "Storage assessment" },
      description: {
        bn: "Volume vs bind mount বাছাই",
        en: "Choose volume vs bind mount",
      },
      questionCount: 10,
    },
    status: "coming-soon",
  },
  {
    id: "networking",
    order: 8,
    title: {
      bn: "মডিউল ৮ — নেটওয়ার্কিং",
      en: "Module 8 — Networking",
    },
    description: {
      bn: "Bridge/host/none, user-defined networks, DNS, পোর্ট publish, troubleshooting।",
      en: "Bridge/host/none, user-defined networks, DNS, port publishing, and troubleshooting.",
    },
    animationTheme: {
      bn: "কন্টেইনার নাম দিয়ে একে অপরকে খুঁজে",
      en: "Containers find each other by name",
    },
    estimatedHours: 5,
    topicIds: [
      "docker-networking",
      "bridge-networks",
      "host-networks",
      "none-networks",
      "user-defined-networks",
      "creating-networks",
      "connecting-containers",
      "container-dns",
      "container-to-container",
      "host-to-container",
      "expose-vs-publish",
      "localhost-inside-containers",
      "network-isolation",
      "network-troubleshooting",
    ],
    project: {
      title: {
        bn: "দুই কন্টেইনার নেটওয়ার্ক ল্যাব",
        en: "Two-container network lab",
      },
      description: {
        bn: "User-defined bridge-এ API ও DB নাম দিয়ে কথা বলায়।",
        en: "Let an API and DB talk by service name on a user-defined bridge.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "Networking টেস্ট", en: "Networking assessment" },
      description: {
        bn: "DNS ও localhost ভুল ধরা",
        en: "Spot DNS and localhost mistakes",
      },
      questionCount: 10,
    },
    status: "coming-soon",
  },
  {
    id: "compose-basics",
    order: 9,
    title: {
      bn: "মডিউল ৯ — Docker Compose",
      en: "Module 9 — Docker Compose",
    },
    description: {
      bn: "compose.yaml, services, ports, env, volumes, networks, healthchecks, up/down।",
      en: "compose.yaml, services, ports, env, volumes, networks, healthchecks, up/down.",
    },
    animationTheme: {
      bn: "এক ফাইল → অনেক সার্ভিস একসাথে",
      en: "One file → many services together",
    },
    estimatedHours: 6,
    topicIds: [
      "docker-compose",
      "compose-yaml-structure",
      "compose-services",
      "compose-images",
      "compose-build",
      "compose-ports",
      "compose-environment",
      "compose-env-file",
      "compose-volumes",
      "compose-networks",
      "compose-depends-on",
      "compose-healthchecks",
      "compose-restart-policies",
      "compose-profiles",
      "compose-interpolation",
      "compose-up",
      "compose-down",
      "compose-logs",
      "compose-exec",
      "compose-rebuild",
      "compose-scale",
      "compose-dev-prod-files",
    ],
    project: {
      title: {
        bn: "Compose স্ট্যাক শুরু",
        en: "Compose stack starter",
      },
      description: {
        bn: "দুই সার্ভিস + healthcheck + cleanup — depends_on readiness গ্যারান্টি নয় মনে রাখুন।",
        en: "Two services + healthcheck + cleanup — remember depends_on is not readiness.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "Compose টেস্ট", en: "Compose assessment" },
      description: {
        bn: "yaml পড়া ও readiness",
        en: "Read yaml and readiness",
      },
      questionCount: 12,
    },
    status: "coming-soon",
  },
  {
    id: "multi-container",
    order: 10,
    title: {
      bn: "মডিউল ১০ — মাল্টি-কন্টেইনার অ্যাপ",
      en: "Module 10 — Multi-container apps",
    },
    description: {
      bn: "FE+BE, DB stacks, Nginx proxy, migrations, seed, readiness, hot reload।",
      en: "FE+BE, DB stacks, Nginx proxy, migrations, seed, readiness, and hot reload.",
    },
    animationTheme: {
      bn: "ব্রাউজার → proxy → API → database",
      en: "Browser → proxy → API → database",
    },
    estimatedHours: 7,
    topicIds: [
      "multi-container-apps",
      "frontend-backend-containers",
      "backend-database-containers",
      "nextjs-postgresql",
      "nodejs-mongodb",
      "react-express",
      "nginx-reverse-proxy",
      "database-initialization",
      "database-migrations",
      "seed-data",
      "startup-ordering",
      "service-readiness",
      "development-hot-reload",
    ],
    project: {
      title: {
        bn: "React + Node + PostgreSQL",
        en: "React, Node.js, and PostgreSQL",
      },
      description: {
        bn: "Compose দিয়ে ফুল স্ট্যাক — মেজর ৫–৭ (DB connect, full stack, Nginx proxy)।",
        en: "Full stack with Compose — major projects 5–7 (DB connect, full stack, Nginx proxy).",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "Multi-container টেস্ট", en: "Multi-container assessment" },
      description: {
        bn: "স্টার্টআপ ও readiness",
        en: "Startup and readiness",
      },
      questionCount: 10,
    },
    status: "coming-soon",
  },
  {
    id: "image-optimization",
    order: 11,
    title: {
      bn: "মডিউল ১১ — মাল্টি-স্টেজ ও অপটিমাইজেশন",
      en: "Module 11 — Multi-stage & optimization",
    },
    description: {
      bn: "Multi-stage builds, base image বাছাই, BuildKit/Buildx, reproducible builds।",
      en: "Multi-stage builds, base image choices, BuildKit/Buildx, and reproducible builds.",
    },
    animationTheme: {
      bn: "Builder স্টেজ → ছোট runtime image",
      en: "Builder stage → small runtime image",
    },
    estimatedHours: 6,
    topicIds: [
      "multi-stage-builds",
      "builder-runtime-stages",
      "copying-build-artifacts",
      "reducing-image-size",
      "production-nodejs-images",
      "production-nextjs-images",
      "choosing-base-images",
      "alpine-images",
      "slim-images",
      "distroless-images",
      "official-images",
      "pinning-image-versions",
      "reproducible-builds",
      "image-size-optimization",
      "dependency-caching",
      "buildkit",
      "docker-buildx",
      "multi-platform-images",
    ],
    project: {
      title: {
        bn: "মাল্টি-স্টেজ প্রোডাকশন image",
        en: "Multi-stage production image",
      },
      description: {
        bn: "Node/Next অ্যাপের ছোট প্রোডাকশন image — মেজর প্রজেক্ট ৮।",
        en: "Small production image for a Node/Next app — major project 8.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "Optimization টেস্ট", en: "Optimization assessment" },
      description: {
        bn: "Base image ও ক্যাশ",
        en: "Base images and cache",
      },
      questionCount: 10,
    },
    status: "coming-soon",
  },
  {
    id: "security",
    order: 12,
    title: {
      bn: "মডিউল ১২ — সিকিউরিটি",
      en: "Module 12 — Security",
    },
    description: {
      bn: "Non-root, capabilities, read-only FS, limits, secrets, scanning, signing।",
      en: "Non-root, capabilities, read-only FS, limits, secrets, scanning, and signing.",
    },
    animationTheme: {
      bn: "কম সুবিধা = কম ঝুঁকি",
      en: "Fewer privileges = lower risk",
    },
    estimatedHours: 6,
    topicIds: [
      "docker-security-basics",
      "non-root-containers",
      "linux-capabilities",
      "dropping-capabilities",
      "read-only-filesystems",
      "privileged-containers",
      "resource-limits",
      "cpu-limits",
      "memory-limits",
      "docker-socket-security",
      "managing-secrets",
      "avoiding-secrets-in-images",
      "build-secrets",
      "image-vulnerability-scanning",
      "dependency-scanning",
      "trusted-base-images",
      "image-signing-provenance",
    ],
    project: {
      title: {
        bn: "সিকিউর রান চেকলিস্ট",
        en: "Secure run checklist",
      },
      description: {
        bn: "Non-root + limits + secret এড়ানো — স্ক্যানিং পাইপলাইনের ভিত্তি।",
        en: "Non-root + limits + no secrets in images — foundation for scanning pipelines.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "Security টেস্ট", en: "Security assessment" },
      description: {
        bn: "বিপজ্জনক ফ্ল্যাগ চিনুন",
        en: "Spot dangerous flags",
      },
      questionCount: 12,
    },
    status: "coming-soon",
  },
  {
    id: "registries",
    order: 13,
    title: {
      bn: "মডিউল ১৩ — রেজিস্ট্রি ও ট্যাগিং",
      en: "Module 13 — Registries & tagging",
    },
    description: {
      bn: "Public/private registries, push/pull, naming, semver, latest risks, GHCR।",
      en: "Public/private registries, push/pull, naming, semver, latest risks, and GHCR.",
    },
    animationTheme: {
      bn: "Build → tag → push → pull elsewhere",
      en: "Build → tag → push → pull elsewhere",
    },
    estimatedHours: 3,
    topicIds: [
      "public-registries",
      "private-registries",
      "registry-authentication",
      "pushing-images",
      "pulling-private-images",
      "image-naming-conventions",
      "semantic-version-tags",
      "risks-of-latest",
      "immutable-tags",
      "github-container-registry",
      "cloud-container-registries",
    ],
    project: {
      title: {
        bn: "ট্যাগিং স্ট্র্যাটেজি",
        en: "Tagging strategy",
      },
      description: {
        bn: "কাল্পনিক registry-এ semver + immutable digest প্ল্যান।",
        en: "Plan semver + immutable digests for a fictional registry.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "Registry টেস্ট", en: "Registry assessment" },
      description: {
        bn: "latest ও auth ঝুঁকি",
        en: "latest and auth risks",
      },
      questionCount: 8,
    },
    status: "coming-soon",
  },
  {
    id: "debugging",
    order: 14,
    title: {
      bn: "মডিউল ১৪ — ডিবাগিং",
      en: "Module 14 — Debugging",
    },
    description: {
      bn: "লগ, inspect, প্রসেস, exit codes, restart loops, পোর্ট/DNS/permission এরর।",
      en: "Logs, inspect, processes, exit codes, restart loops, port/DNS/permission errors.",
    },
    animationTheme: {
      bn: "লক্ষণ → প্রমাণ → ফিক্স",
      en: "Symptom → evidence → fix",
    },
    estimatedHours: 5,
    topicIds: [
      "docker-debugging",
      "reading-logs",
      "inspecting-environment",
      "inspecting-volumes",
      "inspecting-networks",
      "checking-processes",
      "exit-codes",
      "restart-loops",
      "port-conflicts",
      "permission-errors",
      "dns-errors",
      "connection-refused",
      "image-architecture-errors",
      "build-cache-problems",
      "failed-health-checks",
    ],
    project: {
      title: {
        bn: "ব্রোকেন স্ট্যাক ডিবাগ",
        en: "Broken stack debug",
      },
      description: {
        bn: "ইচ্ছাকৃত বাগযুক্ত Compose ফিক্স করুন।",
        en: "Fix an intentionally broken Compose stack.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "Debug টেস্ট", en: "Debug assessment" },
      description: {
        bn: "এরর মেসেজ মিলান",
        en: "Match error to cause",
      },
      questionCount: 10,
    },
    status: "coming-soon",
  },
  {
    id: "monitoring",
    order: 15,
    title: {
      bn: "মডিউল ১৫ — মনিটরিং",
      en: "Module 15 — Monitoring",
    },
    description: {
      bn: "Structured logs, rotation, CPU/memory/disk metrics, health monitoring।",
      en: "Structured logs, rotation, CPU/memory/disk metrics, and health monitoring.",
    },
    animationTheme: {
      bn: "মেট্রিক্স ও হেলথ সিগন্যাল",
      en: "Metrics and health signals",
    },
    estimatedHours: 3,
    topicIds: [
      "monitoring-containers",
      "structured-logging",
      "log-rotation",
      "cpu-memory-metrics",
      "disk-usage-monitoring",
      "health-monitoring",
    ],
    project: {
      title: {
        bn: "মনিটরিং ও হেলথ চেক",
        en: "Monitoring and health checks",
      },
      description: {
        bn: "Healthcheck + stats + লগ রোটেশন নোট — মেজর প্রজেক্ট ১১।",
        en: "Healthcheck + stats + log rotation notes — major project 11.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "Monitoring টেস্ট", en: "Monitoring assessment" },
      description: {
        bn: "কী মাপবেন কখন",
        en: "What to measure when",
      },
      questionCount: 6,
    },
    status: "coming-soon",
  },
  {
    id: "testing",
    order: 16,
    title: {
      bn: "মডিউল ১৬ — টেস্টিং",
      en: "Module 16 — Testing",
    },
    description: {
      bn: "কন্টেইনারে টেস্ট, smoke/integration, isolation, Dockerfile ও Compose টেস্ট।",
      en: "Tests in containers, smoke/integration, isolation, Dockerfile and Compose testing.",
    },
    animationTheme: {
      bn: "ডিসপোজেবল টেস্ট কন্টেইনার",
      en: "Disposable test containers",
    },
    estimatedHours: 3,
    topicIds: [
      "running-tests-in-containers",
      "container-smoke-tests",
      "integration-testing",
      "test-isolation",
      "disposable-test-containers",
      "testing-dockerfiles",
      "testing-compose-apps",
    ],
    project: {
      title: {
        bn: "স্মোক টেস্ট স্যুট",
        en: "Smoke test suite",
      },
      description: {
        bn: "Compose আপের পর HTTP smoke test চালান।",
        en: "Run HTTP smoke tests after compose up.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "Testing টেস্ট", en: "Testing assessment" },
      description: {
        bn: "Isolation ও disposable DB",
        en: "Isolation and disposable DBs",
      },
      questionCount: 8,
    },
    status: "coming-soon",
  },
  {
    id: "ci-cd",
    order: 17,
    title: {
      bn: "মডিউল ১৭ — CI/CD",
      en: "Module 17 — CI/CD",
    },
    description: {
      bn: "CI-তে build/test/push, ট্যাগিং, স্ক্যান, secrets, cache, promotion, rollback।",
      en: "Build/test/push in CI, tagging, scanning, secrets, cache, promotion, and rollback.",
    },
    animationTheme: {
      bn: "Commit → pipeline → registry → deploy",
      en: "Commit → pipeline → registry → deploy",
    },
    estimatedHours: 5,
    topicIds: [
      "docker-in-cicd",
      "building-images-in-ci",
      "running-tests-in-ci",
      "registry-auth-in-ci",
      "tagging-with-commit-hashes",
      "tagging-with-release-versions",
      "vulnerability-scanning-in-pipelines",
      "secret-handling-in-ci",
      "remote-build-caching",
      "image-promotion",
      "deployment-rollback",
    ],
    project: {
      title: {
        bn: "CI build + push + scan",
        en: "CI/CD build, push, and scan",
      },
      description: {
        bn: "কাল্পনিক credentials দিয়ে পাইপলাইন — মেজর প্রজেক্ট ৯ ও ১০।",
        en: "Pipeline with fictional credentials — major projects 9 and 10.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "CI/CD টেস্ট", en: "CI/CD assessment" },
      description: {
        bn: "ট্যাগ ও সিক্রেট হ্যান্ডলিং",
        en: "Tags and secret handling",
      },
      questionCount: 10,
    },
    status: "coming-soon",
  },
  {
    id: "production",
    order: 18,
    title: {
      bn: "মডিউল ১৮ — প্রোডাকশন প্র্যাকটিস",
      en: "Module 18 — Production practices",
    },
    description: {
      bn: "Immutable/stateless design, external config/storage, health, logs, hardening।",
      en: "Immutable/stateless design, external config/storage, health, logs, and hardening.",
    },
    animationTheme: {
      bn: "Dev অভ্যাস ≠ Prod নিয়ম",
      en: "Dev habits ≠ prod rules",
    },
    estimatedHours: 4,
    topicIds: [
      "production-container-practices",
      "immutable-containers",
      "stateless-application-design",
      "external-configuration",
      "external-persistent-storage",
      "production-health-checks",
      "graceful-production-shutdown",
      "log-aggregation",
      "monitoring-and-alerting",
      "backup-and-recovery",
      "host-hardening",
      "production-security-checklist",
    ],
    project: {
      title: {
        bn: "প্রোডাকশন ডিপ্লয়মেন্ট চেকলিস্ট",
        en: "Production deployment checklist",
      },
      description: {
        bn: "গো-লাইভ আগে চেকলিস্ট সম্পূর্ণ করুন — মেজর প্রজেক্ট ১২।",
        en: "Complete a go-live checklist — major project 12.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "Production টেস্ট", en: "Production assessment" },
      description: {
        bn: "Dev vs prod পার্থক্য",
        en: "Dev vs prod differences",
      },
      questionCount: 10,
    },
    status: "coming-soon",
  },
  {
    id: "orchestration",
    order: 19,
    title: {
      bn: "মডিউল ১৯ — অর্কেস্ট্রেশন পরিচিতি",
      en: "Module 19 — Orchestration intro",
    },
    description: {
      bn: "Compose vs Kubernetes, scheduling, discovery, LB, self-healing, Swarm/K8s intro।",
      en: "Compose vs Kubernetes, scheduling, discovery, LB, self-healing, Swarm and K8s intro.",
    },
    animationTheme: {
      bn: "অনেক নোডে অনেক কন্টেইনার",
      en: "Many containers across many nodes",
    },
    estimatedHours: 4,
    topicIds: [
      "orchestration-basics",
      "compose-vs-kubernetes",
      "scheduling",
      "service-discovery",
      "load-balancing",
      "self-healing",
      "horizontal-scaling",
      "rolling-updates",
      "docker-swarm-intro",
      "kubernetes-intro",
    ],
    project: {
      title: {
        bn: "Compose না K8s?",
        en: "Compose or Kubernetes?",
      },
      description: {
        bn: "ছোট টিম vs বড় ক্লাস্টারের জন্য সিদ্ধান্ত নোট লিখুন।",
        en: "Write a decision note for a small team vs a large cluster.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "Orchestration টেস্ট", en: "Orchestration assessment" },
      description: {
        bn: "কখন কোন টুল",
        en: "When to use which tool",
      },
      questionCount: 8,
    },
    status: "coming-soon",
  },
  {
    id: "internals",
    order: 20,
    title: {
      bn: "মডিউল ২০ — ইন্টারনাল ও রানটাইম",
      en: "Module 20 — Internals & runtimes",
    },
    description: {
      bn: "Namespaces, cgroups, OverlayFS, containerd, runc, OCI, rootless Docker।",
      en: "Namespaces, cgroups, OverlayFS, containerd, runc, OCI, and rootless Docker.",
    },
    animationTheme: {
      bn: "Kernel ফিচার → কন্টেইনার ইলিউশন",
      en: "Kernel features → container illusion",
    },
    estimatedHours: 4,
    topicIds: [
      "linux-namespaces",
      "control-groups",
      "union-file-systems",
      "overlayfs",
      "container-runtimes",
      "containerd",
      "runc",
      "oci-images",
      "oci-runtimes",
      "rootless-docker",
    ],
    project: {
      title: {
        bn: "ইন্টারনাল ওয়াকথ্রু",
        en: "Internals walkthrough",
      },
      description: {
        bn: "একটি run কমান্ডে namespace → cgroup → overlay → runc ধাপ ব্যাখ্যা।",
        en: "Explain namespace → cgroup → overlay → runc for one run command.",
      },
      goals: [],
    },
    assessment: {
      title: { bn: "Internals টেস্ট", en: "Internals assessment" },
      description: {
        bn: "রানটাইম স্ট্যাক অর্ডার",
        en: "Runtime stack order",
      },
      questionCount: 8,
    },
    status: "coming-soon",
  },
];

export function getModule(moduleId: string) {
  return dockerModules.find((m) => m.id === moduleId);
}
