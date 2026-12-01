import type { FAQ, IconKey } from "./types";

export const process = [
  { title: "Discover", text: "We learn how your business runs today and where time and leads are being lost." },
  { title: "Design", text: "We map the workflow, agree the scope and explain costs — including third-party fees." },
  { title: "Build", text: "We build, connect and test the system with your real tools and sample data." },
  { title: "Optimise", text: "We launch, monitor, train your team and refine based on how it performs." },
];

export const problems: { icon: IconKey; title: string; text: string }[] = [
  { icon: "phone", title: "Missed enquiries", text: "Calls and messages arrive while your team is busy — and customers move on." },
  { icon: "repeat", title: "Inconsistent follow-up", text: "Quotes and leads go cold because follow-up depends on memory." },
  { icon: "process", title: "Repetitive admin", text: "Hours each week go into copying data between tools." },
  { icon: "crm", title: "No clear pipeline", text: "Leads live in inboxes and spreadsheets, so nobody sees the full picture." },
];

export const homeFaqs: FAQ[] = [
  { q: "What industries do you serve?", a: "We focus on businesses where missed calls and slow follow-up cost the most: dental practices, law firms, real estate agencies, home services and trades, med spas, auto repair shops and insurance agencies — worldwide, with a focus on the US, UK, Canada, Australia, Germany and France." },
  { q: "How long does implementation take?", a: "A focused automation or chatbot typically takes one to four weeks depending on scope, integrations and how quickly content and access are provided. We give a timeline after the discovery call." },
  { q: "Do you offer ongoing support?", a: "Yes. Monthly maintenance covers monitoring, fixes, small improvements and platform updates. Plans start from $99/month depending on the system." },
  { q: "Can you integrate with my existing tools?", a: "Usually, yes. We work with common CRMs, calendars, email and automation platforms. If a tool lacks an API, we'll tell you upfront and suggest alternatives." },
  { q: "Are software and AI usage fees included?", a: "Not unless stated. Subscriptions (for example GoHighLevel or HubSpot) and AI usage (for example OpenAI) are billed by those providers. We show these costs separately in every proposal." },
  { q: "Do you guarantee results?", a: "We don't promise specific numbers or rankings. We agree clear goals, measure them honestly and improve the system based on real data." },
];

export const integrations = [
  "OpenAI", "n8n", "Make", "Zapier", "HubSpot", "GoHighLevel", "Zoho CRM", "Google Calendar",
  "Calendly", "Slack", "Supabase", "WhatsApp", "Stripe", "Airtable",
];

/**
 * `checkoutUrl` — paste a Contra payment link (https://contra.com/payment-link/...) to show a
 * "Get started" checkout button. Leave empty and the card falls back to "Discuss this package".
 */
export type Package = { name: string; price: number | null; period?: string; features: string[]; highlight?: boolean; customQuote?: boolean; checkoutUrl?: string };
export type PricingGroup = { id: string; title: string; summary: string; packages: Package[] };

/** Illustrative starting prices — editable. Set `price: null` + `customQuote: true` to hide a price. */
export const pricing = {
  currency: "USD",
  showPrices: true,
  groups: [
    {
      id: "automation",
      title: "AI Automation",
      summary: "Workflow automation across your existing tools.",
      packages: [
        { name: "Starter", price: 250, features: ["1 workflow (up to ~5 steps)", "2 connected tools", "Error notifications", "Handover documentation"] },
        { name: "Growth", price: 500, highlight: true, features: ["Up to 3 linked workflows", "AI parsing or drafting step", "Execution logging", "30 days of post-launch fixes"] },
        { name: "Advanced", price: 1000, features: ["Multi-system automation", "Human approval steps", "Retry and error handling", "Team training session"] },
      ],
    },
    {
      id: "chatbots",
      title: "AI Chatbots",
      summary: "Assistants grounded in your approved content.",
      packages: [
        { name: "Basic", price: 299, features: ["Website chat widget", "Knowledge base from your content", "Human contact option", "Privacy notice"] },
        { name: "Lead Generation", price: 599, highlight: true, features: ["Everything in Basic", "Conversational qualification", "CRM lead creation", "Team notifications"] },
        { name: "Advanced AI Assistant", price: 999, features: ["Everything in Lead Generation", "Booking integration", "Custom tools and actions", "Usage and cost controls"] },
      ],
    },
    {
      id: "crm",
      title: "CRM Automation",
      summary: "A pipeline your team will actually use.",
      packages: [
        { name: "CRM Setup", price: 299, features: ["Pipeline and stage design", "Core properties and fields", "Lead capture form", "Basic training"] },
        { name: "CRM + Workflows", price: 599, highlight: true, features: ["Everything in CRM Setup", "Assignment and reminder rules", "Follow-up sequences", "Data import and clean-up"] },
        { name: "Complete Sales Automation", price: 1200, features: ["Everything in CRM + Workflows", "Multi-channel lead capture", "Chatbot integration", "Reporting dashboards"] },
      ],
    },
  ] satisfies PricingGroup[],
  maintenance: { price: 99, period: "month", checkoutUrl: "" },
  disclaimer:
    "Prices are illustrative starting points, not fixed quotes. Final pricing depends on scope. Third-party software subscriptions, AI usage, messaging and hosting fees are billed separately by those providers unless explicitly included.",
};

