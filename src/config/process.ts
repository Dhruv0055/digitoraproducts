export interface ProcessStage {
  number: string;
  title: string;
  description: string;
}

export const processStages: ProcessStage[] = [
  {
    number: "01",
    title: "Understand",
    description: "We discuss your business, requirements and goals.",
  },
  {
    number: "02",
    title: "Plan & Design",
    description: "We define the right solution and prepare the design.",
  },
  {
    number: "03",
    title: "Develop & Test",
    description: "We build and test your website, software or automation system.",
  },
  {
    number: "04",
    title: "Launch & Support",
    description: "We launch the project and provide support according to the agreed scope.",
  },
];
