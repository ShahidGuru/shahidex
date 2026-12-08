import type { FAQ, IconKey, Workflow } from "./types";

/**
 * Platforms Shahidex implements. Shahidex is an independent agency — NOT an official partner,
 * reseller or certified provider of any vendor below unless `partnerStatus` is set with evidence.
 */
export type Integration = {
  slug: string;
  name: string;
  kind: "automation" | "crm" | "ai";
  icon: IconKey;
  short: string;
  seoTitle: string;
  metaDescription: string;
  answer: FAQ;
  goodFit: string[];
  notFit: string[];
  build: string[];
  workflows: Workflow[];
  services: string[];
  solutions: string[];
  faqs: FAQ[];
  officialUrl: string;
  /** Only set with verifiable evidence (e.g. partner directory URL). */
  partnerStatus?: { label: string; evidenceUrl: string };
};

const independent: FAQ = {
  q: "Are you an official partner?",
  a: "No. Shahidex is an independent automation agency. We implement and maintain this platform for clients, but we are not an official partner, reseller or certified provider unless stated otherwise on this page.",
};

export const integrations: Integration[] = [
  {
    slug: "n8n", name: "n8n", kind: "automation", icon: "process",
    short: "Flexible, AI-ready workflow automation that can be self-hosted — built and maintained for you.",
    seoTitle: "n8n Automation Services & Workflow Development",
    metaDescription: "n8n automation services: we design, build, host and maintain n8n workflows and AI agents with error handling, logging and documentation.",
    answer: { q: "What is n8n used for?", a: "n8n is a workflow automation platform used to connect apps, move data and run multi-step processes, including AI steps such as classification or drafting. It can run in n8n's cloud or be self-hosted, and it charges per workflow execution rather than per step, which suits complex or high-volume automations." },
    goodFit: ["Complex, branching workflows", "AI agents and LLM steps", "High volumes where per-task pricing gets expensive", "Data that must stay on your own infrastructure"],
    notFit: ["Teams with no one to own hosting or updates (unless we maintain it)", "Very simple two-step automations where Zapier is quicker"],
    build: ["Workflow design and build", "Self-hosted or n8n Cloud set-up", "Error workflows, retries and alerting", "AI agent nodes with guardrails", "Credential and secret management", "Monitoring and maintenance"],
    workflows: [{ title: "AI enquiry triage in n8n", steps: ["Webhook receives a form or email", "AI node classifies service, urgency and intent", "Contact is upserted in the CRM", "Owner is notified; errors route to an error workflow"] }],
    services: ["workflow-automation", "ai-agent-development", "ai-automation"], solutions: ["automated-lead-follow-up", "document-processing"],
    faqs: [
      { q: "Is n8n free?", a: "n8n offers a self-hosted Community Edition and paid cloud and enterprise plans. Self-hosting still has server and maintenance costs. Check n8n's official pricing page for current plans." },
      { q: "Cloud or self-hosted?", a: "Cloud is simpler to run; self-hosting gives you more control over data and cost at volume but needs updates, backups and monitoring. We'll recommend one based on your situation." },
      independent,
    ],
    officialUrl: "https://n8n.io",
  },
  {
    slug: "zapier", name: "Zapier", kind: "automation", icon: "bolt",
    short: "Quick-to-launch automations across thousands of apps, set up cleanly and kept under control.",
    seoTitle: "Zapier Automation Services & Expert Setup",
    metaDescription: "Zapier automation services: clean Zap design, multi-step workflows, error handling and cost control for small businesses.",
    answer: { q: "What is Zapier used for?", a: "Zapier connects business apps so that an event in one (such as a new form entry) automatically triggers actions in others (such as creating a CRM contact and sending a notification). It is known for its very large app directory and ease of use, and it bills by tasks — each successful action step counts." },
    goodFit: ["Non-technical teams who will maintain automations", "Apps that only have a Zapier connector", "Low-to-moderate task volumes"],
    notFit: ["High-volume workflows where task costs grow quickly", "Very complex branching logic"],
    build: ["Zap design and naming conventions", "Multi-step Zaps with paths and filters", "Webhooks for unsupported apps", "Task-usage review and cost optimisation", "Documentation and handover"],
    workflows: [{ title: "Form to CRM with Zapier", steps: ["New website form entry", "Filter out spam and test entries", "Create or update CRM contact", "Send Slack alert and acknowledgement email"] }],
    services: ["workflow-automation"], solutions: ["email-automation", "automated-lead-follow-up"],
    faqs: [{ q: "When should we move off Zapier?", a: "Consider Make or n8n when task usage drives costs up or when you need complex logic or self-hosting. We can migrate and compare costs first." }, independent],
    officialUrl: "https://zapier.com",
  },
  {
    slug: "make", name: "Make", kind: "automation", icon: "repeat",
    short: "Visual, cost-efficient scenarios for multi-step automations with complex logic.",
    seoTitle: "Make.com Automation Services & Scenarios",
    metaDescription: "Make.com automation services: visual scenario design, routers, error handlers and cost-efficient multi-step automations.",
    answer: { q: "What is Make (formerly Integromat)?", a: "Make is a visual automation platform where you build 'scenarios' that connect apps, transform data and branch logic on a canvas. It uses a credit-based billing model and is often more economical than Zapier for multi-step, higher-volume automations, with a moderate learning curve." },
    goodFit: ["Multi-step automations with routers and data transformation", "Moderate-to-high volumes on a budget", "Teams comfortable with a visual builder"],
    notFit: ["Workflows that must be self-hosted", "Teams wanting the simplest possible tool"],
    build: ["Scenario design with routers and filters", "Error handlers and break/resume", "Data stores and iterators", "Credit-usage optimisation", "Documentation"],
    workflows: [{ title: "Order processing scenario", steps: ["New order webhook", "Router splits by product type", "Accounting draft and fulfilment task created", "Customer receives a tailored confirmation"] }],
    services: ["workflow-automation"], solutions: ["invoice-processing", "crm-data-synchronisation"],
    faqs: [{ q: "Is Make cheaper than Zapier?", a: "Often, for multi-step workflows at volume, but it depends on your scenarios. Check both vendors' current pricing; we can model your actual usage." }, independent],
    officialUrl: "https://www.make.com",
  },
  {
    slug: "power-automate", name: "Microsoft Power Automate", kind: "automation", icon: "process",
    short: "Automation inside Microsoft 365 — Outlook, Teams, SharePoint, Excel and beyond.",
    seoTitle: "Power Automate Consulting Services for Microsoft 365",
    metaDescription: "Power Automate consulting for businesses on Microsoft 365: cloud flows, approvals, SharePoint and Teams automation with governance.",
    answer: { q: "What is Microsoft Power Automate?", a: "Power Automate is Microsoft's workflow automation service. It builds 'flows' that automate tasks across Microsoft 365 apps such as Outlook, Teams, SharePoint and Excel, plus many third-party services, and includes approvals and desktop automation. Licensing depends on your Microsoft plan and the connectors used." },
    goodFit: ["Businesses standardised on Microsoft 365", "Approval workflows in Teams or Outlook", "SharePoint document processes"],
    notFit: ["Mostly Google Workspace businesses", "Workflows heavy on premium connectors without suitable licences"],
    build: ["Cloud flows and approvals", "SharePoint and Teams automation", "Licence and connector review", "Environment and governance set-up"],
    workflows: [{ title: "Invoice approval in Teams", steps: ["Invoice saved to SharePoint", "Details extracted and checked", "Approval card posted to Teams", "Decision logged and finance notified"] }],
    services: ["workflow-automation", "business-process-automation"], solutions: ["invoice-processing", "document-processing"],
    faqs: [{ q: "Is Power Automate included in Microsoft 365?", a: "Many Microsoft 365 plans include Power Automate for standard connectors; premium connectors and some features need additional licences. Check Microsoft's current licensing guide." }, independent],
    officialUrl: "https://www.microsoft.com/power-platform/products/power-automate",
  },
  {
    slug: "openai", name: "OpenAI", kind: "ai", icon: "bot",
    short: "Secure OpenAI API integrations for chatbots, document processing and AI agents.",
    seoTitle: "OpenAI Integration & ChatGPT API Development",
    metaDescription: "OpenAI API integration services: custom chatbots, AI agents and document processing with server-side keys, cost limits and guardrails.",
    answer: { q: "How do businesses use the OpenAI API?", a: "Businesses use the OpenAI API to add language-model capabilities to their own software and workflows — answering questions from a knowledge base, classifying and summarising messages, extracting data from documents and powering AI agents. Calls are made server-side with your API key, and usage is billed per token." },
    goodFit: ["Custom chatbots and assistants", "Email and ticket classification", "Document data extraction", "AI agents with tool use"],
    notFit: ["Decisions that must be fully deterministic", "Processing data you are not permitted to share with a third-party processor"],
    build: ["Server-side API integration", "Prompt and evaluation design", "Retrieval over your documents", "Usage limits and cost monitoring", "Provider fallback"],
    workflows: [{ title: "Knowledge-base chatbot", steps: ["Visitor asks a question", "Relevant approved content is retrieved", "Model drafts a grounded answer", "Low-confidence questions go to a human"] }],
    services: ["ai-chatbot-development", "ai-agent-development", "api-integration"], solutions: ["customer-support-automation", "document-processing"],
    faqs: [{ q: "Does OpenAI train on our API data?", a: "OpenAI's published API data-usage policy should be checked at the time of building; we review the current terms with you and configure retention settings accordingly." }, independent],
    officialUrl: "https://platform.openai.com",
  },
  {
    slug: "hubspot", name: "HubSpot", kind: "crm", icon: "hubspot",
    short: "HubSpot workflows, pipelines, integrations and reporting set up for how you actually sell.",
    seoTitle: "HubSpot Automation & Integration Services",
    metaDescription: "HubSpot automation services: workflows, lead routing, pipelines, integrations and reporting for small and medium businesses.",
    answer: { q: "What can you automate in HubSpot?", a: "HubSpot can automate lead capture, owner assignment, follow-up emails and tasks, deal-stage updates, ticket routing and reporting. Workflow features depend on your HubSpot hub and tier, and HubSpot can be connected to other tools through its app marketplace, automation platforms or its API." },
    goodFit: ["Teams using or choosing HubSpot", "Inbound-led sales and marketing", "Businesses needing CRM + marketing in one platform"],
    notFit: ["Very price-sensitive teams needing advanced automation on free tiers"],
    build: ["Lead routing and owner assignment", "Follow-up sequences and tasks", "Pipelines and deal automation", "Integrations via marketplace, n8n or API", "Dashboards and reports"],
    workflows: [{ title: "HubSpot lead routing", steps: ["Form submission creates a contact", "Workflow scores and tags the lead", "Owner is assigned by territory or round-robin", "Task and notification created"] }],
    services: ["crm-automation", "crm-integration"], solutions: ["sales-pipeline-automation", "automated-lead-follow-up"],
    faqs: [{ q: "Do we need a paid HubSpot plan?", a: "Basic CRM features are free, but most workflow automation requires a paid tier. We'll tell you which tier your use case needs before you upgrade." }, independent],
    officialUrl: "https://www.hubspot.com",
  },
  {
    slug: "gohighlevel", name: "GoHighLevel", kind: "crm", icon: "ghl",
    short: "GoHighLevel pipelines, calendars, workflows and messaging configured properly from day one.",
    seoTitle: "GoHighLevel Automation & CRM Setup Services",
    metaDescription: "GoHighLevel automation services: pipelines, calendars, workflows, missed-call text-back and follow-up sequences for service businesses and agencies.",
    answer: { q: "What is GoHighLevel used for?", a: "GoHighLevel (HighLevel) is an all-in-one CRM and marketing platform popular with agencies and local service businesses. It combines contacts, pipelines, calendars, SMS and email, funnels and workflow automation, and supports sub-accounts and white-labelling for agencies." },
    goodFit: ["Local service businesses wanting CRM, SMS and booking in one tool", "Agencies managing multiple client accounts"],
    notFit: ["Complex enterprise sales processes", "Teams needing deep accounting integrations without middleware"],
    build: ["Pipelines and opportunity stages", "Calendar and booking set-up", "Missed-call text-back and follow-ups", "Workflow QA and naming standards", "Webhooks and API integrations"],
    workflows: [{ title: "Missed-call text-back", steps: ["Call goes unanswered", "Caller receives an SMS within a minute", "Reply creates a conversation and opportunity", "Team member is assigned to follow up"] }],
    services: ["crm-automation", "ai-receptionist"], solutions: ["automated-lead-follow-up", "appointment-booking-automation"],
    faqs: [{ q: "Can you fix an existing GoHighLevel set-up?", a: "Yes. We audit workflows, triggers and pipelines, remove duplicates and conflicting automations, and document what remains." }, independent],
    officialUrl: "https://www.gohighlevel.com",
  },
  {
    slug: "zoho-crm", name: "Zoho CRM", kind: "crm", icon: "crm",
    short: "Zoho CRM workflows, blueprints and integrations for growing businesses.",
    seoTitle: "Zoho CRM Automation & Integration Services",
    metaDescription: "Zoho CRM automation services: workflow rules, blueprints, assignment rules and integrations with your website, email and accounting tools.",
    answer: { q: "What can be automated in Zoho CRM?", a: "Zoho CRM supports workflow rules, assignment rules, blueprints for guided processes, scheduled actions and functions. It can automate lead assignment, follow-up tasks, emails and stage updates, and integrate with Zoho apps and third-party tools via its API." },
    goodFit: ["Businesses using other Zoho apps", "Cost-conscious teams wanting configurable CRM"],
    notFit: ["Teams wanting an all-in-one SMS/marketing tool for local services"],
    build: ["Workflow and assignment rules", "Blueprints for guided processes", "Deluge functions where needed", "Website and accounting integrations"],
    workflows: [{ title: "Zoho lead assignment", steps: ["Web-to-lead form submission", "Assignment rule allocates owner", "Follow-up task and email sent", "Stale leads trigger a reminder"] }],
    services: ["crm-automation", "crm-integration"], solutions: ["sales-pipeline-automation", "crm-data-synchronisation"],
    faqs: [{ q: "Which Zoho CRM edition do we need?", a: "Automation limits vary by edition. We'll check your requirements against Zoho's current edition comparison before you buy." }, independent],
    officialUrl: "https://www.zoho.com/crm/",
  },
  {
    slug: "salesforce", name: "Salesforce", kind: "crm", icon: "crm",
    short: "Practical Salesforce Flow automation and integrations for small and mid-sized teams.",
    seoTitle: "Salesforce Flow Automation Services",
    metaDescription: "Salesforce automation services for small and mid-sized teams: Flow automation, lead routing, integrations and clean data.",
    answer: { q: "How is automation done in Salesforce?", a: "Salesforce automation is primarily built with Flow, which can update records, route leads, create tasks, send notifications and call external systems. Integrations use Salesforce's APIs or middleware. Available features depend on your Salesforce edition." },
    goodFit: ["Teams already on Salesforce needing practical automations", "Integrating Salesforce with websites, forms and AI tools"],
    notFit: ["Large enterprise programmes needing a certified Salesforce consulting partner"],
    build: ["Flow automation", "Lead and case routing", "Integrations via API or middleware", "Data clean-up and validation rules"],
    workflows: [{ title: "Lead-to-opportunity flow", steps: ["Lead created from web form", "Flow enriches and assigns it", "Qualification task created", "Converted lead opens an opportunity with next steps"] }],
    services: ["crm-automation", "crm-integration"], solutions: ["sales-pipeline-automation", "lead-qualification"],
    faqs: [{ q: "Are you a Salesforce consulting partner?", a: "No. We are an independent agency suitable for focused automation and integration work. For large, multi-cloud programmes, a certified Salesforce partner may be more appropriate." }],
    officialUrl: "https://www.salesforce.com",
  },
  {
    slug: "pipedrive", name: "Pipedrive", kind: "crm", icon: "filter",
    short: "Pipedrive automations and integrations that keep every deal moving.",
    seoTitle: "Pipedrive Automation & Integration Services",
    metaDescription: "Pipedrive automation services: deal automations, activity reminders, lead routing and integrations with forms, email and accounting.",
    answer: { q: "What can you automate in Pipedrive?", a: "Pipedrive's workflow automation can create activities, move deals, update fields and send emails based on triggers, and its marketplace and API connect it to forms, email, calendars and accounting tools. Automation limits depend on your Pipedrive plan." },
    goodFit: ["Sales-led small teams who live in their pipeline", "Simple, visual deal management"],
    notFit: ["Heavy marketing automation needs without add-ons"],
    build: ["Deal and activity automations", "Lead routing", "Integrations via marketplace, n8n or API", "Reporting"],
    workflows: [{ title: "Stalled deal reminder", steps: ["Deal sits in a stage too long", "Owner gets an activity and email reminder", "Manager is alerted if still stalled", "Reason captured when deal is lost"] }],
    services: ["crm-automation", "crm-integration"], solutions: ["sales-pipeline-automation", "automated-lead-follow-up"],
    faqs: [independent],
    officialUrl: "https://www.pipedrive.com",
  },
];

export const getIntegration = (slug: string) => integrations.find((i) => i.slug === slug);
