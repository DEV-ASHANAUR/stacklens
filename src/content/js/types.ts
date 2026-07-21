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
  visualIdea: LocaleText;
  animationKey:
    | "flow-pipeline"
    | "compare-cards"
    | "scope-nested"
    | "transform-list"
    | "decision-flow"
    | "loop-counter";
  interactiveExercise: InteractiveExercise;
  commonMistake: LocaleText;
  debuggingChallenge: DebuggingChallenge;
  quiz: [QuizQuestion, QuizQuestion, QuizQuestion];
};

export type ModuleProject = {
  title: LocaleText;
  description: LocaleText;
  goals: LocaleText[];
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
