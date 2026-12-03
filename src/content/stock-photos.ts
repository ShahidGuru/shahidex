/**
 * Free stock photos (Unsplash licence: free for commercial use, no attribution
 * required — credit kept here anyway). Keyed by the local image slot path the
 * site already uses (see `img` in components/home/design-sections.tsx).
 * A real file in /public at the same path always wins over the stock photo.
 *
 * Only add photos marked free on unsplash.com — never Unsplash+ (premium).
 */
export type StockPhoto = { url: string; alt: string; credit: string };

const u = (id: string) => `https://images.unsplash.com/${id}`;

export const stockPhotos: Record<string, StockPhoto> = {
  "/images/industries/dental-practices.jpg": { url: u("photo-1629909613654-28e377c37b09"), alt: "Modern dental office with treatment chair", credit: "Benyamin Bohlouli / Unsplash" },
  "/images/cases/demo-dental-call-assistant.jpg": { url: u("photo-1598256989800-fe5f95da9787"), alt: "Bright dental clinic treatment room", credit: "Atikah Akhtar / Unsplash" },
  "/images/industries/home-services.jpg": { url: u("photo-1749532125405-70950966b0e5"), alt: "Plumber repairing pipework in a bathroom", credit: "bhagya laxmi / Unsplash" },
  "/images/industries/insurance-agencies.jpg": { url: u("photo-1454165804606-c3d57bc86b40"), alt: "Advisor reviewing documents next to a laptop", credit: "Scott Graham / Unsplash" },
  "/images/industries/law-firms.jpg": { url: u("photo-1505664194779-8beaceb93744"), alt: "Law books on a dark wooden shelf", credit: "Giammarco Boscaro / Unsplash" },
  "/images/industries/real-estate.jpg": { url: u("photo-1560518883-ce09059eeffa"), alt: "Miniature house model on a desk", credit: "Tierra Mallorca / Unsplash" },
  "/images/industries/med-spas.jpg": { url: u("photo-1600334089648-b0d9d3028eb2"), alt: "Hot stone massage treatment at a spa", credit: "engin akyurt / Unsplash" },
  "/images/industries/auto-repair.jpg": { url: u("photo-1625047509248-ec889cbff17f"), alt: "Mechanic inspecting a car engine", credit: "Kate Ibragimova / Unsplash" },
  "/images/industries/accounting-firms.jpg": { url: u("photo-1707902665498-a202981fb5ac"), alt: "Desk with a calculator and notebook", credit: "Jakub Żerdzicki / Unsplash" },
  "/images/industries/marketing-agencies.jpg": { url: u("photo-1522071820081-009f0129c71c"), alt: "Team working together on laptops", credit: "Annie Spratt / Unsplash" },
  "/images/industries/ecommerce.jpg": { url: u("photo-1700165644892-3dd6b67b25bc"), alt: "Open shipping boxes ready for orders", credit: "Luke Heibert / Unsplash" },
  "/images/cases/demo-law-firm-intake.jpg": { url: u("photo-1479142506502-19b3a3b7ff33"), alt: "Books in a glass bookcase", credit: "Clarisse Meyer / Unsplash" },
  "/images/cases/demo-contractor-lead-pipeline.jpg": { url: u("photo-1676210134190-3f2c0d5cf58d"), alt: "Technician servicing a water heater", credit: "Timur Shakerzianov / Unsplash" },
  "/images/process-core.jpg": { url: u("photo-1757466762489-52fea38071ad"), alt: "Abstract blue waves of glowing particles", credit: "jonakoh / Unsplash" },
  "/images/blog/what-to-automate-first.jpg": { url: u("photo-1531403009284-440f080d1e12"), alt: "Planning a process on a board", credit: "Alvaro Reyes / Unsplash" },
  "/images/blog/ai-chatbot-vs-ai-receptionist.jpg": { url: u("photo-1553775282-20af80779df7"), alt: "Headset next to a laptop", credit: "Petr Macháček / Unsplash" },
  "/images/blog/crm-pipeline-stages-service-business.jpg": { url: u("photo-1551288049-bebda4e38f71"), alt: "Performance analytics on a laptop screen", credit: "Luke Chesser / Unsplash" },
  "/images/blog/top-crm-integrations-small-business.jpg": { url: u("photo-1460925895917-afdab827c52f"), alt: "Laptop showing business charts", credit: "Carlos Muza / Unsplash" },
  "/images/blog/improve-customer-engagement-with-ai.jpg": { url: u("photo-1626863905121-3b0c0ed7b94c"), alt: "Support team wearing headsets in an office", credit: "Charanjeet Dhiman / Unsplash" },
  "/images/blog/future-of-business-automation.jpg": { url: u("photo-1674027444485-cec3da58eef4"), alt: "Abstract sphere of connected dots and lines", credit: "Growtika / Unsplash" },
  "/images/blog/ai-automation-cost.jpg": { url: u("photo-1709880945165-d2208c6ad2ec"), alt: "Calculator beside a laptop", credit: "Jakub Żerdzicki / Unsplash" },
  "/images/blog/automated-lead-follow-up-guide.jpg": { url: u("photo-1557804506-669a67965ba0"), alt: "Sales team meeting around laptops and a whiteboard", credit: "Austin Distel / Unsplash" },
  "/images/blog/n8n-vs-zapier.jpg": { url: u("photo-1526628953301-3e589a6a8b74"), alt: "Monitoring dashboard on a screen", credit: "Stephen Dawson / Unsplash" },
  "/images/blog/virtual-receptionist-vs-ai-receptionist.jpg": { url: u("photo-1497366754035-f200968a6e72"), alt: "Modern office hallway with glass doors", credit: "Nastuh Abootalebi / Unsplash" },
  "/images/blog/what-are-ai-agents.jpg": { url: u("photo-1697577418970-95d99b5a55cf"), alt: "AI computer chip", credit: "Igor Omilaev / Unsplash" },
  "/images/blog/what-is-an-ai-receptionist.jpg": { url: u("photo-1677442135703-1787eea5ce01"), alt: "Circuit board with a brain illustration", credit: "Steve A Johnson / Unsplash" },
  "/images/blog/what-is-crm-automation.jpg": { url: u("photo-1519389950473-47ba0277781c"), alt: "Team at a table with laptops", credit: "Marvin Meyer / Unsplash" },
  "/images/blog/what-is-workflow-automation.jpg": { url: u("photo-1676276374803-36e48196d5ac"), alt: "Whiteboard covered with sticky notes", credit: "Walls.io / Unsplash" },
  "/images/blog/ai-automation-for-small-business.jpg": { url: u("photo-1522071820081-009f0129c71c"), alt: "Small team working together on laptops", credit: "Annie Spratt / Unsplash" },
  "/images/blog/ai-chatbot-for-business.jpg": { url: u("photo-1626863905121-3b0c0ed7b94c"), alt: "Support team with headsets helping customers", credit: "Charanjeet Dhiman / Unsplash" },
  "/images/blog/ai-chatbot-development-cost.jpg": { url: u("photo-1554224154-26032ffc0d07"), alt: "Phone, pen and finance documents on a desk", credit: "Kelly Sikkema / Unsplash" },
  "/images/blog/ai-receptionist-for-small-business.jpg": { url: u("photo-1553775282-20af80779df7"), alt: "Headset beside a laptop for answering calls", credit: "Petr Macháček / Unsplash" },
  "/images/blog/automate-appointment-booking-with-ai.jpg": { url: u("photo-1598256989800-fe5f95da9787"), alt: "Bright clinic treatment room ready for the next appointment", credit: "Atikah Akhtar / Unsplash" },
  "/images/blog/what-does-an-ai-automation-agency-do.jpg": { url: u("photo-1531403009284-440f080d1e12"), alt: "Mapping a business process on a board", credit: "Alvaro Reyes / Unsplash" },
  "/images/blog/speed-to-lead.jpg": { url: u("photo-1551288049-bebda4e38f71"), alt: "Speed to lead", credit: "Unsplash" },
  "/images/blog/business-process-automation-guide.jpg": { url: u("photo-1454165804606-c3d57bc86b40"), alt: "Business process automation guide", credit: "Unsplash" },
  "/images/blog/make-vs-zapier.jpg": { url: u("photo-1460925895917-afdab827c52f"), alt: "Make vs zapier", credit: "Unsplash" },
  "/images/blog/ai-chatbots-lead-generation-qualification.jpg": { url: u("photo-1676276374803-36e48196d5ac"), alt: "Ai chatbots lead generation qualification", credit: "Unsplash" },
  "/images/blog/automate-customer-onboarding.jpg": { url: u("photo-1522071820081-009f0129c71c"), alt: "Automate customer onboarding", credit: "Unsplash" },
  "/images/blog/crm-integration-guide.jpg": { url: u("photo-1519389950473-47ba0277781c"), alt: "Crm integration guide", credit: "Unsplash" },
  "/images/blog/ai-automation-healthcare-practices.jpg": { url: u("photo-1600334089648-b0d9d3028eb2"), alt: "Ai automation healthcare practices", credit: "Unsplash" },
  "/images/blog/business-automation-roi.jpg": { url: u("photo-1554224154-26032ffc0d07"), alt: "Business automation roi", credit: "Unsplash" },
  "/images/blog/automate-workflows-with-n8n.jpg": { url: u("photo-1709880945165-d2208c6ad2ec"), alt: "Automate workflows with n8n", credit: "Unsplash" },
  "/images/blog/ai-chatbot-for-law-firms.jpg": { url: u("photo-1505664194779-8beaceb93744"), alt: "Ai chatbot for law firms", credit: "Unsplash" },
  "/images/blog/automate-sales-pipeline.jpg": { url: u("photo-1557804506-669a67965ba0"), alt: "Automate sales pipeline", credit: "Unsplash" },
  "/images/blog/ai-chatbot-vs-live-chat.jpg": { url: u("photo-1553775282-20af80779df7"), alt: "Ai chatbot vs live chat", credit: "Unsplash" },
  "/images/blog/automate-invoice-processing.jpg": { url: u("photo-1497366754035-f200968a6e72"), alt: "Automate invoice processing", credit: "Unsplash" },
  "/images/blog/ai-automation-home-services.jpg": { url: u("photo-1625047509248-ec889cbff17f"), alt: "Ai automation home services", credit: "Unsplash" },
  "/images/blog/ai-agent-use-cases.jpg": { url: u("photo-1677442135703-1787eea5ce01"), alt: "Ai agent use cases", credit: "Unsplash" },
  "/images/blog/lead-capture-automation.jpg": { url: u("photo-1460925895917-afdab827c52f"), alt: "Lead capture automation", credit: "Unsplash" },
  "/images/blog/ai-automation-real-estate.jpg": { url: u("photo-1560518883-ce09059eeffa"), alt: "Ai automation real estate", credit: "Unsplash" },
  "/images/blog/ai-vs-manual-lead-qualification.jpg": { url: u("photo-1531403009284-440f080d1e12"), alt: "Ai vs manual lead qualification", credit: "Unsplash" },
  "/images/blog/build-ai-customer-support-agent.jpg": { url: u("photo-1626863905121-3b0c0ed7b94c"), alt: "Build ai customer support agent", credit: "Unsplash" },
  "/images/blog/monitor-maintain-automation.jpg": { url: u("photo-1526628953301-3e589a6a8b74"), alt: "Monitor maintain automation", credit: "Unsplash" },
  "/images/blog/n8n-vs-make-vs-zapier.jpg": { url: u("photo-1697577418970-95d99b5a55cf"), alt: "N8n vs make vs zapier", credit: "Unsplash" },
  "/images/blog/ai-automation-pricing-models.jpg": { url: u("photo-1554224154-26032ffc0d07"), alt: "Ai automation pricing models", credit: "Unsplash" },
};

export const stockPhoto = (src: string): StockPhoto | undefined => stockPhotos[src];
