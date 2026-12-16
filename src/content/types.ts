export type IconKey =
  | "bot" | "chat" | "agent" | "crm" | "ghl" | "hubspot" | "process" | "plug"
  | "home" | "wrench" | "thermo" | "roof" | "bolt" | "scissors" | "spa" | "briefcase"
  | "phone" | "calendar" | "filter" | "repeat" | "headset" | "clipboard"
  | "tooth" | "law" | "building" | "sparkle" | "car" | "shield"
  | "code" | "search" | "cart" | "school";

export type FAQ = { q: string; a: string };

export type Workflow = { title: string; steps: string[] };

export type Service = {
  slug: string;
  title: string;
  short: string;
  icon: IconKey;
  headline: string;
  seoTitle: string;
  metaDescription: string;
  problem: string;
  explanation: string;
  features: string[];
  benefits: { title: string; text: string }[];
  workflows: Workflow[];
  integrations: string[];
  industries: string[]; // industry slugs
  solutions: string[]; // solution slugs
  faqs: FAQ[];
  /** Direct 40–80 word answer shown near the top (AEO). */
  answer?: FAQ;
  pillar: "automation" | "chatbots" | "crm" | "web" | "software" | "education";
  /** "Is it right for you?" — who it suits, what we need to start, honest limits. */
  fit?: { suitableFor: string[]; requirements: string[]; limitations: string[] };
  /** Optional free template that matches this service. */
  freeTemplate?: { href: string; title: string; text: string };
};

export type Insight = { stat: string; source: string; url: string };

export type Industry = {
  slug: string;
  name: string;
  /** A real, sourced statistic that shows the size of the problem. */
  insight: Insight;
  short: string;
  icon: IconKey;
  intro: string;
  problems: { title: string; text: string }[];
  workflows: Workflow[];
  integrations: string[];
  services: string[];
  solutions: string[];
  faqs: FAQ[];
};

export type Solution = {
  slug: string;
  answer?: FAQ;
  faqs?: FAQ[];
  name: string;
  short: string;
  icon: IconKey;
  intro: string;
  how: string[];
  capabilities: string[];
  limitations: string[];
  humanHandoff: string[];
  services: string[];
  industries: string[];
};
