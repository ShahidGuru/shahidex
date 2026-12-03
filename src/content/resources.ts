import type { IconKey } from "./types";

/**
 * Knowledge Centre topics. Each topic ties articles to the service it supports and the
 * customer problems it answers. One hub page (/resources) instead of thin category pages:
 * most topics have only a few articles so far — split into sub-pages once a topic has 6+.
 */
export type ResourceTopic = {
  id: string;
  title: string;
  icon: IconKey;
  intro: string;
  service: { slug: string; label: string };
  problems: string[];
  articles: string[]; // article slugs (only published ones are shown)
};

export const resourceTopics: ResourceTopic[] = [
  {
    id: "ai-automation",
    title: "AI automation",
    icon: "bot",
    intro: "What AI automation is, where it pays off for small businesses, and what it costs.",
    service: { slug: "ai-automation", label: "AI Automation Services" },
    problems: ["Repetitive admin", "Manual data entry", "Not sure what to automate first"],
    articles: ["ai-automation-for-small-business", "what-does-an-ai-automation-agency-do", "what-to-automate-first", "ai-automation-cost", "future-of-business-automation", "business-automation-roi", "ai-automation-pricing-models", "business-process-automation-guide", "automate-customer-onboarding", "automate-invoice-processing", "ai-automation-healthcare-practices", "ai-automation-home-services", "ai-automation-real-estate", "is-ai-automation-worth-it", "types-of-ai-automation-services", "best-ai-automation-agencies", "questions-to-ask-ai-automation-company", "ai-automation-consultant-vs-agency", "automation-consultation-what-to-expect", "build-vs-buy-automation", "workflow-automation-accounting-firms", "ecommerce-customer-support-automation", "what-is-ai-automation", "business-tasks-you-can-automate", "secure-business-data-ai-automation", "workflow-automation-vs-business-process-automation", "automate-business-reporting", "reduce-manual-data-entry", "ai-automation-examples"],
  },
  {
    id: "workflow-automation",
    title: "Workflow automation & tools",
    icon: "process",
    intro: "How workflows are built from triggers and actions, and how n8n, Zapier, Make and Power Automate compare.",
    service: { slug: "workflow-automation", label: "Workflow Automation" },
    problems: ["Disconnected business apps", "Processes that depend on reminders"],
    articles: ["what-is-workflow-automation", "n8n-vs-zapier", "make-vs-zapier", "n8n-vs-make-vs-zapier", "automate-workflows-with-n8n", "monitor-maintain-automation", "n8n-vs-make", "best-workflow-automation-tools", "power-automate-use-cases", "when-to-hire-workflow-automation-agency", "webhooks-explained", "api-integration-explained", "connect-openai-business-apps", "zapier-automation-examples", "make-automation-examples", "automate-business-emails", "design-reliable-ai-workflow", "workflow-automation-examples"],
  },
  {
    id: "ai-chatbots",
    title: "AI chatbots",
    icon: "chat",
    intro: "How business chatbots work, how to design the handoff to a human, and what they cost to build and run.",
    service: { slug: "ai-chatbot-development", label: "AI Chatbot Development" },
    problems: ["Slow response to enquiries", "Same questions every day", "Out-of-hours leads"],
    articles: ["ai-chatbot-for-business", "ai-chatbot-development-cost", "improve-customer-engagement-with-ai", "ai-chatbot-vs-ai-receptionist", "ai-chatbots-lead-generation-qualification", "ai-chatbot-vs-live-chat", "ai-chatbot-for-law-firms", "custom-vs-ready-made-chatbot", "add-ai-chatbot-to-website", "train-ai-chatbot-on-business-knowledge", "measure-ai-chatbot-performance", "ai-chatbot-errors", "ai-chatbot-use-cases", "build-custom-ai-chatbot-openai"],
  },
  {
    id: "ai-receptionists",
    title: "AI receptionists & booking",
    icon: "phone",
    intro: "Answering every call, booking appointments by phone and choosing between AI and human receptionists.",
    service: { slug: "ai-receptionist", label: "AI Receptionist" },
    problems: ["Missed calls", "Manual appointment booking", "No-shows"],
    articles: ["what-is-an-ai-receptionist", "ai-receptionist-for-small-business", "automate-appointment-booking-with-ai", "virtual-receptionist-vs-ai-receptionist", "ai-receptionist-salons-clinics", "reduce-no-shows-automation", "connect-booking-with-crm"],
  },
  {
    id: "crm-automation",
    title: "CRM automation & integrations",
    icon: "crm",
    intro: "Keeping a CRM accurate automatically, following up every lead and connecting your other tools.",
    service: { slug: "crm-automation", label: "CRM Automation" },
    problems: ["Slow lead follow-up", "Poor CRM adoption", "Inconsistent sales process"],
    articles: ["what-is-crm-automation", "automated-lead-follow-up-guide", "crm-pipeline-stages-service-business", "top-crm-integrations-small-business", "speed-to-lead", "crm-integration-guide", "automate-sales-pipeline", "lead-capture-automation", "ai-vs-manual-lead-qualification", "crm-automation-strategies", "automate-lead-generation", "automated-sales-funnel", "crm-automation-marketing-agencies", "choose-crm-automation-consultant", "automate-review-requests", "crm-automation-vs-marketing-automation", "connect-hubspot-other-apps", "integrate-gohighlevel", "crm-automation-mistakes", "connect-website-forms-to-crm", "lead-management-system-small-business", "connect-ai-chatbot-to-crm", "automate-sales-appointment-scheduling"],
  },
  {
    id: "ai-agents",
    title: "AI agents",
    icon: "agent",
    intro: "What AI agents are, how they differ from chatbots and workflows, and where human approval matters.",
    service: { slug: "ai-agent-development", label: "AI Agent Development" },
    problems: ["Multi-step tasks across several tools", "Research and triage work"],
    articles: ["what-are-ai-agents", "ai-agent-use-cases", "build-ai-customer-support-agent", "ai-agent-development-cost", "ai-agents-sales-lead-qualification", "ai-agents-vs-chatbots", "add-human-approval-to-ai-workflows", "build-custom-ai-agent", "connect-ai-agents-business-apps"],
  },
];
