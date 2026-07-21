import type { Topic } from "../../types";

export const imagesVsContainers: Topic = {
  id: "images-vs-containers",
  moduleId: "foundations",
  order: 4,
  difficulty: "beginner",
  estimatedMinutes: 12,
  prerequisites: ["vms-vs-containers"],
  title: { bn: "Image vs container", en: "Images vs containers" },
  explanation: { bn: "Image হলো শুধু-পড়ার টেমপ্লেট। Container হলো সেই টেমপ্লেট থেকে তৈরি চলমান (বা থামানো) ইনস্ট্যান্স।", en: "An image is a read-only template. A container is a runnable instance created from that image." },
  easyExample: { bn: "Image = কুকির ছাঁচ। Container = বেক করা কুকি। এক ছাঁচ থেকে অনেক কুকি।", en: "Image = cookie cutter. Container = baked cookie. One cutter, many cookies." },
  boardUnderstanding: { bn: "docker pull image আনে। docker run image থেকে container তৈরি করে চালায়।\nঅনেক container একই image ব্যবহার করতে পারে।\nContainer মুছলে image থেকে যায় (যদি আলাদা করে না মুছেন)।", en: "docker pull fetches an image. docker run creates and starts a container from it.\nMany containers can use one image.\nRemoving a container does not remove the image unless you also remove the image." },
  whyImportant: { bn: "কমান্ড ও ডিবাগে গুলিয়ে ফেলা বন্ধ হয়।", en: "Stops confusion when reading commands and debugging." },
  realWorldExample: { bn: "nginx:alpine image থেকে web-1 ও web-2 দুটি container আলাদা পোর্টে চলে।", en: "From nginx:alpine, containers web-1 and web-2 run on different ports." },
  codeExample: "# Later you will run (fictional names):\ndocker pull nginx:alpine\ndocker run --name web-demo -d -p 8080:80 nginx:alpine\n\n# Image list vs container list (next module):\n# docker images\n# docker ps -a",
  expectedOutput: "# After pull/run (examples vary):\n# REPOSITORY   TAG     IMAGE ID\n# nginx        alpine  ...\n# CONTAINER ID   IMAGE          STATUS\n# abc123         nginx:alpine   Up ...",
  visualIdea: { bn: "ছাঁচ → অনেক কুকি তৈরি হচ্ছে।", en: "One cutter stamping out many cookies." },
  animationKey: "transform-list",
  interactiveExercise: {
    prompt: { bn: "বাক্য সম্পূর্ণ করুন: Image is ... / Container is ...", en: "Complete: Image is ... / Container is ..." },
    starterCode: "Image is: ...\nContainer is: ...\nOne image can create: ... containers\n",
    solution: "Image is: a read-only template (blueprint)\nContainer is: a running or stopped instance of that template\nOne image can create: many containers\n",
    hints: [
      { bn: "টেমপ্লেট vs ইনস্ট্যান্স।", en: "Template vs instance." }
    ],
  },
  commonMistake: { bn: "docker rm দিয়ে image মুছে যাবে ভাবা — rm container মুছে; rmi image মুছে।", en: "Thinking docker rm deletes images — rm removes containers; rmi removes images." },
  debuggingChallenge: {
    brokenCode: "# Confused commands\ndocker rmi web-demo   # trying to remove a container named web-demo",
    prompt: { bn: "কন্টেইনার সরাতে সঠিক কমান্ড কী?", en: "What is the correct command to remove a container?" },
    fix: "docker rm web-demo\n# Use docker rmi only for images, e.g. docker rmi nginx:alpine",
  },
  quiz: [
    {
    question: { bn: "Image কী?", en: "What is an image?" },
    options: [
      { bn: "শুধু-পড়ার টেমপ্লেট", en: "A read-only template" },
      { bn: "শুধু একটি লগ", en: "Only a log line" },
      { bn: "একটি কিবোর্ড", en: "A keyboard" },
      { bn: "একটি DNS সার্ভার", en: "A DNS server" }
    ],
    correctIndex: 0,
    explanation: { bn: "Image টেমপ্লেট; container ইনস্ট্যান্স।", en: "Image is the template; container is the instance." },
  },
    {
    question: { bn: "এক image থেকে কয়টি container?", en: "How many containers from one image?" },
    options: [
      { bn: "ঠিক একটা", en: "Exactly one" },
      { bn: "অনেকগুলো সম্ভব", en: "Many are possible" },
      { bn: "শূন্যই সম্ভব নয়", en: "Zero is impossible forever" },
      { bn: "শুধু দুইটা", en: "Only two" }
    ],
    correctIndex: 1,
    explanation: { bn: "এক টেমপ্লেট থেকে অনেক ইনস্ট্যান্স।", en: "One template can create many instances." },
  },
    {
    question: { bn: "container মুছলে image কি মুছে যায়?", en: "Does deleting a container delete its image?" },
    options: [
      { bn: "হ্যাঁ, সবসময়", en: "Yes, always" },
      { bn: "না, আলাদা করে image মুছতে হয়", en: "No, remove the image separately" },
      { bn: "শুধু Windows-এ", en: "Only on Windows" },
      { bn: "শুধু রাতে", en: "Only at night" }
    ],
    correctIndex: 1,
    explanation: { bn: "rm ও rmi আলাদা কাজ।", en: "rm and rmi are different operations." },
  }
  ],
  securityConsiderations: { bn: "Image বিশ্বাসযোগ্য কিনা যাচাই করুন — container চালানো মানে সেই ফাইলসিস্টেম চালানো।", en: "Trust the image — running a container executes that filesystem contents." },
  practiceContext: "both",

};
