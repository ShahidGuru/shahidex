import type { IconKey } from "./types";

/**
 * REAL client work (permission given by the clients, Dec 2026).
 * Only facts confirmed by the platform records or by Shahid are stated here.
 * No invented metrics: add numbers only when the client confirms them.
 */
export type ClientCaseStudy = {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  client: string;
  platform: string;
  period: string;
  icon: IconKey;
  category: string;
  summary: string;
  challenge: string;
  built: string[];
  stack: string[];
  outcome: string[];
  quote?: { text: string; by: string; source: string };
  related: { href: string; label: string }[];
};

export const clientCaseStudies: ClientCaseStudy[] = [
  {
    slug: "jira-setup-for-a-growing-team",
    title: "Complete Jira setup for a growing team",
    seoTitle: "Jira Setup Case Study: Boards, Automation and Teams",
    metaDescription:
      "How Shahidex set up Jira end to end for Joanne Andrews: projects, boards, workflows, automation rules, teams and permissions. The client came back for a second Jira project.",
    client: "Joanne Andrews",
    platform: "Contra",
    period: "2026",
    icon: "process",
    category: "Project management setup",
    summary:
      "A full Jira build, from the first project to boards, workflows, automation rules and team access. The client returned for a second Jira project.",
    challenge:
      "Joanne's team needed Jira set up end to end, so their work could be planned, assigned and tracked in one place.",
    built: [
      "Jira projects structured around how the team actually works",
      "Boards for planning and tracking the team's work",
      "Workflows with statuses that match each stage of the work",
      "Automation rules to handle routine updates and hand-offs",
      "Teams, roles and permissions so each person sees and does the right things",
      "The remaining settings needed to make the workspace ready for daily use",
    ],
    stack: ["Jira", "Jira Automation", "Atlassian teams and permissions"],
    outcome: [
      "The first project was completed and signed off on Contra.",
      "Joanne hired Shahidex again for a second Jira project, which is in progress.",
    ],
    related: [
      { href: "/services/jira-setup", label: "Jira setup and automation" },
      { href: "/services/workflow-automation", label: "Workflow automation" },
    ],
  },
  {
    slug: "hubspot-integrations",
    title: "HubSpot integrations: domain connection and form-to-CRM",
    seoTitle: "HubSpot Integration Case Study: Domain and Typeform to CRM",
    metaDescription:
      "Three HubSpot projects: connecting a client's domain and website to HubSpot, sending Typeform responses into the CRM, and designing a custom HubSpot input form.",
    client: "Stephanie Smith and other HubSpot clients",
    platform: "Upwork and Guru",
    period: "2024 to 2025",
    icon: "crm",
    category: "CRM integration",
    summary:
      "Three HubSpot jobs for different clients: a domain and website integration, a Typeform to HubSpot connection with email automation, and a custom HubSpot input form.",
    challenge:
      "Each client used HubSpot as their CRM and needed one more piece connected or built: a website domain linked to HubSpot, Typeform answers sent into the CRM, and a custom form for entering data.",
    built: [
      "HubSpot domain integration, connecting the client's domain and website to their HubSpot account (Stephanie Smith, Upwork, March 2024)",
      "A Typeform to HubSpot integration so responses reach the CRM, with CRM and email automation (Upwork, 2024 to 2025)",
      "A custom input form designed in HubSpot CRM (Guru, July 2024)",
    ],
    stack: ["HubSpot", "Typeform", "HubSpot forms", "API integration"],
    outcome: [
      "The domain integration was rated 5.0 on Upwork.",
      "The Typeform integration was rated 4.0 on Upwork.",
      "The custom form job received positive feedback on Guru.",
    ],
    quote: {
      text: "This was my first time using UpWork. Shahid had the exact experience I was looking for.",
      by: "Stephanie Smith",
      source: "Upwork review, HubSpot domain integration, March 2024",
    },
    related: [
      { href: "/integrations/hubspot", label: "HubSpot automation" },
      { href: "/services/typeform-setup", label: "Typeform setup" },
      { href: "/services/crm-integration", label: "CRM integration" },
    ],
  },
  {
    slug: "forms-and-fillable-documents",
    title: "Forms, surveys and fillable documents",
    seoTitle: "Form and Document Automation Case Study: Jotform, PandaDoc, PDFs",
    metaDescription:
      "Jotform questionnaires and surveys, a PandaDoc template, fillable Word and PDF forms and a dynamic Excel pricing form, built for clients on Upwork and Guru.",
    client: "Clients on Upwork and Guru",
    platform: "Upwork and Guru",
    period: "2024 to 2026",
    icon: "clipboard",
    category: "Document and form automation",
    summary:
      "A run of form and document projects: Jotform questionnaires and surveys, a PandaDoc whitepaper template, fillable Word and PDF forms, a PDF built with JavaScript and a dynamic Excel form with prices.",
    challenge:
      "Each client needed a form or document built so information is collected in a structured way and the result is ready to use.",
    built: [
      "A Jotform questionnaire (Upwork, February 2026) and a Jotform survey (Upwork, October 2025)",
      "A PandaDoc whitepaper template (Upwork, December 2025)",
      "A fillable form and an MS Word fillable template (Guru, 2024)",
      "A PDF designed with JavaScript (Guru, July 2025)",
      "A dynamic Excel form that works out prices (Guru, 2024)",
      "Google Forms for collecting speaker details (Guru, March 2024)",
    ],
    stack: ["Jotform", "PandaDoc", "Fillable PDF", "Microsoft Word", "Excel", "Google Forms"],
    outcome: [
      "The Jotform questionnaire was rated 5.0, and the client endorsed it as Committed to Quality, Clear Communicator and Accountable for Outcomes.",
      "The Jotform survey and the PandaDoc template were each rated 5.0 on Upwork.",
    ],
    related: [
      { href: "/services/jotform-setup", label: "Jotform setup" },
      { href: "/services/pandadoc-setup", label: "PandaDoc setup" },
      { href: "/services/fillable-pdf-forms", label: "Fillable PDF forms" },
      { href: "/services/document-form-automation", label: "Document and form automation" },
    ],
  },
];

export const getClientCaseStudy = (slug: string) => clientCaseStudies.find((c) => c.slug === slug);
