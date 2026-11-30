import type { Solution } from "./types";

export const solutions: Solution[] = [
  {
    slug: "ai-receptionist",
    name: "AI Receptionist",
    short: "Answer enquiries 24/7, collect details and route urgent requests to your team.",
    icon: "phone",
    intro:
      "An AI receptionist greets callers or chat visitors, answers approved questions, collects the details your team needs and routes the request — so no enquiry ends at voicemail.",
    how: [
      "A call or chat arrives when your team is busy or closed",
      "The assistant greets the customer using your approved script",
      "It answers questions from your approved knowledge base",
      "It collects name, contact details, need and urgency",
      "The enquiry is logged in your CRM and the right person is notified",
    ],
    capabilities: ["Answer common questions", "Collect structured enquiry details", "Detect urgency keywords", "Offer callback or booking", "Notify your team instantly"],
    limitations: [
      "It only knows what you approve; unknown questions are passed to staff",
      "Voice quality and latency depend on the telephony provider",
      "It should not handle payments or sensitive personal data by voice",
      "Call recording and AI disclosure rules vary by country and state",
    ],
    humanHandoff: ["Customer asks for a person", "Emergency or safety issue", "Complaint or dispute", "Question outside approved content"],
    services: ["ai-chatbot-development", "gohighlevel-automation"],
    industries: ["home-services", "plumbing", "hvac"],
  },
  {
    slug: "ai-appointment-booking",
    name: "AI Appointment Booking",
    short: "Let customers find and book real available slots through chat or your website.",
    icon: "calendar",
    intro:
      "Customers can book an appointment conversationally — the assistant checks real availability in your connected calendar, confirms the slot and sends reminders where consent allows.",
    how: [
      "Customer asks to book",
      "Assistant confirms the service and duration",
      "Real availability is fetched from your connected calendar",
      "Customer chooses a slot and confirms details",
      "Booking is created and confirmations are sent",
    ],
    capabilities: ["Read real calendar availability", "Create, reschedule or cancel bookings", "Time-zone aware scheduling", "Reminder messages with consent"],
    limitations: [
      "Requires a supported, connected calendar or booking platform",
      "Complex multi-resource bookings may need custom work",
      "Without a connection, it collects preferences instead of confirming",
    ],
    humanHandoff: ["No suitable slot available", "Special requirements", "Group or multi-day bookings"],
    services: ["ai-chatbot-development", "gohighlevel-automation"],
    industries: ["beauty-salons", "spas-wellness", "home-services"],
  },
  {
    slug: "ai-lead-qualification",
    name: "AI Lead Qualification",
    short: "Ask the right questions, score leads on transparent rules and prioritise follow-up.",
    icon: "filter",
    intro:
      "Instead of a long form, visitors answer a few natural questions. Leads are scored on transparent rules you control, so your team calls the best opportunities first.",
    how: [
      "Visitor engages through chat or a short form",
      "Assistant asks about business type, problem and timeline",
      "Answers are scored against your rules (e.g. budget fit, service match)",
      "High-priority leads alert a sales rep immediately",
      "All leads are stored for human review",
    ],
    capabilities: ["Conversational qualification", "Transparent rule-based scoring", "Priority routing", "CRM record creation"],
    limitations: [
      "Scores are guidance, not decisions — people review and override",
      "Quality depends on the questions you define",
      "Visitors may give incomplete or inaccurate answers",
    ],
    humanHandoff: ["High-value opportunity", "Unclear requirements", "Visitor asks for a call"],
    services: ["ai-chatbot-development", "crm-automation", "hubspot-automation"],
    industries: ["roofing", "consulting-professional-services"],
  },
  {
    slug: "automated-follow-ups",
    name: "Automated Customer Follow-Ups",
    short: "Consistent, consent-aware follow-ups that stop the moment a customer responds.",
    icon: "repeat",
    intro:
      "Follow-up sequences make sure quotes, enquiries and past customers get timely, polite reminders — and stop automatically when someone replies, books or opts out.",
    how: [
      "A trigger occurs — quote sent, enquiry received, job completed",
      "The sequence schedules approved messages and tasks",
      "Each step checks whether the customer has replied or opted out",
      "Replies are routed to your team",
      "The sequence ends on win, loss or opt-out",
    ],
    capabilities: ["Email and SMS sequences (with consent)", "Task reminders for staff", "Automatic stop conditions", "Activity logging in the CRM"],
    limitations: [
      "Messaging laws differ across the US, UK, Canada and Australia — consent must be captured",
      "Message templates need your approval",
      "Deliverability depends on your email and SMS provider setup",
    ],
    humanHandoff: ["Customer replies with a question", "Negative response or complaint", "Pricing negotiation"],
    services: ["crm-automation", "ai-business-automation"],
    industries: ["home-services", "hvac", "roofing", "beauty-salons"],
  },
  {
    slug: "ai-customer-support",
    name: "AI Customer Support",
    short: "Resolve common questions instantly and give agents summaries for the rest.",
    icon: "headset",
    intro:
      "AI support handles routine questions from your approved help content and prepares summaries and suggested replies for your team on everything else.",
    how: [
      "Customer asks a question by chat or email",
      "Assistant searches approved help content",
      "Clear answers are given with links to sources",
      "Unresolved issues become tickets with a summary",
      "Agents review suggested replies before sending",
    ],
    capabilities: ["Grounded answers from help content", "Ticket summarisation", "Suggested replies", "Category and priority suggestions"],
    limitations: [
      "Cannot access customer accounts unless securely integrated",
      "Should not make refunds or policy exceptions",
      "Help content must be kept up to date",
    ],
    humanHandoff: ["Account-specific issues", "Refunds and billing", "Frustrated customers", "Anything unresolved after two attempts"],
    services: ["ai-chatbot-development", "ai-integration-services", "ai-agent-development"],
    industries: ["spas-wellness", "beauty-salons", "consulting-professional-services"],
  },
  {
    slug: "client-onboarding",
    name: "Automated Client Onboarding",
    short: "Contracts, intake forms, kickoff scheduling and workspace setup — automatically.",
    icon: "clipboard",
    intro:
      "When a client says yes, onboarding should start immediately. Automation sends the right documents, collects intake information and sets up the workspace without manual chasing.",
    how: [
      "Deal is marked won",
      "Contract and intake questionnaire are sent",
      "Reminders go out for incomplete steps",
      "Kickoff booking link is shared",
      "Project workspace is created and the team notified",
    ],
    capabilities: ["Document sending and tracking", "Intake forms", "Reminders", "Workspace and task creation"],
    limitations: [
      "E-signature requires a connected signature provider",
      "Onboarding steps must be defined and approved",
    ],
    humanHandoff: ["Contract changes requested", "Unusual client requirements", "Stalled onboarding after reminders"],
    services: ["business-process-automation", "ai-business-automation"],
    industries: ["consulting-professional-services", "spas-wellness", "electrical-contractors"],
  },
];

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);
