import type { Industry } from "./types";

export const industries: Industry[] = [
  {
    slug: "home-services",
    name: "Home Services",
    short: "Capture every job request, dispatch faster and follow up on every quote.",
    icon: "home",
    intro:
      "Home-service businesses win on speed. The company that answers first and quotes clearly usually gets the job — but technicians are on site, the office is busy and calls go to voicemail.",
    problems: [
      { title: "Missed calls while on the job", text: "Small teams can't answer the phone from a ladder or a crawl space." },
      { title: "Quotes that go cold", text: "Estimates are sent but rarely followed up consistently." },
      { title: "Scattered job requests", text: "Requests arrive by phone, text, web form and social messages." },
    ],
    workflows: [
      { title: "After-hours enquiry", steps: ["Customer submits a request at night", "AI assistant collects address, issue and urgency", "Emergency keywords alert the on-call tech", "Non-urgent jobs are queued for the morning"] },
      { title: "Quote follow-up", steps: ["Quote sent from job software", "Reminder task on day 2", "Approved follow-up message on day 5", "Stops once the customer accepts or declines"] },
    ],
    integrations: ["GoHighLevel", "Jobber (via API/Zapier)", "Housecall Pro (via Zapier)", "Google Calendar", "Twilio"],
    services: ["ai-business-automation", "crm-automation", "gohighlevel-automation"],
    solutions: ["ai-receptionist", "automated-follow-ups", "ai-appointment-booking"],
    faqs: [{ q: "Does this work with my job management software?", a: "Many popular tools offer APIs or Zapier connections. We confirm what your specific tool supports before proposing a workflow." }],
  },
  {
    slug: "plumbing",
    name: "Plumbing",
    short: "Triage emergencies from routine jobs and never miss an urgent leak call.",
    icon: "wrench",
    intro:
      "Plumbing enquiries range from a dripping tap to a burst pipe. Treating them all the same means emergencies wait and routine jobs interrupt your best technicians.",
    problems: [
      { title: "Urgent vs routine", text: "Burst pipes and blocked drains need different responses." },
      { title: "Missed emergency calls", text: "An unanswered emergency call is usually a lost customer." },
      { title: "Repeated questions", text: "Call-out fees, service areas and hours are asked about constantly." },
    ],
    workflows: [
      { title: "Emergency triage", steps: ["Caller or chat describes the issue", "Assistant asks approved triage questions", "Emergencies are escalated to the on-call plumber", "Routine jobs are offered booking slots"] },
    ],
    integrations: ["GoHighLevel", "ServiceTitan (where API access allows)", "Google Calendar", "Twilio"],
    services: ["gohighlevel-automation", "ai-chatbot-development", "crm-automation"],
    solutions: ["ai-receptionist", "ai-appointment-booking"],
    faqs: [{ q: "Will the AI give plumbing advice?", a: "Only approved safety guidance you provide (for example, how to turn off the water main). It won't diagnose problems or quote prices you haven't approved." }],
  },
  {
    slug: "hvac",
    name: "HVAC",
    short: "Handle seasonal demand spikes and automate maintenance-plan reminders.",
    icon: "thermo",
    intro:
      "HVAC demand spikes with the weather. The first heatwave or cold snap brings a flood of calls that small offices can't absorb, while maintenance plans need steady, timely reminders.",
    problems: [
      { title: "Seasonal call surges", text: "Demand can multiply overnight when the weather turns." },
      { title: "Maintenance renewals", text: "Annual service reminders are easy to forget." },
      { title: "Long sales cycles", text: "System replacements need several touches before a decision." },
    ],
    workflows: [
      { title: "Maintenance reminder", steps: ["Service anniversary approaches", "Consented customer receives a reminder", "Customer picks a slot online", "Booking appears on the technician calendar"] },
    ],
    integrations: ["HubSpot", "GoHighLevel", "Google Calendar", "n8n"],
    services: ["crm-automation", "hubspot-automation", "ai-business-automation"],
    solutions: ["automated-follow-ups", "ai-appointment-booking", "ai-receptionist"],
    faqs: [{ q: "Can reminders respect consent rules?", a: "Yes. Messages only go to contacts with recorded consent for that channel, and opt-outs stop all future reminders." }],
  },
  {
    slug: "roofing",
    name: "Roofing",
    short: "Qualify inspection requests and keep high-value quotes moving to a decision.",
    icon: "roof",
    intro:
      "Roofing jobs are high value and often time-sensitive after storms. Leads need fast qualification, inspections need scheduling, and large quotes need patient, consistent follow-up.",
    problems: [
      { title: "Storm-season lead spikes", text: "Enquiry volume jumps after severe weather." },
      { title: "Unqualified inspection requests", text: "Site visits are expensive when the lead isn't a fit." },
      { title: "Long decision cycles", text: "Homeowners compare quotes and need reminders." },
    ],
    workflows: [
      { title: "Inspection qualification", steps: ["Homeowner requests an inspection", "Assistant collects roof type, issue and location", "Out-of-area requests receive a polite response", "Qualified requests are offered inspection slots"] },
    ],
    integrations: ["HubSpot", "GoHighLevel", "Google Calendar", "Zapier"],
    services: ["crm-automation", "hubspot-automation", "gohighlevel-automation"],
    solutions: ["ai-lead-qualification", "automated-follow-ups"],
    faqs: [{ q: "Can it handle insurance-claim questions?", a: "It can share general information you approve and route claim questions to your team. It won't give insurance advice." }],
  },
  {
    slug: "electrical-contractors",
    name: "Electrical Contractors",
    short: "Organise commercial and residential requests, compliance paperwork and scheduling.",
    icon: "bolt",
    intro:
      "Electrical contractors juggle residential call-outs, commercial projects and compliance paperwork. Admin time competes directly with billable work.",
    problems: [
      { title: "Mixed job types", text: "Residential and commercial requests need different handling." },
      { title: "Paperwork overhead", text: "Certificates and documentation take time to produce and file." },
      { title: "Scheduling complexity", text: "Coordinating crews across sites is manual." },
    ],
    workflows: [
      { title: "Job completion paperwork", steps: ["Technician marks job complete", "Document template is pre-filled from job data", "Office reviews and approves", "Customer receives documents and a review request"] },
    ],
    integrations: ["n8n", "Google Workspace", "Microsoft 365", "Zapier"],
    services: ["business-process-automation", "ai-business-automation", "crm-automation"],
    solutions: ["client-onboarding", "automated-follow-ups"],
    faqs: [{ q: "Can automation produce compliance certificates?", a: "It can pre-fill templates from job data to save time, but a qualified person should always review and sign compliance documents." }],
  },
  {
    slug: "beauty-salons",
    name: "Beauty Salons",
    short: "Fill the appointment book, cut no-shows and answer DMs around the clock.",
    icon: "scissors",
    intro:
      "Salons live and die by the appointment book. Stylists can't answer messages mid-service, no-shows cost real money, and many clients book late in the evening.",
    problems: [
      { title: "Messages during appointments", text: "DMs and calls go unanswered while staff are with clients." },
      { title: "No-shows and late cancellations", text: "Empty chairs are lost revenue." },
      { title: "Rebooking", text: "Clients forget to book their next visit." },
    ],
    workflows: [
      { title: "Rebooking reminder", steps: ["Appointment completed", "Rebooking reminder scheduled for the usual interval", "Consented client receives a booking link", "Booking syncs to the salon calendar"] },
    ],
    integrations: ["GoHighLevel", "Fresha / Square (where supported)", "Instagram messaging (where available)", "Google Calendar"],
    services: ["ai-chatbot-development", "gohighlevel-automation", "ai-business-automation"],
    solutions: ["ai-appointment-booking", "automated-follow-ups", "ai-customer-support"],
    faqs: [{ q: "Does this replace my booking software?", a: "No. We connect to your existing booking platform where it supports integration." }],
  },
  {
    slug: "spas-wellness",
    name: "Spas and Wellness",
    short: "Guide clients to the right treatment and automate intake and aftercare.",
    icon: "spa",
    intro:
      "Spas and wellness businesses offer many treatments with different durations, preparation steps and intake requirements. Clients need guidance, and staff need complete intake information before the appointment.",
    problems: [
      { title: "Treatment questions", text: "Clients aren't sure which treatment suits them." },
      { title: "Incomplete intake", text: "Forms are filled in at the front desk, delaying appointments." },
      { title: "Aftercare and retention", text: "Follow-up care instructions and rebooking are inconsistent." },
    ],
    workflows: [
      { title: "Pre-visit intake", steps: ["Booking confirmed", "Client receives a secure intake form", "Incomplete forms trigger a reminder", "Staff see completed intake before the visit"] },
    ],
    integrations: ["GoHighLevel", "Google Calendar", "Typeform / Jotform", "n8n"],
    services: ["ai-chatbot-development", "gohighlevel-automation"],
    solutions: ["ai-appointment-booking", "client-onboarding", "ai-customer-support"],
    faqs: [{ q: "Is health information handled safely?", a: "We minimise what's collected, avoid sending sensitive information through the chatbot, and use secure form tools. Specific regulatory requirements should be confirmed with your advisor." }],
  },
  {
    slug: "consulting-professional-services",
    name: "Consulting & Professional Services",
    short: "Qualify prospects, automate onboarding and reclaim non-billable hours.",
    icon: "briefcase",
    intro:
      "Consultants and professional firms sell expertise by the hour. Every hour spent on scheduling, onboarding paperwork and status updates is an hour not billed.",
    problems: [
      { title: "Unqualified discovery calls", text: "Time is spent on prospects who aren't a fit." },
      { title: "Manual onboarding", text: "Contracts, questionnaires and kickoff scheduling are handled by hand." },
      { title: "Status update overhead", text: "Clients ask for updates that could be automated." },
    ],
    workflows: [
      { title: "Client onboarding", steps: ["Proposal accepted", "Contract and questionnaire sent automatically", "Kickoff call booking link shared", "Project workspace created and team notified"] },
    ],
    integrations: ["HubSpot", "Calendly", "Google Workspace", "Notion", "n8n", "OpenAI API"],
    services: ["ai-agent-development", "business-process-automation", "hubspot-automation"],
    solutions: ["ai-lead-qualification", "client-onboarding"],
    faqs: [{ q: "Can AI help prepare proposals?", a: "Yes — it can draft a first version from your discovery notes and templates. You review and finalise every proposal." }],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
