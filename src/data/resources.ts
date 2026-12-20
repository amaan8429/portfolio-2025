export type ResourceLink = {
  label: string;
  url: string;
  note: string;
};

export type Resource = {
  id: string;
  title: string;
  summary: string;
  description: string;
  category: string;
  promptVersion: string;
  updatedOn: string;
  promptFile: string;
  links: ResourceLink[];
  steps: string[];
  tags: string[];
};

export const resources: Resource[] = [
  {
    id: "funded-startup-research",
    title: "Research recently funded startups",
    summary:
      "A reusable research prompt for finding young tech startups, verifying recent funding, and checking real public job openings.",
    description:
      "Use this prompt with a browsing-capable AI to produce a sourced dataset instead of a list of unsourced funding headlines. It keeps funding, hiring evidence, unknowns, and review decisions separate.",
    category: "Research automation",
    promptVersion: "1.3",
    updatedOn: "2026-12-06",
    promptFile: "funded-startup-research-prompt.md",
    links: [
      {
        label: "ChatGPT",
        url: "https://chatgpt.com/",
        note: "Use a mode that can search and open public web pages.",
      },
      {
        label: "Claude",
        url: "https://claude.ai/",
        note: "Use a research or browsing-capable setup.",
      },
      {
        label: "Gemini",
        url: "https://gemini.google.com/",
        note: "Use a mode with public web access.",
      },
      {
        label: "Perplexity",
        url: "https://www.perplexity.ai/",
        note: "Ask it to preserve citations and return the requested JSON.",
      },
    ],
    steps: [
      "Open an AI tool that can search and read public web pages.",
      "Copy the full prompt below and paste it into a new research chat or automation.",
      "Set the optional date, region, run edition, and research mode values if your tool supports variables.",
      "Run the research, then review the cited sources and every needs-review item before using the data.",
      "Configure scheduling and delivery separately in your chosen automation tool; the prompt does not grant database or account access.",
    ],
    tags: ["startups", "funding", "jobs", "research", "automation"],
  },
];

export function getResourceById(id: string) {
  return resources.find((resource) => resource.id === id);
}

export function formatResourceDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}
