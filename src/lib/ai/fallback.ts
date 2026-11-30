import { services } from "@/content/services";
import { solutions } from "@/content/solutions";
import { pricing } from "@/content/site-content";

/**
 * Deterministic assistant used when no AI provider is configured or it is unavailable.
 * Answers only from approved site content.
 */
const rules: { match: RegExp; reply: () => string; lead?: boolean }[] = [
  { match: /miss(ed|ing)? (a lot of )?calls?|voicemail|phone|receptionist/i, reply: () => `An AI receptionist can greet callers, answer approved questions, collect details and alert your team. ${solutions[0].limitations[0]}. Would you like to talk it through on a free discovery call?`, lead: true },
  { match: /book|appointment|schedul|calendar/i, reply: () => "We can set up AI appointment booking that reads real availability from a connected calendar and sends confirmations. Without a calendar connection it collects preferred times for your team. Which booking tool do you use today?" },
  { match: /crm|pipeline|hubspot|gohighlevel|ghl|zoho|follow[- ]?up/i, reply: () => `Our CRM automation covers pipeline setup, lead capture, assignment, reminders and follow-ups that stop when a customer replies. We work with HubSpot, GoHighLevel, Zoho and others. Which CRM are you using, if any?` },
  { match: /chat ?bot|website chat|assistant|agent/i, reply: () => `We build chatbots grounded in your approved content that answer questions, qualify visitors and send enquiries to your CRM, with hand-off to a human when needed. What would you want it to handle first?` },
  { match: /price|pricing|cost|how much|budget|quote/i, reply: () => pricing.showPrices ? `Starting points: AI automation from $${pricing.groups[0].packages[0].price}, chatbots from $${pricing.groups[1].packages[0].price}, CRM setup from $${pricing.groups[2].packages[0].price}, and maintenance from $${pricing.maintenance.price}/month. These are illustrative — software and AI usage fees are separate. Want a tailored quote?` : "Pricing depends on scope — we'll give you a clear quote after a short discovery call. Shall I arrange that?", lead: true },
  { match: /automat|workflow|n8n|zapier|make\.com|admin|manual|spreadsheet/i, reply: () => "We map how work moves through your business and automate the routine steps — connecting your tools, parsing emails and documents, and notifying your team — with logs and approval steps. What task takes up the most time each week?" },
  { match: /dent|law|attorney|lawyer|real estate|realtor|estate agent|med ?spa|aesthetic|auto|mechanic|garage|insurance|plumb|hvac|roof|electric|contractor|trade/i, reply: () => "Thanks — that's one of the industries we focus on. The most common starting points are an AI receptionist for missed calls, instant lead response and automated follow-ups. Which of those matters most right now?" },
  { match: /human|person|call me|talk to|contact|speak|demo|discovery/i, reply: () => "Of course — share a few details below and the team will get back to you, usually within one business day.", lead: true },
  { match: /\b(hi|hello|hey|good (morning|afternoon|evening))\b/i, reply: () => "Hello! What would you most like to improve in your business — handling new enquiries, managing appointments, following up with customers, or something else?" },
];

export function fallbackReply(lastUser: string): { reply: string; showLeadForm: boolean } {
  for (const r of rules) if (r.match.test(lastUser)) return { reply: r.reply(), showLeadForm: Boolean(r.lead) };
  const svcList = services.slice(0, 4).map((s) => s.title).join(", ");
  return {
    reply: `I may not have that information, but I can help with ${svcList} and more. Could you tell me a bit about your business and the problem you'd like to solve?`,
    showLeadForm: false,
  };
}
