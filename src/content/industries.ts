import type { Industry } from "./types";

/**
 * Target industries, chosen from published research on where unanswered calls
 * and slow lead follow-up cost small businesses the most (see docs/industry-research.md).
 */
export const industries: Industry[] = [
  {
    slug: "dental-practices",
    name: "Dental Practices",
    short: "Answer every new-patient call, fill the schedule and automate recalls.",
    icon: "tooth",
    insight: {
      stat: "Dental practices miss 30–38% of incoming calls during business hours — many of them new patients.",
      source: "Dental Economics",
      url: "https://www.dentaleconomics.com/practice/article/55385634/the-economics-of-missed-calls-quantifying-revenue-loss-in-dental-practices",
    },
    intro:
      "The front desk answers phones, checks patients in and out, and verifies insurance — often all at once. When the phone rings at lunch or after hours, new patients simply call the next practice on Google.",
    problems: [
      { title: "Missed new-patient calls", text: "Calls peak when the front desk is busiest, and few callers leave a voicemail." },
      { title: "Empty chairs from no-shows", text: "Late cancellations and forgotten appointments leave gaps that are hard to refill." },
      { title: "Overdue hygiene recalls", text: "Patients due for cleanings slip through without consistent reminders." },
    ],
    workflows: [
      { title: "New-patient call capture", steps: ["Call goes unanswered or arrives after hours", "AI receptionist greets the caller and collects their details", "Urgent pain or emergency requests alert the on-call team", "Routine requests receive available booking options", "Front desk sees a summary in the morning"] },
      { title: "Recall & reminder sequence", steps: ["Patient becomes due for a hygiene visit", "Consented reminder sent by text and email", "Patient picks a time from a booking link", "Unbooked patients get a second, polite nudge"] },
    ],
    integrations: ["Practice-management software (via API or partners)", "Google Business Profile", "Twilio SMS", "GoHighLevel", "Google Calendar"],
    services: ["ai-chatbot-development", "gohighlevel-automation", "ai-integration-services"],
    solutions: ["ai-receptionist", "ai-appointment-booking", "ai-customer-support"],
    faqs: [
      { q: "Can the AI handle patient health information?", a: "We design flows to collect only what's needed to book, avoid detailed clinical information in chat or voice, and use providers that support the compliance requirements in your country (for example HIPAA in the US). Your compliance advisor should confirm the setup." },
      { q: "Will it work with our practice-management system?", a: "Many dental systems offer APIs or certified partners for scheduling. We confirm what your system supports before proposing a workflow; if direct booking isn't possible, the assistant collects preferred times for your team." },
    ],
  },
  {
    slug: "law-firms",
    name: "Law Firms",
    short: "Never miss a potential client — 24/7 intake, qualification and follow-up.",
    icon: "law",
    insight: {
      stat: "In a secret-shopper study, only 40% of law firms answered the phone — down from 56% in 2019.",
      source: "Clio Legal Trends Report, via the American Bar Association",
      url: "https://americanbar.org/groups/law_practice/resources/law-practice-magazine/2025/march-april-2025/laws-new-first-impression-transforming-client-intake",
    },
    intro:
      "Prospective clients usually contact several firms and hire the first one that responds clearly. Attorneys are in court or with clients, intake staff are stretched, and enquiries arrive at night and on weekends.",
    problems: [
      { title: "Unanswered intake calls", text: "Callers with urgent legal matters rarely wait — they move to the next firm." },
      { title: "Slow web-form follow-up", text: "Online enquiries sit in inboxes for hours or days before anyone replies." },
      { title: "Time spent on poor-fit enquiries", text: "Attorneys lose billable hours on consultations outside their practice area." },
    ],
    workflows: [
      { title: "24/7 client intake", steps: ["Prospect calls or starts a chat at any hour", "Assistant asks approved intake questions (practice area, location, timing)", "Conflict-check details captured for staff review", "Qualified prospects are offered a consultation slot", "Matter created in your practice-management tool"] },
      { title: "Consultation follow-up", steps: ["Consultation completed", "Engagement letter and next steps sent automatically", "Reminder if the agreement isn't signed", "Sequence stops when the client signs or declines"] },
    ],
    integrations: ["Clio / MyCase / Lawmatics (where API access allows)", "E-signature tools", "Calendly", "HubSpot", "n8n"],
    services: ["ai-chatbot-development", "business-process-automation", "hubspot-automation"],
    solutions: ["ai-receptionist", "ai-lead-qualification", "client-onboarding"],
    faqs: [
      { q: "Does the AI give legal advice?", a: "No. It explains your services and collects intake details using questions you approve, and it tells prospects that an attorney will review their matter. It never provides legal advice." },
      { q: "How is confidentiality handled?", a: "We minimise what's collected before engagement, restrict access to intake data, and use providers whose data terms meet your professional obligations. Your firm reviews the configuration before launch." },
    ],
  },
  {
    slug: "real-estate",
    name: "Real Estate Agencies",
    short: "Respond to every buyer and seller lead in minutes — and keep following up.",
    icon: "building",
    insight: {
      stat: "48% of buyer inquiries never receive a response from the agent, and the average response time is over 15 hours.",
      source: "WAV Group, via Pennsylvania Association of Realtors",
      url: "https://www.parealtors.org/?p=20509",
    },
    intro:
      "Buyers and sellers often go with the first agent who responds. Leads arrive from portals, ads and your website at all hours — while agents are at showings, valuations and closings.",
    problems: [
      { title: "Slow speed-to-lead", text: "Portal and website enquiries wait hours for a first reply." },
      { title: "Inconsistent long-term nurture", text: "Buyers months away from moving are forgotten after one or two touches." },
      { title: "Showing coordination", text: "Back-and-forth messages to book viewings eat into agents' day." },
    ],
    workflows: [
      { title: "Instant lead response", steps: ["Lead arrives from a portal, ad or website", "Personalised text and email sent within a minute", "Assistant asks budget, area and timeline", "Hot leads routed to the right agent immediately", "Everything logged in your CRM"] },
      { title: "Long-term nurture", steps: ["Lead not ready to move yet", "Approved check-ins on a sensible schedule", "New matching listings shared where consented", "Agent alerted when the lead re-engages"] },
    ],
    integrations: ["Follow Up Boss / kvCORE / Lofty (where API access allows)", "HubSpot", "GoHighLevel", "Calendly", "Twilio SMS"],
    services: ["crm-automation", "ai-agent-development", "gohighlevel-automation"],
    solutions: ["ai-lead-qualification", "automated-follow-ups", "ai-appointment-booking"],
    faqs: [
      { q: "Can it respond to Zillow, Rightmove or Domain leads?", a: "Usually yes, through email parsing or your CRM's lead routing. We confirm the exact setup for the portals you use in your market." },
      { q: "Will texts comply with messaging rules?", a: "We only message contacts with appropriate consent, include opt-out handling, and follow the rules in your market (for example TCPA in the US)." },
    ],
  },
  {
    slug: "home-services",
    name: "Home Services & Trades",
    short: "HVAC, plumbing, roofing and electrical: capture every call, even on the job.",
    icon: "home",
    insight: {
      stat: "Home services businesses miss around 27% of inbound calls, and nearly 1 in 8 calls arrives outside business hours.",
      source: "Invoca and ServiceTitan research",
      url: "https://www.servicetitan.com/blog/ai-voice-agents-in-hvac",
    },
    intro:
      "Technicians are on roofs, in crawl spaces and on the road for most of the day. Emergency calls arrive at night and on weekends, and the company that answers first usually gets the job.",
    problems: [
      { title: "Missed calls while on site", text: "Small teams can't answer the phone mid-job, and callers rarely leave voicemail." },
      { title: "After-hours emergencies", text: "Burst pipes and broken AC units don't wait for office hours." },
      { title: "Quotes that go cold", text: "High-value estimates are sent but not followed up consistently." },
    ],
    workflows: [
      { title: "Emergency & after-hours capture", steps: ["Call arrives when the office is closed or busy", "AI receptionist collects address, issue and urgency", "Emergencies are escalated to the on-call technician", "Routine jobs are offered booking slots", "Job appears in your field-service software"] },
      { title: "Estimate follow-up", steps: ["Estimate sent from your job software", "Follow-up task on day 2", "Approved reminder message on day 5", "Stops automatically when the customer accepts or declines"] },
    ],
    integrations: ["ServiceTitan / Jobber / Housecall Pro (via API or Zapier)", "GoHighLevel", "Google Calendar", "Twilio SMS", "n8n"],
    services: ["ai-business-automation", "crm-automation", "gohighlevel-automation"],
    solutions: ["ai-receptionist", "automated-follow-ups", "ai-appointment-booking"],
    faqs: [
      { q: "Will the AI give technical advice?", a: "Only approved safety guidance you provide — for example, how to shut off the water main. It won't diagnose problems or quote prices you haven't approved." },
      { q: "Can it book directly into our dispatch board?", a: "Where your field-service software supports it, yes. Otherwise it creates a request your dispatcher confirms." },
    ],
  },
  {
    slug: "med-spas",
    name: "Med Spas & Aesthetic Clinics",
    short: "Turn paid leads into booked consultations before they go cold.",
    icon: "sparkle",
    insight: {
      stat: "With teams juggling in-clinic clients, scheduling and follow-up, messages get delayed and high-value leads go cold before anyone responds.",
      source: "American Med Spa Association",
      url: "https://www.americanmedspa.org/news/stop-leaking-paid-social-leads-how-med-spas-can-use-ai-to-plug-the-intake-gap/",
    },
    intro:
      "Med spas invest heavily in ads and social media, and treatments are high value. But enquiries arrive in the evening and through Instagram and Facebook — when the front desk is busy with clients in the clinic or has gone home.",
    problems: [
      { title: "Paid leads go cold", text: "Ad and social enquiries wait hours for a reply while interest fades." },
      { title: "Treatment questions", text: "Prospective clients need guidance before booking a consultation." },
      { title: "Rebooking & no-shows", text: "Clients forget follow-up treatments and miss appointments." },
    ],
    workflows: [
      { title: "Lead-to-consultation", steps: ["Lead arrives from an ad, Instagram or website form", "Instant reply with approved treatment information", "Assistant answers FAQs and qualifies interest", "Consultation booked into your calendar", "Reminders sent before the visit"] },
      { title: "Rebooking & retention", steps: ["Treatment completed", "Aftercare information sent", "Rebooking reminder at the right interval", "Consented offer for complementary treatments"] },
    ],
    integrations: ["Boulevard / Zenoti / Vagaro (where supported)", "Meta lead forms", "Instagram messaging (where available)", "GoHighLevel", "Twilio SMS"],
    services: ["ai-chatbot-development", "gohighlevel-automation", "crm-automation"],
    solutions: ["ai-appointment-booking", "automated-follow-ups", "ai-customer-support"],
    faqs: [
      { q: "Can the assistant recommend treatments?", a: "It shares approved, general information about your treatments and books consultations. Clinical suitability is always decided by your practitioners." },
      { q: "Do you support Instagram and Facebook enquiries?", a: "Where the platform's messaging and lead-form integrations allow, yes. We confirm what's available for your accounts first." },
    ],
  },
  {
    slug: "auto-repair",
    name: "Auto Repair & Service",
    short: "Answer service calls, book repair orders and send status updates automatically.",
    icon: "car",
    insight: {
      stat: "Missed or failed call rates exceeded 20% across locations of large automotive service operators.",
      source: "Marchex",
      url: "https://www.marchex.com/up-to-21-percent-of-automotive-service-customer-calls-go-unanswered-creating-significant-revenue-leakage/",
    },
    intro:
      "Service advisors are writing repair orders, talking to technicians and handling customers at the counter. The phone keeps ringing — and a caller who can't book simply tries the next shop.",
    problems: [
      { title: "Service calls go unanswered", text: "Advisors can't pick up while they're with customers in the drive." },
      { title: "\"Is my car ready?\" calls", text: "Status-check calls tie up the phone line all day." },
      { title: "Declined work never revisited", text: "Recommended repairs are rarely followed up later." },
    ],
    workflows: [
      { title: "Service booking", steps: ["Customer calls or messages to book", "Assistant collects vehicle, issue and preferred time", "Appointment request created for the advisor", "Confirmation and reminder sent to the customer"] },
      { title: "Status updates & declined work", steps: ["Repair order status changes", "Customer receives an automatic update", "Declined recommendations logged", "Follow-up reminder sent weeks later"] },
    ],
    integrations: ["Shop-management software (via API where available)", "Twilio SMS", "Google Business Profile", "n8n", "Zapier"],
    services: ["ai-integration-services", "business-process-automation", "ai-chatbot-development"],
    solutions: ["ai-receptionist", "ai-appointment-booking", "ai-customer-support"],
    faqs: [
      { q: "Can it quote repair prices?", a: "Only prices or ranges you've approved, such as standard services. Diagnostic-dependent work is passed to an advisor." },
      { q: "Does it work for dealership service departments?", a: "Yes — the same call capture, booking and status-update workflows apply, integrated with your dealer systems where access allows." },
    ],
  },
  {
    slug: "insurance-agencies",
    name: "Insurance Agencies",
    short: "Contact quote requests in minutes, nurture renewals and cross-sell automatically.",
    icon: "shield",
    insight: {
      stat: "Analysis of several million leads found speed-to-call was the single largest driver of lead conversion in the first 2 minutes.",
      source: "Leads360 research, via Insurance Journal",
      url: "https://www.insurancejournal.com/services/newswire/2010/07/06/111139.htm",
    },
    intro:
      "Insurance shoppers request quotes from several agencies — and direct-to-consumer brands respond instantly. Independent agencies win by being fast, personal and consistent, from first quote to renewal.",
    problems: [
      { title: "Slow quote follow-up", text: "Online quote requests wait while producers are busy with existing clients." },
      { title: "Renewal & retention gaps", text: "Renewal reminders and policy reviews depend on manual tracking." },
      { title: "Missed cross-sell moments", text: "Clients with one policy are rarely offered others at the right time." },
    ],
    workflows: [
      { title: "Quote request response", steps: ["Quote request arrives from your website or a lead vendor", "Instant acknowledgement by text and email", "Assistant collects the details your producers need", "Producer alerted with a summary", "Follow-up sequence until the lead responds"] },
      { title: "Renewal & cross-sell", steps: ["Policy approaches renewal", "Review reminder sent to the client", "Booking link for a policy review", "Consented cross-sell message for relevant coverage"] },
    ],
    integrations: ["AgencyZoom / HawkSoft / EZLynx (where API access allows)", "HubSpot", "GoHighLevel", "Twilio SMS", "n8n"],
    services: ["crm-automation", "hubspot-automation", "ai-agent-development"],
    solutions: ["ai-lead-qualification", "automated-follow-ups", "client-onboarding"],
    faqs: [
      { q: "Can the AI give coverage advice?", a: "No. It collects quote information and answers approved general questions. Licensed producers handle advice and binding coverage." },
      { q: "Is it compliant with insurance marketing rules?", a: "We build consent capture and opt-outs into every sequence and keep message templates under your approval. Your compliance team should review templates for your state or country." },
    ],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