/**
 * DEMONSTRATION projects — these are internal demo builds, NOT client work.
 * Replace with genuine, permission-cleared case studies before claiming results.
 */
export const caseStudies = [
  {
    slug: "demo-dental-call-assistant",
    title: "Dental new-patient call assistant",
    industry: "Dental Practices",
    icon: "tooth" as IconKey,
    summary: "An after-hours assistant that answers approved questions, flags dental emergencies and collects booking preferences.",
    problem: "New-patient calls peak at lunch and after hours, when the front desk can't answer.",
    solution: "A voice and chat assistant grounded in a sample practice's services, with emergency escalation and a morning summary for the front desk.",
    stack: ["OpenAI API", "Twilio", "Supabase", "Google Calendar"],
  },
  {
    slug: "demo-law-firm-intake",
    title: "Law firm 24/7 intake",
    industry: "Law Firms",
    icon: "law" as IconKey,
    summary: "Website and phone enquiries qualified by practice area and routed to the right attorney, with consultation booking.",
    problem: "Prospective clients contact several firms and hire whoever responds first.",
    solution: "An intake assistant asks approved questions, captures conflict-check details for staff review and books consultations.",
    stack: ["Next.js", "OpenAI API", "n8n", "Calendly"],
  },
  {
    slug: "demo-contractor-lead-pipeline",
    title: "Contractor lead pipeline",
    industry: "Home Services & Trades",
    icon: "home" as IconKey,
    summary: "Form, chat and missed-call enquiries flowing into a single pipeline with owner assignment and estimate follow-ups.",
    problem: "Job requests arrive across phone, form and social channels with no single view.",
    solution: "n8n workflows normalise every enquiry, de-duplicate contacts and create follow-up tasks in a CRM.",
    stack: ["n8n", "HubSpot", "Twilio", "Slack"],
  },
];

export type BlogBlock = { h2: string } | { p: string } | { ul: string[] };
export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readMins: number;
  icon: IconKey;
  body: BlogBlock[];
};

/**
 * Starter articles bundled so the blog renders before Sanity is connected.
 * Once SANITY_PROJECT_ID is configured, move these into Sanity and delete them here
 * (blog content should live in one system only).
 */
