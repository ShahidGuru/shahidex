import type { Article } from "./types";

/**
 * Editorial upgrades for the 6 legacy starter posts (seo/ai-search/outstanding-issues.md #7).
 * Adds the elements every new article has: direct answer, key takeaways, FAQs, references,
 * related articles and links to live pages. Body links point only to pages that are already public;
 * `related` may list scheduled articles — the article view filters it to published ones.
 */
type Upgrade = Partial<Article> & { appendBody?: Article["body"] };

export const legacyUpgrades: Record<string, Upgrade> = {
  "what-to-automate-first": {
    seoTitle: "What to Automate First in a Small Business",
    metaDescription: "How to pick your first automation: four signals (frequency, clear rules, pain, easy to check), the best first candidates, and what to leave for later.",
    updated: "2026-12-03",
    primaryKeyword: "what to automate first",
    intent: "Informational",
    solutions: ["automated-lead-follow-up", "appointment-booking-automation"],
    related: ["ai-automation-for-small-business", "business-automation-roi", "business-tasks-you-can-automate", "is-ai-automation-worth-it"],
    answer: {
      q: "What should a small business automate first?",
      a: "Automate a task first if it happens many times a week, follows rules you could write on one page, frustrates the team, and is easy to check. For most service businesses that means enquiry handling: getting every lead into one place, sending an instant acknowledgement and creating a follow-up task with an owner. Leave rare, judgement-heavy or disputed processes until they're documented and simplified.",
    },
    keyTakeaways: [
      "Look for frequency, clear rules, pain and easy verification.",
      "Enquiry handling is the usual best first project.",
      "Don't automate a process nobody agrees on.",
      "Log every run and keep approvals on customer-facing or financial steps.",
    ],
    faqs: [
      { q: "How do I choose between several candidate processes?", a: "Estimate hours saved per month (or leads recovered) for each, and start with the one that pays back fastest and is easiest to check." },
      { q: "How long does a first automation take?", a: "A focused single workflow typically takes a few days to two weeks including testing." },
      { q: "Do I need AI for my first automation?", a: "Often not. Many great first projects are simple rule-based workflows; add AI where input is unstructured, like emails or documents." },
    ],
    references: [
      { title: "Harvard Business Review — The Short Life of Online Sales Leads (2011)", url: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads", accessed: "2026-12-03" },
    ],
    appendBody: [
      { h2: "Estimate the payback" },
      { p: "Before you build, estimate time saved per month and the cost of the automation. Our guides to [AI automation costs](/blog/ai-automation-cost) and [15 practical ways small businesses use AI automation](/blog/ai-automation-for-small-business) will help you size it, and the [automation ROI calculator](/resources/automation-roi-calculator) does the arithmetic." },
    ],
  },
  "ai-chatbot-vs-ai-receptionist": {
    metaDescription: "AI chatbot vs AI receptionist: what each handles, how to choose based on where your enquiries come from, and the limitations to plan for.",
    updated: "2026-12-03",
    primaryKeyword: "ai chatbot vs ai receptionist",
    intent: "Commercial",
    solutions: ["appointment-booking-automation", "lead-qualification"],
    related: ["what-is-an-ai-receptionist", "ai-chatbot-for-business", "ai-chatbot-vs-live-chat", "virtual-receptionist-vs-ai-receptionist"],
    answer: {
      q: "Should I choose an AI chatbot or an AI receptionist?",
      a: "Choose an AI chatbot if most enquiries come through your website — it answers questions, qualifies leads and collects details in text. Choose an AI receptionist if you lose business to missed phone calls — it answers calls, books appointments and routes urgent issues. If both channels matter, start with the one where you lose the most enquiries, then add the other.",
    },
    keyTakeaways: [
      "Chatbots handle website and messaging; AI receptionists handle calls.",
      "Start with the channel where you lose the most enquiries.",
      "Both need approved content and a clear handoff to a person.",
      "Voice systems must follow call-recording and disclosure rules.",
    ],
    faqs: [
      { q: "Can one system do both?", a: "Some platforms cover chat and voice, but they're usually configured separately. What matters is that both share the same knowledge, calendar and CRM." },
      { q: "Which is cheaper?", a: "Website chatbots are usually cheaper to run. AI receptionists add telephony and voice costs but can recover high-value missed calls." },
      { q: "Do I have to tell callers it's AI?", a: "Being upfront is good practice, and recording and disclosure rules vary by country and some US states — check the rules where you operate." },
    ],
    references: [
      { title: "Gartner — 87% of customers say companies using GenAI for service must provide access to a human agent (Aug 2026)", url: "https://www.gartner.com/en/newsroom/press-releases/2026-08-04-gartner-survey-finds-87-percent-of-customers-say-companies-using-genai-for-customer-service-must-provide-access-to-a-human-agent0", accessed: "2026-12-03" },
    ],
    appendBody: [
      { h2: "Go deeper" },
      { p: "Read [what an AI receptionist is](/blog/what-is-an-ai-receptionist), [AI chatbots for business](/blog/ai-chatbot-for-business) and [virtual vs AI receptionists](/blog/virtual-receptionist-vs-ai-receptionist), or explore our [AI receptionist](/services/ai-receptionist) and [AI chatbot development](/services/ai-chatbot-development) services." },
    ],
  },
  "crm-pipeline-stages-service-business": {
    seoTitle: "CRM Pipeline Stages for a Service Business",
    metaDescription: "A simple CRM pipeline template for service businesses: seven stages, exit criteria for each, which transitions to automate, and why lost reasons matter.",
    updated: "2026-12-03",
    primaryKeyword: "crm pipeline stages",
    intent: "Informational",
    solutions: ["sales-pipeline-automation"],
    related: ["what-is-crm-automation", "automate-sales-pipeline", "crm-automation-strategies", "lead-management-system-small-business"],
    answer: {
      q: "What pipeline stages should a service business use?",
      a: "A simple, effective pipeline for a service business is: New Enquiry, Contacted, Qualified, Discovery Booked, Proposal Sent, Negotiation, and Won/Lost. Write clear exit criteria for each stage, automate predictable transitions such as task creation and proposal reminders, keep judgement calls like 'qualified' with people, and always record a lost reason.",
    },
    keyTakeaways: [
      "Five to seven stages are enough for most service businesses.",
      "Every stage needs written exit criteria.",
      "Automate predictable moves; keep judgement with people.",
      "Lost reasons show what to fix next.",
    ],
    faqs: [
      { q: "Should every service have its own pipeline?", a: "Only if the sales process is genuinely different. Otherwise use one pipeline with a 'service' property." },
      { q: "Which stage changes can be automated?", a: "Booking a call can move a deal to Discovery Booked; sending a proposal can move it to Proposal Sent; signing can move it to Won." },
      { q: "How often should we review the pipeline?", a: "Weekly for active deals; quarterly for the stage design itself." },
    ],
    references: [
      { title: "HubSpot Knowledge Base — Create and edit deal pipelines", url: "https://knowledge.hubspot.com/object-settings/set-up-and-customize-pipelines", accessed: "2026-12-03" },
    ],
    appendBody: [
      { h2: "Next step: automate it" },
      { p: "Once stages are defined, add the automations around them — see [what CRM automation is](/blog/what-is-crm-automation) and our guide to [automated lead follow-up](/blog/automated-lead-follow-up-guide). Our [CRM automation service](/services/crm-automation) sets this up in your CRM." },
    ],
  },
  "top-crm-integrations-small-business": {
    seoTitle: "Top CRM Integrations for Small Businesses",
    metaDescription: "The CRM integrations that matter most for small businesses — website forms and chat, booking, email, phone and SMS, accounting — and how to choose.",
    updated: "2026-12-03",
    primaryKeyword: "crm integrations small business",
    intent: "Commercial",
    solutions: ["crm-data-synchronisation"],
    related: ["crm-integration-guide", "connect-website-forms-to-crm", "connect-booking-with-crm", "what-is-crm-automation"],
    answer: {
      q: "Which CRM integrations matter most for a small business?",
      a: "The most valuable CRM integrations for small businesses are website forms and chat (so every enquiry lands in the CRM), calendar and booking tools, two-way email sync, phone and SMS (call logs and missed-call alerts), and accounting or invoicing. Start with whichever removes the most manual copying — usually website forms — and check what your CRM connects natively before adding an automation platform.",
    },
    keyTakeaways: [
      "Website forms and chat are the most important integration.",
      "Booking and email sync give the team full context.",
      "Accounting links show revenue by lead source.",
      "Check native options before adding Zapier, Make or n8n.",
    ],
    faqs: [
      { q: "Do I need a developer for CRM integrations?", a: "Not for native integrations or simple automation-platform workflows. Custom or high-volume two-way syncs benefit from a specialist." },
      { q: "How do I avoid duplicate contacts?", a: "Match on email, search before creating records, and clean existing data before connecting new sources." },
      { q: "Can SMS be used for marketing?", a: "Only with consent for that channel. Appointment reminders and transactional texts have different rules from marketing messages." },
    ],
    references: [
      { title: "HubSpot Developers — API overview", url: "https://developers.hubspot.com/docs/api/overview", accessed: "2026-12-03" },
    ],
    appendBody: [
      { h2: "Related guides" },
      { p: "Compare tools in [n8n vs Zapier](/blog/n8n-vs-zapier), and see how integrations power [CRM automation](/blog/what-is-crm-automation). Our [CRM integration service](/services/crm-integration) connects your CRM to the tools you already use." },
    ],
  },
  "improve-customer-engagement-with-ai": {
    seoTitle: "5 Ways to Improve Customer Engagement With AI",
    metaDescription: "Five practical, low-risk ways to use AI for faster, more relevant customer engagement — instant answers, qualification, summaries, follow-ups and routing.",
    updated: "2026-12-03",
    primaryKeyword: "improve customer engagement with ai",
    intent: "Informational",
    solutions: ["customer-support-automation", "lead-qualification"],
    related: ["ai-chatbot-for-business", "automated-lead-follow-up-guide", "speed-to-lead", "ai-chatbot-vs-live-chat"],
    answer: {
      q: "How can AI improve customer engagement?",
      a: "AI improves customer engagement by answering common questions instantly from approved content, qualifying enquiries with a few natural questions, summarising conversations so staff pick up context quickly, drafting personalised follow-ups for a person to review, and routing requests by type and urgency. Tell customers when they're talking to AI and always make it easy to reach a person.",
    },
    keyTakeaways: [
      "Speed and relevance drive engagement — AI helps with both.",
      "Ground AI answers in your approved content.",
      "Keep a person reviewing quotes and sensitive replies.",
      "Always offer an easy route to a human.",
    ],
    faqs: [
      { q: "Will customers mind talking to AI?", a: "Most care about getting help quickly, but they want a person available. In a 2026 Gartner survey, 87% said companies using generative AI for service must provide access to a human agent." },
      { q: "What's the easiest place to start?", a: "Instant answers to common questions on your website, then lead qualification." },
      { q: "How do I keep quality high?", a: "Review a sample of conversations weekly and update the content the AI relies on." },
    ],
    references: [
      { title: "Gartner — 87% of customers say companies using GenAI for service must provide access to a human agent (Aug 2026)", url: "https://www.gartner.com/en/newsroom/press-releases/2026-08-04-gartner-survey-finds-87-percent-of-customers-say-companies-using-genai-for-customer-service-must-provide-access-to-a-human-agent0", accessed: "2026-12-03" },
    ],
    appendBody: [
      { h2: "Go further" },
      { p: "See [AI chatbots for business](/blog/ai-chatbot-for-business), [automated lead follow-up](/blog/automated-lead-follow-up-guide) and [what an AI receptionist is](/blog/what-is-an-ai-receptionist)." },
    ],
  },
  "future-of-business-automation": {
    seoTitle: "The Future of Business Automation for SMBs",
    metaDescription: "Where business automation is heading for small businesses — AI-assisted workflows, narrowly scoped agents, connected tools — and how to prepare.",
    updated: "2026-12-03",
    primaryKeyword: "future of business automation",
    intent: "Informational",
    solutions: ["automated-lead-follow-up", "document-processing"],
    related: ["what-are-ai-agents", "ai-automation-for-small-business", "what-is-ai-automation", "ai-agent-use-cases"],
    answer: {
      q: "What is the future of business automation for small businesses?",
      a: "Business automation is moving from rigid if-then rules to AI-assisted workflows that can read messages, extract details and draft responses, with people approving important decisions. AI agents with narrow permissions are becoming practical, and connected tools are often favoured over all-in-one platforms. The fundamentals stay the same: simplify first, log everything, respect privacy rules and measure results.",
    },
    keyTakeaways: [
      "AI expands automation to unstructured work like emails and documents.",
      "Agents work best with narrow jobs and approval steps.",
      "Clean data and documented processes make every new tool easier.",
      "Adoption among small firms is still early — there's room to get ahead.",
    ],
    faqs: [
      { q: "How many businesses use AI today?", a: "U.S. Census Bureau survey data put national AI use at about 19.8% of firms as of May 2026, with use among firms under 20 employees not changing significantly over the previous five months." },
      { q: "Should I wait for the technology to mature?", a: "You don't need to chase every tool, but starting with one well-defined workflow builds the data and processes you'll need later." },
      { q: "Will AI agents replace workflows?", a: "Not entirely. Fixed workflows remain cheaper and more predictable for repetitive steps; agents add value where tasks vary case by case." },
    ],
    references: [
      { title: "U.S. Census Bureau — Large firms with at least 20 employees biggest AI users (May 2026)", url: "https://census.gov/library/stories/2026/05/ai-use-businesses.html", accessed: "2026-12-03" },
      { title: "Anthropic — Building effective agents", url: "https://www.anthropic.com/engineering/building-effective-agents", accessed: "2026-12-03" },
    ],
    appendBody: [
      { h2: "Start today" },
      { p: "Read [what AI agents are](/blog/what-are-ai-agents) and [15 practical ways small businesses use AI automation](/blog/ai-automation-for-small-business), or ask [what an AI automation agency does](/blog/what-does-an-ai-automation-agency-do)." },
    ],
  },
};
