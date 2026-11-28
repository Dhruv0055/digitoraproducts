export interface ProcessStage {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export const processStages: ProcessStage[] = [
  {
    number: "01",
    title: "DISCOVER",
    description: "Understand the business and its requirements.",
    detail:
      "We map your goals, audience, existing tools, and operational bottlenecks before proposing solutions.",
  },
  {
    number: "02",
    title: "PLAN",
    description: "Create a clear strategy and project direction.",
    detail:
      "We define site architecture, automation flows, technical stack, and realistic milestones.",
  },
  {
    number: "03",
    title: "DESIGN",
    description: "Develop visual concepts and user experiences.",
    detail:
      "We craft typography, grid systems, wireframes, and interactive prototypes for early review.",
  },
  {
    number: "04",
    title: "BUILD",
    description: "Turn the approved direction into a functional digital solution.",
    detail:
      "Clean, modular code, responsive layouts, API integrations, and AI workflows built for reliability.",
  },
  {
    number: "05",
    title: "LAUNCH",
    description: "Test, optimize and deploy the project.",
    detail:
      "Cross-device QA, form validation checks, SEO metadata verification, and production deployment.",
  },
  {
    number: "06",
    title: "EVOLVE",
    description: "Provide ongoing improvements and support where agreed.",
    detail:
      "Post-launch maintenance, bug fixes, performance tuning, and iterative feature updates.",
  },
];