export const blogPosts: BlogPost[] = [
  {
    slug: "what-to-automate-first",
    title: "What to Automate First in a Small Service Business",
    excerpt: "A practical way to pick your first automation: frequent, rule-based, painful — and easy to check.",
    category: "AI Business Automation",
    date: "2026-11-18",
    readMins: 6,
    icon: "process",
    body: [
      { p: "Most small businesses don't fail at automation because the technology is hard. They fail because they start with the wrong process — something rare, political or poorly defined. Picking the right first project matters more than picking the right tool." },
      { h2: "Look for four signals" },
      { ul: [
        "Frequency — it happens many times a week, so small savings add up.",
        "Clear rules — you could explain the steps to a new hire on one page.",
        "Pain — someone on the team actively dislikes doing it.",
        "Easy to verify — you can quickly tell whether the automation did the right thing.",
      ] },
      { h2: "Good first candidates" },
      { p: "For service businesses, the best starting points are usually around enquiries: getting every new lead into one place, sending an immediate acknowledgement, and creating a follow-up task with an owner. These steps are frequent, simple and directly connected to revenue." },
      { p: "Other strong candidates include appointment reminders (with consent), copying completed job details into invoicing, and weekly summary reports." },
      { h2: "What to leave for later" },
      { p: "Avoid automating processes that change every month, that rely heavily on judgement, or that nobody agrees on. Document and simplify them first. Automating a messy process just makes the mess faster." },
      { h2: "Keep a human in the loop" },
      { p: "Even simple automations should log what they did and alert someone when they fail. For anything customer-facing or financial, add an approval step until you trust the workflow." },
    ],
  },
  {
    slug: "ai-chatbot-vs-ai-receptionist",
    title: "AI Chatbot vs AI Receptionist: Which Does Your Business Need?",
    excerpt: "They overlap, but they solve different problems. Here's how to decide — and where both fall short.",
    category: "AI Chatbot Development",
    date: "2026-11-05",
    readMins: 5,
    icon: "chat",
    body: [
      { p: "\"AI chatbot\" and \"AI receptionist\" are often used interchangeably, but they usually describe different jobs. Choosing the right one starts with where your enquiries actually come from." },
      { h2: "AI website chatbot" },
      { p: "A website chatbot lives on your site and answers visitors in text. It's well suited to explaining services, answering FAQs, qualifying leads and collecting contact details. It's relatively inexpensive to run and easy to review because every conversation is written down." },
      { h2: "AI receptionist" },
      { p: "An AI receptionist typically handles phone calls or multiple messaging channels. It greets callers, answers approved questions, collects details and routes urgent issues. It's most valuable when you lose business to missed calls — common in trades where teams are on site." },
      { h2: "How to choose" },
      { ul: [
        "Most enquiries come through your website → start with a chatbot.",
        "You miss a lot of phone calls → consider an AI receptionist.",
        "Both → start with the channel where you lose the most, then expand.",
      ] },
      { h2: "Limitations to plan for" },
      { p: "Both only know what you teach them. Both need a clear hand-off to a human for complaints, emergencies and anything outside approved content. Voice systems also need to respect call-recording and disclosure rules, which differ between countries and some US states." },
    ],
  },
  {
    slug: "crm-pipeline-stages-service-business",
    title: "Designing CRM Pipeline Stages for a Service Business",
    excerpt: "Fewer, clearer stages beat a complicated pipeline nobody updates. A simple template to start from.",
    category: "CRM Automation",
    date: "2026-10-22",
    readMins: 5,
    icon: "crm",
    body: [
      { p: "A CRM pipeline is only useful if it reflects reality. Too many stages and your team stops updating it; too few and you can't see where deals get stuck." },
      { h2: "A starting template" },
      { ul: [
        "New Enquiry — captured, not yet contacted.",
        "Contacted — first response made.",
        "Qualified — a genuine fit with a defined need.",
        "Discovery Booked — a call or site visit is scheduled.",
        "Proposal Sent — a quote or proposal is with the customer.",
        "Negotiation — discussing scope or price.",
        "Won / Lost — closed, with a reason recorded.",
      ] },
      { h2: "Define exit criteria" },
      { p: "For each stage, write down what must be true to move forward. \"Qualified\" might mean the service area matches, the need is clear and there's a realistic timeline. Exit criteria make the pipeline consistent across your team." },
      { h2: "Automate the boring transitions" },
      { p: "Automation works best on predictable moves: creating a task when a lead arrives, reminding the owner when a proposal hasn't been followed up, and stopping sequences when a deal closes. Keep judgement calls — like marking something qualified — with people." },
      { h2: "Record lost reasons" },
      { p: "Lost reasons are some of the most useful data you'll collect. Over time they show whether you're losing on price, speed, fit or follow-up — and where automation could help." },
    ],
  },
  {
    slug: "top-crm-integrations-small-business",
    title: "Top CRM Integrations for Small Businesses",
    excerpt: "The connections that make a CRM genuinely useful: forms, calendars, email, phone, accounting and chat.",
    category: "CRM Automation",
    date: "2026-11-26",
    readMins: 6,
    icon: "crm",
    body: [
      { p: "A CRM on its own is just a database. It becomes valuable when the tools around it feed it automatically, so your team never has to copy details from one place to another. These are the integrations that matter most for small service businesses." },
      { h2: "1. Website forms and chat" },
      { p: "Every enquiry from your website — contact forms, quote requests and chatbot conversations — should create or update a contact automatically, with the source recorded. This is the single most important integration because it removes the risk of a lead sitting unnoticed in an inbox." },
      { h2: "2. Calendar and booking" },
      { p: "Connecting your booking tool means appointments appear on the contact record and can move a deal forward automatically, for example from 'Contacted' to 'Discovery Booked'." },
      { h2: "3. Email" },
      { p: "Two-way email sync keeps conversations attached to the right contact, so anyone on the team can see what was last said before they call." },
      { h2: "4. Phone and SMS" },
      { p: "Call logging and missed-call alerts are especially useful for trades. Text messaging can work well for reminders, but only send marketing messages to contacts who have given consent for that channel." },
      { h2: "5. Accounting and invoicing" },
      { p: "Linking won deals to your invoicing tool avoids re-typing customer details and gives you a clearer picture of revenue by source." },
      { h2: "How to choose" },
      { ul: [
        "Start with the integration that removes the most manual copying.",
        "Check whether your CRM connects natively or needs a tool like Zapier, Make or n8n.",
        "Confirm which features require a paid plan before you commit.",
        "Document every integration so your team knows where data comes from.",
      ] },
    ],
  },
  {
    slug: "improve-customer-engagement-with-ai",
    title: "5 Ways to Improve Customer Engagement with AI",
    excerpt: "Practical, low-risk ways to use AI so customers get faster, more relevant responses — without losing the human touch.",
    category: "AI Chatbot Development",
    date: "2026-11-19",
    readMins: 5,
    icon: "chat",
    body: [
      { p: "Customer engagement is mostly about speed and relevance: answering quickly, remembering context and following up at the right moment. AI can help with all three when it is used carefully." },
      { h2: "1. Answer common questions instantly" },
      { p: "A website assistant grounded in your own approved content can handle questions about services, hours and service areas at any time of day, and pass anything unusual to your team." },
      { h2: "2. Qualify enquiries conversationally" },
      { p: "Instead of a long form, ask a few natural questions about the customer's needs. Your team receives context they can act on straight away." },
      { h2: "3. Summarise conversations for your team" },
      { p: "AI summaries of long email threads or chat transcripts help staff pick up a conversation quickly without re-reading everything." },
      { h2: "4. Draft personalised follow-ups" },
      { p: "AI can prepare a first draft of a follow-up based on what the customer asked about. A person should review and send it, especially for quotes and sensitive topics." },
      { h2: "5. Route requests to the right person" },
      { p: "Classifying incoming requests by type and urgency means emergencies reach the on-call person and routine questions go to the right queue." },
      { h2: "Keep humans in the loop" },
      { p: "Tell customers when they are talking to an AI assistant, make it easy to reach a person, and review conversations regularly to improve the answers." },
    ],
  },
  {
    slug: "future-of-business-automation",
    title: "The Future of Business Automation",
    excerpt: "Where automation for small businesses is heading — and how to prepare without chasing every new tool.",
    category: "AI Business Automation",
    date: "2026-11-12",
    readMins: 5,
    icon: "process",
    body: [
      { p: "Automation used to mean rigid rules: when X happens, do Y. AI is expanding what can be automated, but the fundamentals of good automation have not changed." },
      { h2: "From rules to judgement-assisted workflows" },
      { p: "Language models can read unstructured messages, extract details and draft responses. This makes it possible to automate steps that previously needed a person to interpret them — while still keeping a person in charge of the final decision." },
      { h2: "Agents with narrow permissions" },
      { p: "AI agents that can take actions across tools are becoming more practical. The safest implementations give each agent a narrow job, a short list of permitted actions and a clear approval step for anything important." },
      { h2: "Connected tools over all-in-one platforms" },
      { p: "Many small businesses are better served by connecting a few good tools than by replacing everything with one platform. Integration platforms make this easier to maintain." },
      { h2: "What stays the same" },
      { ul: [
        "Simplify a process before automating it.",
        "Log what every automation does.",
        "Respect privacy and consent rules in each market you serve.",
        "Measure results honestly and adjust.",
      ] },
      { h2: "How to prepare" },
      { p: "Document your key processes, keep your customer data clean and in one place, and start with one well-defined automation. Those foundations make every future tool easier to adopt." },
    ],
  },
];

export const getPost = (slug: string) => blogPosts.find((p) => p.slug === slug);
