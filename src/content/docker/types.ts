export type LocaleText = {
  bn: string;
  en: string;
};

export type Difficulty = "beginner" | "intermediate" | "advanced";

export type QuizQuestion = {
  question: LocaleText;
  options: LocaleText[];
  correctIndex: number;
  explanation: LocaleText;
};

export type InteractiveExercise = {
  prompt: LocaleText;
  starterCode: string;
  solution: string;
  hints: LocaleText[];
};

export type DebuggingChallenge = {
  brokenCode: string;
  prompt: LocaleText;
  fix: string;
};

export type CommandFlag = {
  flag: string;
  meaning: LocaleText;
};

export type DockerCommandLesson = {
  flags: CommandFlag[];
  expectedOutput: string;
  internalChanges: LocaleText;
  cleanupCommand: string;
  destructiveWarning?: LocaleText;
};

export type DockerfileLesson = {
  dockerfile: string;
  instructionNotes: LocaleText[];
  folderStructure: string;
  dockerignore: string;
  buildCommand: string;
  runCommand: string;
  validationSteps: LocaleText[];
  brokenExample: string;
  productionImprovements: LocaleText[];
};

export type ComposeLesson = {
  composeYaml: string;
  explanations: LocaleText[];
  startupCommand: string;
  shutdownCommand: string;
  communicationNotes: LocaleText;
  healthChecks: string;
  cleanupCommand: string;
  readinessNote: LocaleText;
};

export type Topic = {
  id: string;
  moduleId: string;
  order: number;
  difficulty: Difficulty;
  estimatedMinutes: number;
  prerequisites: string[];
  title: LocaleText;
  explanation: LocaleText;
  easyExample: LocaleText;
  boardUnderstanding: LocaleText;
  whyImportant: LocaleText;
  realWorldExample: LocaleText;
  codeExample: string;
  expectedOutput?: string;
  visualIdea: LocaleText;
  animationKey:
    | "flow-pipeline"
    | "compare-cards"
    | "scope-nested"
    | "transform-list"
    | "decision-flow"
    | "loop-counter"
    | "container-lifecycle"
    | "client-daemon"
    | "layers-stack";
  interactiveExercise: InteractiveExercise;
  commonMistake: LocaleText;
  debuggingChallenge: DebuggingChallenge;
  quiz: [QuizQuestion, QuizQuestion, QuizQuestion];
  securityConsiderations?: LocaleText;
  commandLesson?: DockerCommandLesson;
  dockerfileLesson?: DockerfileLesson;
  composeLesson?: ComposeLesson;
  practiceContext?: "development" | "production" | "both";
};

export type ModuleProject = {
  title: LocaleText;
  description: LocaleText;
  goals: LocaleText[];
  requirements?: LocaleText[];
  expectedCommands?: string[];
  validationSteps?: LocaleText[];
  failureScenarios?: LocaleText[];
  assessmentQuestions?: QuizQuestion[];
  debuggingExercise?: DebuggingChallenge;
};

export type ModuleAssessment = {
  title: LocaleText;
  description: LocaleText;
  questionCount: number;
};

export type LearningModule = {
  id: string;
  order: number;
  title: LocaleText;
  description: LocaleText;
  animationTheme: LocaleText;
  estimatedHours: number;
  topicIds: string[];
  project: ModuleProject;
  assessment: ModuleAssessment;
  status: "available" | "coming-soon";
};
