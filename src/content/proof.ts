/**
 * Real client proof. Reviews are copied word for word from the platforms
 * (collected 16 Dec 2026). Clients have agreed to their names being shown.
 * Do not edit review wording; update counts only from the live profiles.
 */

export type PlatformKey = "peopleperhour" | "guru" | "upwork";

export const platforms: Record<PlatformKey, { name: string; url: string }> = {
  peopleperhour: {
    name: "PeoplePerHour",
    url: "https://www.peopleperhour.com/freelancer/writing-translation/shahid-iqbal-ai-automation-expert-make-com-zzqaanjj",
  },
  guru: { name: "Guru", url: "https://www.guru.com/freelancers/shahid-solutions/reviews" },
  upwork: { name: "Upwork", url: "https://www.upwork.com/freelancers/~01c5819082961915a8" },
};

/** Numbers a visitor can check on the linked profile. */
export const proofStats = [
  { value: "4.8★", label: "from 17 reviews", platform: "peopleperhour" as const },
  { value: "26", label: "completed jobs", platform: "upwork" as const },
  { value: "63", label: "client ratings, 100% positive", platform: "guru" as const },
];

export type Review = {
  quote: string;
  name: string;
  location?: string;
  project: string;
  service: string;
  platform: PlatformKey;
  date: string; // month and year the review was left
};

export const reviews: Review[] = [
  {
    quote: "Very efficient set up, we completed the task much faster than expected.",
    name: "Tina S.",
    location: "Ashford, UK",
    project: "Project planning and setup in Asana",
    service: "Workflow setup",
    platform: "peopleperhour",
    date: "Oct 2024",
  },
  {
    quote: "Shahid talked us through Triggers, Rules and Reporting in Asana.",
    name: "Becky W.",
    location: "Newham, UK",
    project: "Project planning and setup in Asana",
    service: "Workflow automation",
    platform: "peopleperhour",
    date: "Oct 2025",
  },
  {
    quote: "Shahid did an excellent job and I would work with him again.",
    name: "Denzel M.",
    location: "Woking, UK",
    project: "CRM customization and workflow automation",
    service: "CRM automation",
    platform: "peopleperhour",
    date: "Jun 2025",
  },
  {
    quote:
      "Shahid did an exceptional job for me working under a ridiculously tight timeline. Not sure I could have gotten our proposal in by the cutoff time without him. He delivered what he said he could deliver by the time/day agreed to deliver. I highly recommend Shahid Solutions for anyone needing assistance in his area of expertise.",
    name: "Larry",
    project: "Government proposal, delivered on a tight deadline",
    service: "Proposal support",
    platform: "guru",
    date: "Nov 2025",
  },
  {
    quote: "Good quality, prompt and responsive work. Will definitely hire again.",
    name: "Eugene Rosov",
    project: "Four short AI videos with HeyGen",
    service: "AI video",
    platform: "guru",
    date: "Nov 2025",
  },
  {
    quote: "Great job and good service.",
    name: "Grant S.",
    location: "City of London, UK",
    project: "monday.com, Monday CRM, ClickUp, Jira and Asana",
    service: "CRM and project setup",
    platform: "peopleperhour",
    date: "Feb 2025",
  },
];
