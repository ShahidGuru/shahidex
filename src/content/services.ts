import type { Service } from "./types";
import { softwareServices } from "./services-software";
import { educationServices } from "./services-education";

const coreServices: Service[] = [
  {
    slug: "ai-automation",
    title: "AI Automation Services",
    short: "Remove repetitive admin by connecting your tools and letting AI handle the routine steps.",
    icon: "bot",
    pillar: "automation",
    headline: "AI Automation Services for Growing Businesses",
    seoTitle: "AI Automation Services for Small Businesses",
    metaDescription:
      "We design AI-powered workflows that remove repetitive admin, connect your tools and keep your team focused on customers. Serving clients worldwide.",
    answer: {
      q: "What is AI automation?",
      a: "AI automation combines workflow automation with AI models so software can handle routine business tasks that involve unstructured information \u2014 reading emails, classifying requests, extracting data from documents or drafting replies \u2014 and then act on it in your existing tools, with rules and human approval steps keeping the results predictable.",
    },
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
    industries: ["home-services", "law-firms", "insurance-agencies"],
    solutions: ["automated-lead-follow-up", "customer-onboarding"],
    fit: {
      suitableFor: ["Teams spending hours a week copying data between tools", "Businesses with frequent, repeatable requests (enquiries, orders, documents)", "Owners who want routine work handled without hiring for admin"],
      requirements: ["A walkthrough of the process you want automated", "Admin or API access to the tools involved (CRM, email, forms, accounting)", "A named person to approve the workflow and handle exceptions"],
      limitations: ["AI can misread unusual inputs, so sensitive steps keep a human approval", "Tools without an API may need a workaround or manual step", "Automation can't fix a process nobody has agreed on — we map it first"],
    },
    faqs: [
      { q: "Do I need to replace my current software?", a: "Usually not. We start by connecting the tools you already use and only recommend changes where a tool genuinely can't support the process." },
      { q: "Which automation platform do you use?", a: "It depends on your needs and budget. n8n is flexible and can be self-hosted; Make and Zapier are quicker to hand over to non-technical teams. We explain the trade-offs before building." },
      { q: "What happens when an automation fails?", a: "Workflows include error handling and logging. Temporary failures are retried, and persistent ones alert a named person so nothing fails silently." },
      { q: "What can Shahidex automate?", a: "Lead capture and follow-up, enquiry routing, document and invoice intake, CRM updates, reminders, reporting and data sync between apps — anything frequent and rule-based, with AI handling reading, classifying or drafting." },
      { q: "What are the limitations of AI automation?", a: "AI can make mistakes with unusual or ambiguous inputs, so we keep humans approving anything sensitive, log every run and alert a person when something fails. Some legacy tools without APIs can't be fully automated." },
    ],
  },
  {
    slug: "ai-chatbot-development",
    title: "AI Chatbot Development",
    short: "Website and messaging chatbots that answer approved questions and capture qualified enquiries.",
    icon: "chat",
    pillar: "chatbots",
    headline: "Custom AI Chatbot Development for Business Websites",
    seoTitle: "AI Chatbot Development Services for Business",
    metaDescription:
      "Custom AI chatbots grounded in your own content. Answer approved questions, qualify visitors and send enquiries to your CRM — with clear hand-off to humans.",
    answer: {
      q: "What is a custom AI chatbot?",
      a: "A custom AI chatbot is a chat assistant built around your own business content, rules and systems. Unlike a generic widget, it answers from your approved knowledge, follows your escalation rules and connects to your CRM, calendar or help desk, so it can capture leads, book appointments and resolve common questions on your website or messaging channels.",
    },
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
    industries: ["dental-practices", "med-spas", "real-estate", "law-firms"],
    solutions: ["customer-support-automation", "lead-qualification"],
    fit: {
      suitableFor: ["Businesses answering the same questions by chat, email or phone every day", "Sites getting enquiries outside office hours", "Teams that want leads captured and qualified before a call"],
      requirements: ["Your approved content: services, prices, policies, FAQs", "Access to the CRM, calendar or helpdesk it should connect to", "Handoff rules: who takes over, when, and during which hours"],
      limitations: ["It only knows what you give it; out-of-date content means out-of-date answers", "It shouldn't give legal, medical or financial advice or negotiate prices", "Complex complaints are better handed to a person"],
    },
    faqs: [
      { q: "Will the chatbot make things up?", a: "We ground it in your approved content and instruct it to say when information is missing. No AI system is perfect, so we also add human hand-off and review conversation samples during launch." },
      { q: "Can it book appointments?", a: "Yes, when connected to a supported calendar or booking tool. Without that connection it collects preferred times and passes them to your team." },
      { q: "Who pays for the AI usage?", a: "AI provider usage is billed separately by the provider (for example OpenAI) unless your package explicitly includes it. We set usage limits to keep costs predictable." },
      { q: "Can the chatbot use my business documents?", a: "Yes. We prepare your approved documents, pages and FAQs as its knowledge source, and instruct it to answer only from them and to say when it doesn't know." },
      { q: "Can it transfer the conversation to a person?", a: "Yes. It hands over on request, after repeated unclear questions, or for sensitive topics — via live chat in hours or a callback request out of hours — passing the full transcript so customers don't repeat themselves." },
      { q: "Can it connect to my CRM and qualify leads?", a: "Yes. It can ask your qualification questions and create or update contacts in CRMs such as HubSpot, GoHighLevel, Zoho or Pipedrive, then alert your team by email or WhatsApp." },
      { q: "How are chatbot answers kept up to date?", a: "We review conversation logs during the tuning period and update its content when your prices, services or policies change. You can also send us changes at any time." },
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
    answer: {
      q: "What is an AI agent?",
      a: "An AI agent is software that uses a language model to work towards a goal by deciding which steps to take and which tools to use \u2014 for example looking up a record, drafting a reply and updating your CRM. Business agents should operate with limited permissions, logging and human approval for any action with real consequences.",
    },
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
    industries: ["real-estate", "insurance-agencies", "law-firms"],
    solutions: ["lead-qualification", "customer-support-automation"],
    fit: {
      suitableFor: ["Businesses with multi-step tasks that need judgement across several tools", "Teams wanting research, triage or data-gathering done automatically", "Processes where a simple rule-based workflow isn't enough"],
      requirements: ["A clearly defined task and what a good result looks like", "Access to the tools and data the agent may use", "Rules for what the agent may do alone and what needs approval"],
      limitations: ["Agents can take wrong actions, so permissions are narrow and risky steps need approval", "Costs are less predictable than simple workflows", "Not every task needs an agent — we'll say when a workflow is better"],
    },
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
    seoTitle: "CRM Automation Services: HubSpot, GHL & More",
    metaDescription:
      "CRM setup and sales automation: lead capture, assignment, pipeline stages, reminders and follow-ups. HubSpot, GoHighLevel, Zoho and more.",
    answer: {
      q: "What is CRM automation?",
      a: "CRM automation is the use of software and workflows to handle repetitive customer relationship tasks, such as capturing leads, assigning owners, sending follow-up messages, updating pipeline stages and reminding customers about appointments. It helps businesses respond faster and manage every customer interaction consistently with less manual work.",
    },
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
    industries: ["real-estate", "insurance-agencies", "home-services", "med-spas"],
    solutions: ["automated-lead-follow-up", "lead-qualification"],
    fit: {
      suitableFor: ["Businesses with leads slipping through without follow-up", "Teams whose CRM is out of date because updates are manual", "Owners who need reliable pipeline reports"],
      requirements: ["Admin access to your CRM (or a decision on which CRM to use)", "Your current pipeline stages and who owns each lead type", "Examples of the emails or messages you send today"],
      limitations: ["Automation follows your rules — unclear stages produce unclear results", "Some CRM plans limit workflows; we check your tier first", "Messy data may need a clean-up before automating"],
    },
    faqs: [
      { q: "Which CRM should I use?", a: "It depends on team size, budget and how you sell. We'll compare a few options honestly — including staying with what you have." },
      { q: "Can you migrate data from spreadsheets?", a: "Yes. We clean, de-duplicate and map your existing data before importing it." },
      { q: "Which CRM platforms can you automate?", a: "HubSpot, GoHighLevel, Zoho CRM, Salesforce, Pipedrive and ActiveCampaign, among others. We work within what your current plan supports before recommending any change." },
      { q: "Can you automate lead assignment and follow-ups?", a: "Yes — round-robin, territory or service-based assignment, plus follow-up sequences that stop automatically when the lead replies or books." },
      { q: "Can you clean and organise our CRM data?", a: "Yes. We de-duplicate contacts, standardise fields and sources, and set rules so data stays tidy after launch." },
      { q: "What do you need from us to start?", a: "CRM admin access, your pipeline stages, who owns which leads, and examples of the messages you send today. A discovery call covers the rest." },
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
    answer: {
      q: "What is business process automation?",
      a: "Business process automation (BPA) is the redesign and automation of an end-to-end business process \u2014 such as client onboarding, order handling or invoice approval \u2014 across the people, systems and documents involved. It goes beyond automating single tasks: it removes unnecessary steps first, then automates what remains, with clear ownership and monitoring.",
    },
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
    industries: ["law-firms", "insurance-agencies", "auto-repair"],
    solutions: ["customer-onboarding", "automated-lead-follow-up"],
    faqs: [
      { q: "Where do we start?", a: "With one painful, frequent process. A small win builds confidence and shows where the next opportunity is." },
    ],
  },
  {
    slug: "api-integration",
    title: "API & AI Integration",
    short: "Connect OpenAI and other AI providers to your website, apps and internal tools securely.",
    icon: "plug",
    pillar: "automation",
    headline: "API, Webhook & AI Integration Services",
    seoTitle: "API Integration & Webhook Services",
    metaDescription:
      "Secure OpenAI API and AI provider integrations for websites, apps and internal tools — with cost controls, logging and provider flexibility.",
    answer: {
      q: "What is API integration?",
      a: "API integration connects two or more software applications through their application programming interfaces, so they can exchange data and trigger actions automatically. Webhooks are a common companion: one app sends an instant message to another when an event happens, such as a new order or a completed booking.",
    },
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
    industries: ["law-firms", "auto-repair", "dental-practices"],
    solutions: ["customer-support-automation"],
    faqs: [
      { q: "Is my data used to train AI models?", a: "That depends on the provider and your account settings. We review the provider's current data-usage terms with you and configure accordingly." },
    ],
  },
  {
    slug: "workflow-automation",
    title: "Workflow Automation",
    short: "Connect your apps so data, tasks and notifications move on their own — built in n8n, Make, Zapier or Power Automate.",
    icon: "process",
    pillar: "automation",
    headline: "Workflow Automation Services for Small and Medium Businesses",
    seoTitle: "Workflow Automation Services: n8n, Make, Zapier",
    metaDescription:
      "Workflow automation services that connect your apps with n8n, Make, Zapier or Power Automate — with error handling, logging and documentation.",
    answer: {
      q: "What is workflow automation?",
      a: "Workflow automation uses software to move information and tasks between your business apps automatically. When something happens — a form is submitted, an invoice arrives, a deal changes stage — the workflow runs the next steps for you, such as updating your CRM, notifying a person and sending a confirmation, without anyone copying data by hand.",
    },
    problem:
      "Your team spends hours moving the same information between the same tools: form to spreadsheet, spreadsheet to CRM, CRM to email. Each hand-off is a chance for delay or error, and nobody can see where a request is stuck.",
    explanation:
      "We document how the work flows today, simplify it, and then automate the repeatable steps on the platform that suits your volume, budget and team. Every workflow has error handling, a named owner and written documentation, so it keeps working after we hand it over.",
    features: [
      "Process mapping and simplification before automation",
      "Builds in n8n, Make, Zapier or Microsoft Power Automate",
      "Webhooks and API calls for apps without native connectors",
      "Error workflows, retries and alerting",
      "Execution logging and run history",
      "Handover documentation and training",
    ],
    benefits: [
      { title: "Hours back each week", text: "Routine copy-and-paste work disappears from your team's day." },
      { title: "Fewer errors", text: "Data is moved exactly the same way every time." },
      { title: "Right platform, right cost", text: "We pick the tool on volume and skills, not habit — and explain why." },
      { title: "No silent failures", text: "Failed runs alert a named person instead of disappearing." },
    ],
    workflows: [
      {
        title: "New customer set-up",
        steps: ["Deal marked as won in the CRM", "Client folder and project are created", "Welcome email and intake form are sent", "Team channel is notified with the client summary"],
      },
      {
        title: "Weekly owner report",
        steps: ["Every Monday at 7am the workflow runs", "Leads, bookings and revenue are pulled from your tools", "Figures are compared with last week", "A short summary lands in your inbox"],
      },
    ],
    integrations: ["n8n", "Make", "Zapier", "Microsoft Power Automate", "Google Workspace", "Microsoft 365", "Slack", "Airtable", "Webhooks"],
    industries: ["accounting-firms", "marketing-agencies", "ecommerce"],
    solutions: ["email-automation", "customer-onboarding", "crm-data-synchronisation"],
    fit: {
      suitableFor: ["Businesses running the same multi-step process every day or week", "Teams using several apps that don't talk to each other", "Owners who want processes to run without reminders"],
      requirements: ["A list of the steps as they happen today (we can map this with you)", "Access to the apps involved", "A person to approve the workflow and receive failure alerts"],
      limitations: ["Workflows depend on the apps' APIs; vendor changes can require updates", "Rare, judgement-heavy cases are better left manual", "Usage-based platform fees (tasks, credits or executions) grow with volume"],
    },
    faqs: [
      { q: "Which workflow automation tool is best?", a: "There is no single best tool. Zapier is quickest for non-technical teams, Make is usually cheaper at higher volumes, n8n suits complex or AI-heavy workflows and can be self-hosted, and Power Automate fits businesses already on Microsoft 365. We recommend one after looking at your volume and team." },
      { q: "Do I own the workflows you build?", a: "Yes. Workflows are built in accounts you own, and we hand over documentation and access." },
      { q: "How long does a workflow take to build?", a: "A single focused workflow typically takes days rather than weeks; multi-system projects take longer. We give a timeline after scoping." },
      { q: "Is workflow automation the same as business process automation?", a: "Workflow automation handles a sequence of tasks; business process automation looks at the whole end-to-end process, often across several workflows and teams." },
      { q: "Can workflows use AI?", a: "Yes. AI steps can read emails or documents, classify requests, summarise or draft text inside a workflow, while rules handle the predictable parts." },
      { q: "How are errors handled and monitored?", a: "Every workflow has retries for temporary failures, execution logs, and alerts to a named person when something keeps failing — so nothing fails silently." },
      { q: "Can a person approve automated actions?", a: "Yes. We add approval steps — for example a draft invoice or email waits for a click before it is sent." },
    ],
  },
  {
    slug: "ai-receptionist",
    title: "AI Receptionist",
    short: "Answer calls and chats 24/7, collect details, book appointments and escalate urgent requests to your team.",
    icon: "phone",
    pillar: "chatbots",
    headline: "AI Receptionist Services for Small Businesses",
    seoTitle: "AI Receptionist for Small Businesses",
    metaDescription:
      "A custom AI receptionist that answers calls and chats 24/7, books appointments, captures enquiries in your CRM and hands urgent calls to your team.",
    answer: {
      q: "What is an AI receptionist?",
      a: "An AI receptionist is software that answers your business phone line or website chat using conversational AI. It greets callers, answers questions you have approved, collects their details, books appointments into your calendar and passes urgent or complex calls to a person — so enquiries are handled even when your team is busy or closed.",
    },
    problem:
      "Calls arrive while your team is with customers, on a job or closed for the day. Many callers won't leave a voicemail — they simply try the next business. Hiring extra front-desk cover for evenings and lunch peaks is expensive.",
    explanation:
      "We configure an AI receptionist around your approved script and knowledge, connect it to your calendar and CRM, and design clear escalation rules. It can run on your existing number via call forwarding or on a new number, and every call is logged with a summary for your team.",
    features: [
      "Natural voice and chat answering on your number or website",
      "Approved-answer knowledge base for your services, hours and policies",
      "Appointment booking into Google, Outlook or your booking tool",
      "Urgency detection with live transfer or instant alerts",
      "Call summaries and enquiry records in your CRM",
      "After-hours, overflow and lunch-time modes",
    ],
    benefits: [
      { title: "Fewer missed enquiries", text: "Every call and chat gets an answer, day or night." },
      { title: "Lower cost than extra cover", text: "Handle overflow and after-hours without hiring." },
      { title: "Consistent answers", text: "It only says what you have approved." },
      { title: "Your team stays in control", text: "Urgent and sensitive calls go straight to a person." },
    ],
    workflows: [
      {
        title: "After-hours new enquiry",
        steps: ["Caller rings after closing time", "AI receptionist greets them and answers approved questions", "It collects name, number, need and urgency", "It books a slot or schedules a callback", "The enquiry and call summary appear in your CRM"],
      },
      {
        title: "Urgent call escalation",
        steps: ["Caller mentions an emergency keyword", "The assistant confirms the urgency", "The call is transferred or the on-call person is texted", "The incident is logged for follow-up"],
      },
    ],
    integrations: ["Twilio", "OpenAI API", "Google Calendar", "Microsoft Outlook", "Calendly", "HubSpot", "GoHighLevel", "Slack"],
    industries: ["dental-practices", "law-firms", "home-services", "auto-repair", "med-spas"],
    solutions: ["appointment-booking-automation", "lead-qualification", "customer-support-automation"],
    fit: {
      suitableFor: ["Businesses that miss calls during jobs, appointments or after hours", "Practices and trades booking appointments by phone", "Teams wanting urgent calls escalated reliably"],
      requirements: ["Your phone setup (we usually forward your existing number)", "Approved answers for common questions and your booking rules", "Urgent-call rules and who receives transfers"],
      limitations: ["Callers should be told they're speaking with an AI assistant", "It mustn't give medical, legal or emergency advice beyond your approved script", "Very noisy lines or strong accents can reduce accuracy"],
    },
    faqs: [
      { q: "How much does an AI receptionist cost?", a: "There are two parts: our one-off setup and the monthly running cost of telephony and AI usage, which depends on call volume. Off-the-shelf AI receptionist subscriptions commonly advertise plans from tens to a few hundred US dollars a month; a custom build costs more upfront but is tailored to your workflow and integrations. See our pricing page for current starting points." },
      { q: "Will callers know they're speaking to AI?", a: "We recommend telling callers they are speaking with an AI assistant. In some places disclosure and call-recording consent are legal requirements, so we configure this for your location." },
      { q: "Can it use my existing phone number?", a: "Usually yes — through call forwarding (for example, unanswered or after-hours calls) or by porting the number to a telephony provider." },
      { q: "What is the difference between an AI receptionist and a virtual receptionist?", a: "A virtual receptionist is traditionally a remote human answering service. An AI receptionist is software that answers instantly and can handle many calls at once, with humans available for escalation. Many businesses combine both." },
    ],
  },
  {
    slug: "crm-integration",
    title: "CRM Integration",
    short: "Connect your CRM to your website, booking, accounting, phone and AI tools so customer data stays in sync.",
    icon: "plug",
    pillar: "crm",
    headline: "CRM Integration Services: Connect HubSpot, GoHighLevel, Zoho, Salesforce and More",
    seoTitle: "CRM Integration Services",
    metaDescription:
      "CRM integration services that sync your website forms, booking tools, accounting software and AI assistants with HubSpot, GoHighLevel, Zoho, Salesforce or Pipedrive.",
    answer: {
      q: "What is CRM integration?",
      a: "CRM integration connects your customer relationship management system to the other tools your business uses — website forms, booking software, email, phone, accounting and AI assistants — so customer records, activities and deals update automatically in one place instead of being copied by hand.",
    },
    problem:
      "Your CRM only shows part of the picture. Bookings live in one tool, invoices in another and website enquiries in an inbox, so the team re-types data, records conflict and reports can't be trusted.",
    explanation:
      "We map which system owns each piece of data, then connect them using native integrations, an automation platform or a custom API integration. We handle field mapping, de-duplication and sync direction, and we test with real-world edge cases before going live.",
    features: [
      "Data-ownership and field-mapping design",
      "Website form, chat and booking tool connections",
      "Accounting and invoicing sync (e.g. QuickBooks, Xero)",
      "One-way and two-way sync with conflict rules",
      "Duplicate detection and data clean-up",
      "CRM migration from spreadsheets or another CRM",
    ],
    benefits: [
      { title: "One source of truth", text: "Everyone works from the same up-to-date customer record." },
      { title: "Reliable reporting", text: "Pipeline and revenue reports reflect reality." },
      { title: "Less admin", text: "No more re-typing between systems." },
      { title: "Cleaner data", text: "Duplicates and mismatched fields are prevented at the source." },
    ],
    workflows: [
      {
        title: "Website enquiry to CRM deal",
        steps: ["Visitor submits a form with UTM source captured", "Contact is matched or created — no duplicates", "A deal is opened in the right pipeline stage", "Owner is assigned and notified"],
      },
      {
        title: "Won deal to accounting",
        steps: ["Deal is marked as won", "Customer is created or matched in accounting", "Draft invoice is prepared for review", "Payment status syncs back to the CRM"],
      },
    ],
    integrations: ["HubSpot", "GoHighLevel", "Zoho CRM", "Salesforce", "Pipedrive", "QuickBooks", "Xero", "Calendly", "n8n", "Make", "Zapier"],
    industries: ["real-estate", "insurance-agencies", "marketing-agencies", "accounting-firms"],
    solutions: ["crm-data-synchronisation", "automated-lead-follow-up", "sales-pipeline-automation"],
    faqs: [
      { q: "Which CRMs do you integrate?", a: "We regularly work with HubSpot, GoHighLevel, Zoho CRM, Salesforce and Pipedrive, and can integrate most CRMs that provide an API or webhooks. We are an independent agency, not an official partner of these vendors." },
      { q: "Native integration, automation platform or custom API?", a: "We use a native integration when it does the job, an automation platform such as n8n, Make or Zapier when you need flexibility, and a custom API integration when volume, security or complexity requires it." },
      { q: "Can you migrate our data into a new CRM?", a: "Yes. We export, clean, de-duplicate and map your data, run a test import and only then migrate fully." },
    ],
  },
  {
    slug: "follow-up-boss-automation",
    title: "Follow Up Boss Setup & Automation",
    short: "Lead routing, Automations, smart lists and Zapier or Make connections for real estate teams on Follow Up Boss.",
    icon: "home",
    pillar: "crm",
    headline: "Follow Up Boss Setup and Automation for Real Estate Teams",
    seoTitle: "Follow Up Boss Setup & Automation Services",
    metaDescription:
      "Follow Up Boss setup and automation for real estate teams: lead routing, ponds, Automations, smart lists and Zapier or Make connections to your other tools. Projects from $249.",
    answer: {
      q: "What does a Follow Up Boss setup and automation project include?",
      a: "We set up how new leads are routed to agents or ponds, build Automations that start follow-up and reassign leads that go cold, create stages and smart lists your agents work from each day, and connect Follow Up Boss to lead sources and tools it does not link to natively, using Zapier, Make or the Follow Up Boss API. Projects start at $249.",
    },
    problem:
      "Leads arrive from Zillow, your website, Facebook and open houses, but they are not routed the same way every time. Some sit unclaimed, follow-up depends on each agent remembering, and nobody trusts the stages enough to report on them.",
    explanation:
      "We start by mapping where your leads come from and who should get them. Then we set up lead flow rules and ponds, build Automations for follow-up and reassignment, and connect any missing sources through Zapier, Make or the API. Everything is built in your own account and tested with sample leads before your team uses it.",
    features: [
      "Lead flow rules: which source goes to which agent, group or pond",
      "Ponds and reassignment when a lead is not contacted in time",
      "Automations for follow-up emails, tasks, stage changes and notes",
      "Stages, tags and smart lists your agents work from each day",
      "Zapier or Make links to forms, Facebook lead ads, calendars and Google Sheets",
      "Custom connections through the Follow Up Boss API where no app exists",
      "Clean-up of duplicate contacts and messy stages before go-live",
    ],
    benefits: [
      { title: "No unclaimed leads", text: "Every new lead has an owner and a next step from the moment it arrives." },
      { title: "Consistent follow-up", text: "Automations start the same follow-up for every lead, not only when an agent remembers." },
      { title: "Fewer copied details", text: "Leads from forms and ad platforms arrive in Follow Up Boss without retyping." },
      { title: "Reports you can trust", text: "Clear stages and smart lists show what is really in the pipeline." },
    ],
    workflows: [
      {
        title: "Website and portal leads to the right agent",
        steps: ["A lead comes in from Zillow, your website or a Facebook lead ad", "Lead flow assigns it to an agent, a group or a pond", "An Automation starts the follow-up plan", "If nobody makes contact in time, the lead is reassigned"],
      },
      {
        title: "Form or open-house sign-in to Follow Up Boss",
        steps: ["A visitor completes a Jotform, Google Form or sign-in sheet", "Zapier or Make creates or updates the contact, without duplicates", "Tags and the source are set for reporting", "The agent gets a task to call within the hour"],
      },
    ],
    integrations: ["Follow Up Boss", "Zapier", "Make", "Follow Up Boss API", "Zillow", "Facebook Lead Ads", "Jotform", "Google Sheets", "Calendly"],
    industries: ["real-estate"],
    solutions: ["automated-lead-follow-up", "lead-qualification", "crm-data-synchronisation"],
    freeTemplate: { href: "/resources/real-estate-lead-tracker", title: "Free real estate lead tracker", text: "Not on Follow Up Boss yet? Track leads, follow-ups and commission in Google Sheets or Excel." },
    fit: {
      suitableFor: ["Real estate teams and brokerages already paying for Follow Up Boss", "Teams with leads from several sources and more than one agent", "Agents who want follow-up to start without manual steps"],
      requirements: ["Owner or admin access to your Follow Up Boss account", "A list of your lead sources and who should receive each one", "A Zapier or Make account if we connect outside tools", "One person to approve the test setup"],
      limitations: [
        "Follow Up Boss Automations do not decide who gets a brand-new lead. That is set on the Lead Flow page, which we configure as part of the project.",
        "Some features and API limits depend on your Follow Up Boss plan and settings.",
        "Contacts created through some Zapier actions do not start your follow-up plans, so we choose the right action for each source and test it.",
        "We are an independent specialist, not a Follow Up Boss partner. Software subscriptions are billed to you by each provider.",
      ],
    },
    faqs: [
      { q: "Can you set up lead routing in Follow Up Boss?", a: "Yes. We configure lead flow rules for each source, so new leads go to the right agent, group or pond, and we add Automations that reassign leads nobody has contacted in time." },
      { q: "Do I need Zapier or Make?", a: "Only if you want to connect a tool that Follow Up Boss does not link to natively, such as a form builder or Google Sheets. Many lead sources already connect directly, and we use those first." },
      { q: "Can you work with Automations 2.0?", a: "Yes. We build in whichever version your account uses and keep your existing action plans or automations working when we make changes." },
      { q: "Will you change our existing setup?", a: "Only what we agree in the scope. We review your current lead flow, stages and automations first, then propose the changes before making them." },
      { q: "Who owns the setup?", a: "You do. Everything is built inside your own Follow Up Boss, Zapier or Make accounts, and we hand over notes and a short video." },
    ],
  },
  {
    slug: "document-form-automation",
    title: "Document & Form Automation",
    short: "Jotform and Typeform forms that fill PDFs and contracts, send them for signature and save them in your CRM.",
    icon: "clipboard",
    pillar: "automation",
    headline: "Document and Form Automation Services",
    seoTitle: "Document & Form Automation Services",
    metaDescription:
      "Connect Jotform or Typeform to DocuSign, PandaDoc, PDFs and your CRM. Forms, contracts and records filled in automatically. Projects from $49.",
    answer: {
      q: "What is document and form automation?",
      a: "Document and form automation takes the details from an online form, places them in a PDF or contract, sends it for signature and saves the result in your CRM or cloud folder. It usually connects a form tool such as Jotform with DocuSign or PandaDoc. Projects start at $49 and simple ones take a few days.",
    },
    problem:
      "Many teams still email a PDF, wait for a scan, retype the answers and chase the signature. Details get lost, mistakes creep in and new clients wait.",
    explanation:
      "Your client fills in one form. The contract is prepared, signed, filed and added to your CRM, with no retyping. We build it in your own accounts, test it with sample answers and hand it over with notes.",
    features: [
      "Jotform and Typeform forms with logic, scoring and file uploads",
      "Fillable PDFs made from Word files, scans or paper forms",
      "DocuSign templates with the right fields and signing order",
      "PandaDoc proposals and contracts filled from your CRM",
      "Accessible PDFs, tagged for screen readers",
      "Links to HubSpot, Pipedrive, GoHighLevel, Google Sheets and Google Drive",
      "Automatic reminders for unsigned documents",
    ],
    benefits: [
      { title: "No retyping", text: "Form answers fill the document and the CRM record directly." },
      { title: "Faster signatures", text: "Documents go out for signature as soon as the form is complete, with reminders." },
      { title: "Fewer mistakes", text: "Required fields and logic catch missing details before the document is made." },
      { title: "Everything filed", text: "Signed copies are saved in the right folder and linked to the client record." },
    ],
    workflows: [
      {
        title: "Example: new client intake",
        steps: ["The client completes your intake form", "The answers fill your engagement letter", "The letter goes out for signature", "The signed copy is saved in the client's folder", "A CRM record and a first task are created for your team"],
      },
      {
        title: "Example: sales proposal to signed contract",
        steps: ["A deal reaches the proposal stage in your CRM", "A proposal is filled with the client's details and prices", "The client reviews and signs online", "The signed copy is filed and the deal is marked won"],
      },
    ],
    integrations: ["Jotform", "Typeform", "DocuSign", "PandaDoc", "Adobe Acrobat", "Google Forms", "Google Drive", "Google Sheets", "HubSpot", "Pipedrive", "GoHighLevel", "Zapier", "Make"],
    industries: ["law-firms", "accounting-firms", "insurance-agencies", "real-estate"],
    solutions: ["document-processing", "customer-onboarding", "crm-data-synchronisation"],
    fit: {
      suitableFor: ["Teams that send the same type of document every week", "Teams that retype form answers into documents or a CRM"],
      requirements: ["Your current form or document", "Accounts for the tools you choose", "One person to approve the test version"],
      limitations: [
        "Some features depend on your DocuSign, PandaDoc or Jotform plan.",
        "We set up documents but do not give legal advice, so ask your lawyer to approve contract wording.",
        "We work on documents you own or have permission to change. We don't alter IDs, bank statements, certificates, transcripts or signed contracts.",
        "Software subscriptions are billed to you by each provider.",
      ],
    },
    faqs: [
      { q: "Which is better, DocuSign or PandaDoc?", a: "DocuSign suits businesses that mainly need signatures. PandaDoc suits sales teams that also build proposals and quotes." },
      { q: "Can you use the forms I already have?", a: "Yes. We can improve your current Jotform or Typeform, or rebuild a paper or Word form." },
      { q: "Who owns the forms and templates?", a: "You do. We build everything inside your own accounts." },
      { q: "Can you make our existing PDFs accessible?", a: "Yes. We tag headings, reading order, images and form fields, then test each file. Send a sample for a fixed price." },
      { q: "Which documents won't you work on?", a: "We work on documents you own or have permission to change. We don't alter IDs, bank statements, certificates, transcripts or signed contracts." },
    ],
  },
  {
    slug: "website-development",
    title: "Website Development",
    short: "Fast, search-ready business websites in Next.js or WordPress — built to turn visitors into enquiries.",
    icon: "code",
    pillar: "web",
    headline: "Website Development for Small and Medium Businesses",
    seoTitle: "Website Development Services",
    metaDescription:
      "Business website development in Next.js or WordPress: fast, mobile-first, SEO-ready sites with lead forms, booking and CRM integration built in.",
    answer: {
      q: "What does a business website development service include?",
      a: "A business website development service plans, designs and builds your site, then launches it on fast hosting. A good one also covers mobile-friendly layouts, on-page SEO foundations, accessibility, analytics, contact or booking forms, and integration with the tools you use — such as your CRM — so every enquiry is captured and followed up.",
    },
    problem:
      "Your website looks dated, loads slowly on phones or doesn't produce enquiries. Forms land in an inbox nobody watches, and you can't see which pages or campaigns bring in customers.",
    explanation:
      "We build websites as lead-generation systems, not brochures. Each site is designed around your services and customers, built for speed and search, and connected to your CRM, booking and chat tools so enquiries are captured, routed and followed up automatically.",
    features: [
      "Strategy, sitemap and conversion-focused page structure",
      "Custom design in your brand, mobile-first",
      "Next.js or WordPress build, depending on who will edit it",
      "Technical SEO foundations, schema and fast Core Web Vitals",
      "Lead forms, booking and live/AI chat connected to your CRM",
      "Analytics, conversion tracking and cookie consent",
    ],
    benefits: [
      { title: "More enquiries", text: "Clear calls to action and fast pages turn more visitors into leads." },
      { title: "Found in search", text: "Built on clean, crawlable HTML with SEO foundations from day one." },
      { title: "No lost leads", text: "Every form submission goes straight into your CRM with its source." },
      { title: "Easy to update", text: "A CMS your team can actually use, with training at handover." },
    ],
    workflows: [
      { title: "From visitor to booked call", steps: ["Visitor lands from Google or an ad", "Reads a fast service page with clear proof and pricing", "Submits a form or books a call", "Lead is created in your CRM with its source", "Instant reply and follow-up start automatically"] },
    ],
    integrations: ["Next.js", "WordPress", "Vercel", "Google Analytics 4", "Google Search Console", "HubSpot", "GoHighLevel", "Calendly", "Cloudflare"],
    industries: ["law-firms", "dental-practices", "home-services", "real-estate"],
    solutions: ["automated-lead-follow-up", "appointment-booking-automation"],
    faqs: [
      { q: "How long does a website take to build?", a: "A focused small-business site usually takes a few weeks from approved content and design; larger sites take longer. We agree a timeline after the discovery call." },
      { q: "Next.js or WordPress?", a: "WordPress suits teams who want to edit lots of pages themselves with familiar tools. Next.js suits sites where speed, security and custom functionality matter most. We'll recommend one based on who will maintain the site." },
      { q: "Do you write the content?", a: "We can structure and write service-page content with you, or work from your copy. Either way, the content is reviewed by you before launch." },
      { q: "Will I own the website?", a: "Yes. The code, content, domain and hosting accounts are yours." },
    ],
  },
  {
    slug: "seo-services",
    title: "SEO Services",
    short: "Technical SEO, keyword research and helpful content that bring qualified search traffic — measured in enquiries.",
    icon: "search",
    pillar: "web",
    headline: "SEO Services for Service Businesses",
    seoTitle: "SEO Services for Small Businesses",
    metaDescription:
      "SEO services for small businesses: technical audits, keyword research, on-page optimisation, helpful content and local SEO — reported in leads, not vanity metrics.",
    answer: {
      q: "What do SEO services include?",
      a: "SEO services improve how easily search engines can find, understand and rank your website for the searches your customers make. They typically include a technical audit, keyword and competitor research, on-page optimisation, content planning and writing, local SEO such as your Google Business Profile, and regular reporting from tools like Google Search Console.",
    },
    problem:
      "Your website gets little traffic from Google, ranks for the wrong searches or loses visitors to competitors. Past SEO work produced reports full of rankings but very few enquiries.",
    explanation:
      "We start from the searches your best customers actually make, fix the technical issues holding your site back, then build helpful, original content around your services. Everything is measured in Search Console impressions, clicks and — most importantly — enquiries attributed to organic search.",
    features: [
      "Technical SEO audit and fixes (crawlability, speed, indexing, schema)",
      "Keyword and competitor research with search-intent mapping",
      "On-page optimisation of titles, headings and internal links",
      "Content strategy and human-reviewed articles",
      "Local SEO and Google Business Profile optimisation",
      "Monthly reporting from Search Console and analytics",
    ],
    benefits: [
      { title: "Qualified traffic", text: "Target searches that signal real buying intent, not just volume." },
      { title: "Compounding results", text: "Good content keeps attracting visitors long after it's published." },
      { title: "Transparent reporting", text: "Measured data only — no invented rankings or guarantees." },
      { title: "Ready for AI search", text: "Clear, well-structured answers that AI search features can understand." },
    ],
    workflows: [
      { title: "Monthly SEO cycle", steps: ["Review Search Console queries and pages", "Fix technical issues found in the crawl", "Publish or refresh priority content", "Strengthen internal links to service pages", "Report clicks, enquiries and next actions"] },
    ],
    integrations: ["Google Search Console", "Google Analytics 4", "Bing Webmaster Tools", "Google Business Profile", "Microsoft Clarity", "Schema.org"],
    industries: ["law-firms", "dental-practices", "home-services", "med-spas"],
    solutions: ["automated-lead-follow-up", "lead-qualification"],
    faqs: [
      { q: "How long does SEO take to work?", a: "Technical fixes can show effects within weeks, but meaningful growth from new content usually takes several months and depends on competition. Anyone who promises fast first-page rankings is guessing." },
      { q: "Do you guarantee rankings?", a: "No. Nobody can guarantee rankings or AI-search citations. We commit to the work, transparent reporting and measurable improvements in the things we control." },
      { q: "Do you use AI to write content?", a: "We may use AI to assist research and drafting, but every article is fact-checked, edited and approved by a person before publication, in line with Google's guidance." },
      { q: "Do you do local SEO?", a: "Yes — Google Business Profile optimisation, consistent business listings and location-relevant service pages where you genuinely serve that area." },
    ],
  },
  {
    slug: "shopify-store-development",
    title: "Shopify Store Development",
    short: "Shopify stores built to sell — design, set-up, apps, automation and order workflows done properly.",
    icon: "cart",
    pillar: "web",
    headline: "Shopify Store Development and Automation",
    seoTitle: "Shopify Store Development Services",
    metaDescription:
      "Shopify store development: theme design, store set-up, product migration, apps, SEO and automated order, support and email workflows for growing brands.",
    answer: {
      q: "What does Shopify store development include?",
      a: "Shopify store development covers setting up and customising a Shopify online store: choosing or designing a theme, configuring products, collections, payments, shipping and taxes, installing the right apps, migrating existing products or customers, and connecting the store to email, support and accounting tools so orders run smoothly.",
    },
    problem:
      "Your store converts poorly, apps conflict and slow pages down, or your team handles orders, returns and \"where is my order?\" questions manually.",
    explanation:
      "We build and improve Shopify stores with a focus on conversion and operations. Alongside design and set-up, we automate the busy back office — order tagging, stock alerts, returns, review requests and customer support — so the store scales without extra admin.",
    features: [
      "Theme set-up or custom theme development",
      "Product, collection and navigation structure",
      "Payments, shipping, taxes and checkout configuration",
      "Product and customer migration from other platforms",
      "App selection and performance clean-up",
      "Order, support and email automation (e.g. Shopify Flow, Klaviyo)",
    ],
    benefits: [
      { title: "Higher conversion", text: "Clear product pages and a smooth path to checkout." },
      { title: "Faster store", text: "Fewer unnecessary apps and optimised theme code." },
      { title: "Less admin", text: "Routine order and support tasks handled automatically." },
      { title: "Search-ready", text: "Clean URLs, structured data and indexable collections." },
    ],
    workflows: [
      { title: "Order-status automation", steps: ["Customer asks 'where is my order?'", "Assistant verifies the order", "Live tracking is shared instantly", "Delivery problems are escalated to your team"] },
    ],
    integrations: ["Shopify", "Shopify Flow", "Klaviyo", "Gorgias", "Google Merchant Center", "Meta", "QuickBooks", "Xero"],
    industries: ["ecommerce"],
    solutions: ["customer-support-automation", "email-automation"],
    faqs: [
      { q: "Are you a Shopify Partner?", a: "Shahidex is an independent agency. We are not listed as an official Shopify Partner unless stated otherwise; we build and support stores on your own Shopify account." },
      { q: "Can you migrate my store from WooCommerce or another platform?", a: "Yes. We plan the migration of products, customers and order history, set up URL redirects to protect search traffic, and test before switching." },
      { q: "Which Shopify plan do I need?", a: "It depends on your sales volume and features. We'll review Shopify's current plan comparison with you before you choose." },
    ],
  },
];

export const services: Service[] = [...coreServices, ...softwareServices, ...educationServices];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
