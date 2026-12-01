/**
 * Original workflow examples for the Knowledge Centre.
 * All are ILLUSTRATIVE designs — how Shahidex would typically build them — not reports of client projects.
 */
export type StepKind = "trigger" | "ai" | "action" | "human" | "notify";
export type WorkflowExample = {
  id: string;
  title: string;
  problem: string;
  status: "Illustrative example";
  steps: { kind: StepKind; text: string }[];
  tools: string[];
  aiRole: string;
  humanCheckpoint: string;
  whatCanGoWrong: string;
  service: { slug: string; label: string };
};

export const workflowExamples: WorkflowExample[] = [
  {
    id: "enquiry-to-crm",
    title: "Website enquiry → CRM → AI qualification → sales alert",
    problem: "Enquiries sit in an inbox for hours and nobody owns the follow-up.",
    status: "Illustrative example",
    steps: [
      { kind: "trigger", text: "Visitor submits the website contact form" },
      { kind: "action", text: "Contact and enquiry created in the CRM with source and landing page" },
      { kind: "ai", text: "AI reads the message and tags service, urgency and budget" },
      { kind: "action", text: "Lead assigned to an owner by rule (service or round-robin)" },
      { kind: "notify", text: "Owner alerted by email/WhatsApp; customer gets an instant reply" },
      { kind: "human", text: "Owner calls within the hour; deal stage updates automatically" },
    ],
    tools: ["Website form", "HubSpot / GoHighLevel / Zoho", "OpenAI API", "n8n or Make", "Email / WhatsApp"],
    aiRole: "Reading free-text messages and tagging them so routing is accurate.",
    humanCheckpoint: "The first real conversation is always with a person.",
    whatCanGoWrong: "AI mis-tags an unusual request — the owner can re-tag it, and every tag is logged for review.",
    service: { slug: "crm-automation", label: "CRM Automation" },
  },
  {
    id: "chatbot-booking",
    title: "Website chatbot → availability check → booking confirmation",
    problem: "Customers want to book at 10pm; the diary is only managed in office hours.",
    status: "Illustrative example",
    steps: [
      { kind: "trigger", text: "Visitor asks the website chatbot to book" },
      { kind: "ai", text: "Chatbot confirms service, location and preferred times" },
      { kind: "action", text: "Live availability checked in the calendar" },
      { kind: "action", text: "Slot booked and contact saved to the CRM" },
      { kind: "notify", text: "Confirmation sent; reminders scheduled 24h and 1h before" },
    ],
    tools: ["Website chatbot", "Google Calendar / Microsoft 365 / Calendly", "CRM", "Email / SMS"],
    aiRole: "Understanding the request in plain language and collecting the booking details.",
    humanCheckpoint: "Unusual requests or out-of-area jobs are handed to the team instead of booked.",
    whatCanGoWrong: "Calendars not synced both ways cause double bookings — we connect and test both directions.",
    service: { slug: "ai-chatbot-development", label: "AI Chatbot Development" },
  },
  {
    id: "lead-follow-up",
    title: "New lead → automated follow-up → pipeline update",
    problem: "Quotes go out and are never chased.",
    status: "Illustrative example",
    steps: [
      { kind: "trigger", text: "Quote sent or call missed" },
      { kind: "action", text: "Follow-up sequence starts: day 1, day 3, day 7" },
      { kind: "action", text: "Sequence stops the moment the customer replies or books" },
      { kind: "action", text: "Deal stage moves automatically (replied, booked, won, lost)" },
      { kind: "notify", text: "Owner gets a task if a hot lead goes quiet" },
    ],
    tools: ["CRM workflows", "Email / SMS / WhatsApp"],
    aiRole: "Optional: drafting a personalised follow-up for a person to approve.",
    humanCheckpoint: "Pricing questions and negotiations go straight to a person.",
    whatCanGoWrong: "Sequences that keep sending after a 'yes' — stop conditions are tested before launch.",
    service: { slug: "crm-automation", label: "CRM Automation" },
  },
  {
    id: "client-onboarding",
    title: "Customer onboarding → document collection → task assignment",
    problem: "Every new client means chasing the same documents and setting up the same tasks.",
    status: "Illustrative example",
    steps: [
      { kind: "trigger", text: "Deal marked won in the CRM" },
      { kind: "action", text: "Welcome email with a secure upload form and checklist" },
      { kind: "ai", text: "Uploaded documents checked for completeness and type" },
      { kind: "action", text: "Project and tasks created for the right team members" },
      { kind: "notify", text: "Automatic reminders for missing items" },
      { kind: "human", text: "Account manager reviews and starts the project" },
    ],
    tools: ["CRM", "Forms / file upload", "Project management tool", "OpenAI API", "n8n or Make"],
    aiRole: "Recognising which document is which and flagging anything missing.",
    humanCheckpoint: "A person confirms documents are correct before work starts.",
    whatCanGoWrong: "Poor-quality scans can't be read — they are flagged for manual review rather than accepted.",
    service: { slug: "business-process-automation", label: "Business Process Automation" },
  },
  {
    id: "support-escalation",
    title: "Customer support → knowledge-base answer → human escalation",
    problem: "The team answers the same support questions all day.",
    status: "Illustrative example",
    steps: [
      { kind: "trigger", text: "Customer asks a question by chat or email" },
      { kind: "ai", text: "Answer drafted only from the approved help content" },
      { kind: "action", text: "Simple questions answered; ticket logged" },
      { kind: "human", text: "Complaints, refunds or unclear cases escalated with the full transcript" },
      { kind: "notify", text: "Weekly report of unanswered questions to improve the help content" },
    ],
    tools: ["Chat widget / helpdesk", "Knowledge base", "OpenAI API", "Email"],
    aiRole: "Finding the right approved answer and writing it clearly.",
    humanCheckpoint: "Anything sensitive or outside the help content goes to a person.",
    whatCanGoWrong: "Out-of-date help content gives out-of-date answers — content owners review it monthly.",
    service: { slug: "ai-chatbot-development", label: "AI Chatbot Development" },
  },
  {
    id: "invoice-intake",
    title: "Invoice received → data extraction → approval → accounting",
    problem: "Supplier invoices are re-typed into accounting software by hand.",
    status: "Illustrative example",
    steps: [
      { kind: "trigger", text: "Supplier invoice arrives in a shared inbox" },
      { kind: "ai", text: "AI extracts supplier, totals, tax and due date" },
      { kind: "action", text: "Draft bill prepared in the accounting system" },
      { kind: "human", text: "Finance approves (or corrects) with one click" },
      { kind: "action", text: "Bill posted; payment reminder scheduled" },
    ],
    tools: ["Email inbox", "OpenAI API", "QuickBooks / Xero", "n8n or Make"],
    aiRole: "Reading the invoice layout, which differs from supplier to supplier.",
    humanCheckpoint: "Nothing is posted without approval.",
    whatCanGoWrong: "Misread totals — low-confidence fields are highlighted and totals are cross-checked.",
    service: { slug: "business-process-automation", label: "Business Process Automation" },
  },
];
