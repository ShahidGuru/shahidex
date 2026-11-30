import type { Service } from "./types";

export const services: Service[] = [
  {
    slug: "ai-business-automation",
    title: "AI Business Automation",
    short: "Remove repetitive admin by connecting your tools and letting AI handle the routine steps.",
    icon: "bot",
    pillar: "automation",
    headline: "AI Business Automation for Growing Service Companies",
    seoTitle: "AI Business Automation Services",
    metaDescription:
      "We design AI-powered workflows that remove repetitive admin, connect your tools and keep your team focused on customers. Serving the US, UK, Canada and Australia.",
    problem:
      "Most growing businesses run on copy-and-paste. Enquiries arrive by email, form and phone; someone re-types them into a spreadsheet or CRM; quotes are chased manually; and nobody is quite sure which customer was followed up. The work is simple, but it eats hours every week and mistakes slip through.",
    explanation:
      "We map how work actually moves through your business, then build automations that do the routine steps for you. AI is used where it genuinely helps — reading unstructured emails, summarising calls, classifying requests or drafting replies — while rules handle anything that must be predictable. Every workflow logs what it did, so your team can see and correct it.",
    features: [
      "Process mapping and automation opportunity review",
      "Multi-step workflows built in n8n, Make or Zapier",
      "AI document and email parsing into structured data",
      "Automatic task creation and team notifications",
      "Error handling, retries and execution logs",
      "Human approval steps for anything sensitive",
    ],
    benefits: [
      { title: "Fewer manual hand-offs", text: "Data moves between your tools automatically instead of being re-typed." },
      { title: "Faster response times", text: "New requests are routed and acknowledged within seconds, not hours." },
      { title: "Consistent processes", text: "Every enquiry follows the same steps, so nothing depends on memory." },
      { title: "Visibility", text: "Execution logs show exactly what ran, when, and what failed." },
    ],
    workflows: [
      {
        title: "Inbound enquiry to CRM",
        steps: [
          "Website form or email arrives",
          "AI extracts name, service and urgency",
          "Contact is created or updated in your CRM",
          "Team is notified in Slack or email",
          "Customer receives an acknowledgement",
        ],
      },
      {
        title: "Invoice and document intake",
        steps: [
          "Supplier invoice lands in a shared inbox",
          "AI reads the totals and due date",
          "A draft entry is prepared for review",
          "A team member approves before anything is posted",
        ],
      },
    ],
    integrations: ["n8n", "Make", "Zapier", "OpenAI API", "Google Workspace", "Microsoft 365", "Slack", "Airtable"],
    industries: ["home-services", "consulting-professional-services", "beauty-salons"],
    solutions: ["automated-follow-ups", "client-onboarding"],
    faqs: [
      { q: "Do I need to replace my current software?", a: "Usually not. We start by connecting the tools you already use and only recommend changes where a tool genuinely can't support the process." },
      { q: "Which automation platform do you use?", a: "It depends on your needs and budget. n8n is flexible and can be self-hosted; Make and Zapier are quicker to hand over to non-technical teams. We explain the trade-offs before building." },
      { q: "What happens when an automation fails?", a: "Workflows include error handling and logging. Temporary failures are retried, and persistent ones alert a named person so nothing fails silently." },
    ],
  },
  {
    slug: "ai-chatbot-development",
    title: "AI Chatbot Development",
    short: "Website and messaging chatbots that answer approved questions and capture qualified enquiries.",
    icon: "chat",
    pillar: "chatbots",
    headline: "Custom AI Chatbot Development for Business Websites",
    seoTitle: "AI Chatbot Development Services",
    metaDescription:
      "Custom AI chatbots grounded in your own content. Answer approved questions, qualify visitors and send enquiries to your CRM — with clear hand-off to humans.",
    problem:
      "Visitors arrive outside business hours, ask the same questions repeatedly and leave when they can't find an answer quickly. Generic chat widgets either do nothing useful or confidently make things up.",
    explanation:
      "We build chatbots grounded in content you approve — your services, policies, pricing guidance and FAQs. The assistant answers within those limits, asks sensible qualifying questions, and passes the conversation to your team when it reaches something it shouldn't answer. Conversations and captured enquiries flow into your CRM.",
    features: [
      "Knowledge base built from your approved content",
      "Natural qualifying questions instead of long forms",
      "Lead capture with consent handling",
      "Hand-off to a human by email, chat or callback",
      "Guardrails against off-topic or unsafe answers",
      "Conversation logs with personal data minimised",
    ],
    benefits: [
      { title: "Always available", text: "Visitors get a useful answer at 11pm on a Sunday." },
      { title: "Better-qualified enquiries", text: "Your team receives context, not just a name and email." },
      { title: "Lower repetitive load", text: "Common questions are handled before they reach your inbox." },
      { title: "Controlled answers", text: "The bot only states what you've approved, and says so when it doesn't know." },
    ],
    workflows: [
      {
        title: "Website visitor to booked call",
        steps: [
          "Visitor asks about a service",
          "Assistant answers from approved content",
          "Assistant asks about business type and main problem",
          "Visitor shares contact details with consent",
          "Enquiry is created in the CRM and the team is notified",
        ],
      },
    ],
    integrations: ["OpenAI API", "Website widget", "WhatsApp Business (optional)", "HubSpot", "GoHighLevel", "Supabase"],
    industries: ["home-services", "beauty-salons", "spas-wellness", "consulting-professional-services"],
    solutions: ["ai-customer-support", "ai-lead-qualification"],
    faqs: [
      { q: "Will the chatbot make things up?", a: "We ground it in your approved content and instruct it to say when information is missing. No AI system is perfect, so we also add human hand-off and review conversation samples during launch." },
      { q: "Can it book appointments?", a: "Yes, when connected to a supported calendar or booking tool. Without that connection it collects preferred times and passes them to your team." },
      { q: "Who pays for the AI usage?", a: "AI provider usage is billed separately by the provider (for example OpenAI) unless your package explicitly includes it. We set usage limits to keep costs predictable." },
    ],
  },
  {
    slug: "ai-agent-development",
    title: "AI Agent Development",
    short: "Task-focused AI agents that take approved actions across your tools, with human oversight.",
    icon: "agent",
    pillar: "chatbots",
    headline: "AI Agent Development with Guardrails and Human Oversight",
    seoTitle: "AI Agent Development Services",
    metaDescription:
      "Task-focused AI agents that research, draft and update records across your systems — limited to approved actions, with logging and human approval.",
    problem:
      "Some work is too varied for a fixed workflow: researching a new lead, triaging a support inbox, preparing a proposal draft. These tasks need judgement, so they pile up on your most experienced people.",
    explanation:
      "An AI agent combines a language model with a small set of tools it is allowed to use — for example looking up a CRM record or drafting an email. We define exactly which actions are permitted, which need approval, and what gets logged. Agents are scoped to one job and measured against it.",
    features: [
      "Clearly scoped agent goals and success criteria",
      "Tool permissions limited to approved actions",
      "Approval steps before sending or updating anything important",
      "Full action logging and review",
      "Configurable AI provider and model",
      "Cost and usage limits",
    ],
    benefits: [
      { title: "Reclaim expert time", text: "Agents prepare the groundwork so people focus on decisions." },
      { title: "Safe by design", text: "Agents can't take actions outside the permissions you grant." },
      { title: "Auditable", text: "Every step is recorded for review." },
      { title: "Future-proof", text: "Provider adapters let you switch models as the market changes." },
    ],
    workflows: [
      {
        title: "Lead research assistant",
        steps: [
          "New lead arrives with a company website",
          "Agent summarises the public website",
          "Agent drafts a tailored first reply",
          "Sales rep reviews, edits and sends",
        ],
      },
    ],
    integrations: ["OpenAI API", "n8n", "HubSpot", "GoHighLevel", "Google Workspace", "Slack"],
    industries: ["consulting-professional-services", "home-services"],
    solutions: ["ai-lead-qualification", "ai-customer-support"],
    faqs: [
      { q: "How is an agent different from a chatbot?", a: "A chatbot mainly answers questions. An agent can also take specific actions — like updating a record or drafting a document — within the permissions you define." },
      { q: "Can an agent act without approval?", a: "Only for low-risk actions you explicitly allow. Sending messages to customers, changing financial data or deleting anything should always involve human approval." },
    ],
  },
  {
    slug: "crm-automation",
    title: "CRM Automation",
    short: "A clean pipeline where every lead is captured, assigned and followed up automatically.",
    icon: "crm",
    pillar: "crm",
    headline: "CRM & Sales Automation That Your Team Will Actually Use",
    seoTitle: "CRM Automation Services",
    metaDescription:
      "CRM setup and sales automation: lead capture, assignment, pipeline stages, reminders and follow-ups. HubSpot, GoHighLevel, Zoho and more.",
    problem:
      "Leads arrive from many channels and end up in inboxes, notebooks and spreadsheets. Follow-ups depend on someone remembering, pipeline value is a guess, and good opportunities go cold.",
    explanation:
      "We set up or tidy your CRM around how you actually sell: clear pipeline stages, required fields that matter, automatic lead capture from every channel, assignment rules, reminders and follow-up sequences. Then we train your team so the system stays clean.",
    features: [
      "Pipeline design matched to your sales process",
      "Lead capture from forms, chat, calls and email",
      "Duplicate detection and data hygiene rules",
      "Owner assignment and task reminders",
      "Follow-up sequences that stop when a customer replies",
      "Dashboards for pipeline value and conversion",
    ],
    benefits: [
      { title: "No lost leads", text: "Every enquiry lands in one place with an owner." },
      { title: "Timely follow-up", text: "Reminders and sequences keep conversations moving." },
      { title: "Honest forecasting", text: "Pipeline value is based on real records." },
      { title: "Easier onboarding", text: "New team members follow a documented process." },
    ],
    workflows: [
      {
        title: "Quote follow-up",
        steps: [
          "Deal moves to 'Proposal Sent'",
          "Follow-up task created for day 2",
          "Approved reminder email sent on day 4",
          "Sequence stops automatically if the deal is won, lost or the contact opts out",
        ],
      },
    ],
    integrations: ["HubSpot", "GoHighLevel", "Zoho CRM", "Pipedrive", "n8n", "Zapier"],
    industries: ["home-services", "roofing", "hvac", "consulting-professional-services"],
    solutions: ["automated-follow-ups", "ai-lead-qualification"],
    faqs: [
      { q: "Which CRM should I use?", a: "It depends on team size, budget and how you sell. We'll compare a few options honestly — including staying with what you have." },
      { q: "Can you migrate data from spreadsheets?", a: "Yes. We clean, de-duplicate and map your existing data before importing it." },
    ],
  },
  {
    slug: "gohighlevel-automation",
    title: "GoHighLevel Automation",
    short: "GoHighLevel pipelines, funnels, workflows and messaging set up properly from day one.",
    icon: "ghl",
    pillar: "crm",
    headline: "GoHighLevel Implementation & Workflow Automation",
    seoTitle: "GoHighLevel Automation & Setup",
    metaDescription:
      "GoHighLevel setup, pipelines, workflows, calendars and follow-up automation for service businesses and agencies.",
    problem:
      "GoHighLevel can run your whole front office, but many accounts end up with half-built funnels, conflicting workflows and messages that go out at the wrong time.",
    explanation:
      "We configure GoHighLevel around your customer journey: pipelines, calendars, forms, workflows, messaging templates and reporting. We document every workflow so you know what it does and when it fires, and we respect messaging consent rules in each of your markets.",
    features: [
      "Account and sub-account configuration",
      "Pipelines and opportunity stages",
      "Calendar and booking setup",
      "Workflow automation with clear naming",
      "Missed-call text-back and review requests where consented",
      "Workflow documentation and handover",
    ],
    benefits: [
      { title: "One system", text: "Leads, conversations and bookings in one place." },
      { title: "Clean workflows", text: "No overlapping triggers or duplicate messages." },
      { title: "Compliant messaging", text: "Consent captured and respected per channel." },
      { title: "Documented", text: "Your team can maintain what we build." },
    ],
    workflows: [
      {
        title: "Missed call recovery",
        steps: [
          "Call goes unanswered",
          "Consented caller receives a text offering help",
          "Reply creates an opportunity",
          "Team member is assigned to call back",
        ],
      },
    ],
    integrations: ["GoHighLevel", "Twilio (via GHL)", "Google Calendar", "Stripe", "Zapier", "n8n"],
    industries: ["home-services", "plumbing", "beauty-salons", "spas-wellness"],
    solutions: ["ai-receptionist", "ai-appointment-booking"],
    faqs: [
      { q: "Can you fix an existing GoHighLevel account?", a: "Yes. We audit existing workflows, remove conflicts and rebuild where needed." },
      { q: "Is the GoHighLevel subscription included?", a: "No. Your GoHighLevel subscription and any messaging fees are paid directly to GoHighLevel." },
    ],
  },
  {
    slug: "hubspot-automation",
    title: "HubSpot Automation",
    short: "HubSpot CRM, workflows and reporting configured for a clean, measurable sales process.",
    icon: "hubspot",
    pillar: "crm",
    headline: "HubSpot CRM Setup & Workflow Automation",
    seoTitle: "HubSpot Automation Services",
    metaDescription:
      "HubSpot CRM setup, workflow automation, lead routing, sequences and reporting for growing B2B and service businesses.",
    problem:
      "HubSpot is powerful, but without structure it fills with duplicate contacts, unused properties and workflows nobody remembers creating.",
    explanation:
      "We set up HubSpot properties, pipelines, lead routing, sequences and dashboards that match your sales motion, and connect it to your website, chatbot and other tools. Workflows are named, documented and tested.",
    features: [
      "Property and pipeline design",
      "Lead routing and rotation",
      "Workflows and sequences",
      "Website, form and chatbot integration",
      "Lifecycle stage automation",
      "Sales and marketing dashboards",
    ],
    benefits: [
      { title: "Reliable data", text: "Consistent properties make reports trustworthy." },
      { title: "Faster routing", text: "Leads reach the right person immediately." },
      { title: "Repeatable selling", text: "Sequences keep outreach consistent." },
      { title: "Clear reporting", text: "Dashboards show what's actually working." },
    ],
    workflows: [
      {
        title: "Lifecycle progression",
        steps: [
          "Form submission creates a contact as 'Lead'",
          "Qualifying answers update the lifecycle stage",
          "Qualified contacts are assigned to a rep",
          "A deal and first task are created automatically",
        ],
      },
    ],
    integrations: ["HubSpot", "OpenAI API", "n8n", "Make", "Google Workspace", "Slack"],
    industries: ["consulting-professional-services", "roofing", "hvac"],
    solutions: ["ai-lead-qualification", "automated-follow-ups"],
    faqs: [
      { q: "Do I need a paid HubSpot plan?", a: "Some automation features require paid HubSpot tiers. We'll tell you which features need which plan before you commit." },
    ],
  },
  {
    slug: "business-process-automation",
    title: "Business Process Automation",
    short: "Documented, automated operational processes — from onboarding to reporting.",
    icon: "process",
    pillar: "automation",
    headline: "Business Process Automation for Operations Teams",
    seoTitle: "Business Process Automation Services",
    metaDescription:
      "Map, simplify and automate operational processes: onboarding, approvals, reporting and data entry — with logging and human checkpoints.",
    problem:
      "Operational processes often live in people's heads. When someone is away, onboarding stalls, reports are late and approvals sit in inboxes.",
    explanation:
      "We document each process, remove unnecessary steps, then automate what's left. Approvals, reminders, document generation and reporting run on schedule, with checkpoints where a person needs to decide.",
    features: [
      "Process discovery workshops",
      "Simplification before automation",
      "Approval flows and reminders",
      "Document and report generation",
      "Scheduled data syncs between systems",
      "Process documentation for your team",
    ],
    benefits: [
      { title: "Resilience", text: "Processes keep running when key people are away." },
      { title: "Fewer errors", text: "Automated steps don't skip fields or forget attachments." },
      { title: "Time back", text: "Routine reporting happens without anyone compiling it." },
      { title: "Clarity", text: "Everyone can see where a request is." },
    ],
    workflows: [
      {
        title: "Weekly operations report",
        steps: [
          "Every Monday, data is pulled from CRM and job systems",
          "Key numbers are compiled into a summary",
          "AI drafts a short plain-English commentary",
          "Manager reviews and shares with the team",
        ],
      },
    ],
    integrations: ["n8n", "Make", "Google Sheets", "Airtable", "Microsoft 365", "Slack"],
    industries: ["consulting-professional-services", "electrical-contractors", "home-services"],
    solutions: ["client-onboarding", "automated-follow-ups"],
    faqs: [
      { q: "Where do we start?", a: "With one painful, frequent process. A small win builds confidence and shows where the next opportunity is." },
    ],
  },
  {
    slug: "ai-integration-services",
    title: "AI Integration Services",
    short: "Connect OpenAI and other AI providers to your website, apps and internal tools securely.",
    icon: "plug",
    pillar: "automation",
    headline: "AI Integration Services: OpenAI and Beyond",
    seoTitle: "AI Integration & OpenAI API Services",
    metaDescription:
      "Secure OpenAI API and AI provider integrations for websites, apps and internal tools — with cost controls, logging and provider flexibility.",
    problem:
      "You can see where AI would help inside your product or internal tools, but wiring it in safely — with cost controls, data protection and a fallback when the provider is down — takes specialist work.",
    explanation:
      "We integrate AI models into your existing applications through a server-side service layer. Keys stay on the server, inputs are validated, usage is capped and logged, and an adapter design lets you change providers or models later without rewriting your app.",
    features: [
      "Server-side AI service with secret management",
      "Provider adapter architecture",
      "Prompt design and evaluation",
      "Rate limiting and cost controls",
      "Graceful fallback when the provider is unavailable",
      "Logging with sensitive data minimised",
    ],
    benefits: [
      { title: "Secure", text: "API keys never reach the browser." },
      { title: "Predictable cost", text: "Usage limits stop runaway bills." },
      { title: "Flexible", text: "Swap models or providers as better options appear." },
      { title: "Reliable", text: "Your app keeps working when AI is unavailable." },
    ],
    workflows: [
      {
        title: "Support ticket summarisation",
        steps: [
          "New ticket arrives in your help desk",
          "Server sends the text to the AI service",
          "Summary and suggested category are returned",
          "Agent sees the summary and confirms the category",
        ],
      },
    ],
    integrations: ["OpenAI API", "Next.js", "Node.js", "Supabase", "REST APIs", "Webhooks"],
    industries: ["consulting-professional-services"],
    solutions: ["ai-customer-support"],
    faqs: [
      { q: "Is my data used to train AI models?", a: "That depends on the provider and your account settings. We review the provider's current data-usage terms with you and configure accordingly." },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
