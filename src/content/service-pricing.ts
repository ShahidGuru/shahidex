/**
 * Per-service pricing packages. Edit prices/features here — the service pages, /pricing and the order form all read this file.
 * Prices are USD starting prices for a defined scope; final invoices are issued via Contra after a short scope check.
 * Third-party subscriptions (platforms, AI usage, telephony, hosting, apps) are billed separately unless stated.
 */
export type ServicePackage = {
  name: string;
  price: number;
  billing: "one-off" | "monthly";
  delivery: string; // typical delivery time
  bestFor: string;
  features: string[];
  popular?: boolean;
};

export const servicePricing: Record<string, ServicePackage[]> = {
  "ai-automation": [
    { name: "Starter", price: 250, billing: "one-off", delivery: "3–5 days", bestFor: "One repetitive task", features: ["1 workflow, up to 5 steps", "2 connected tools", "Error alerts", "Handover documentation", "14 days of support"] },
    { name: "Growth", price: 500, billing: "one-off", delivery: "1–2 weeks", bestFor: "A complete process", popular: true, features: ["Up to 3 linked workflows", "1 AI step (classify, extract or draft)", "Logging and retries", "Up to 5 connected tools", "30 days of support"] },
    { name: "Advanced", price: 1000, billing: "one-off", delivery: "2–4 weeks", bestFor: "Multi-system operations", features: ["Multi-system automation", "Several AI steps with confidence checks", "Human approval steps", "Monitoring dashboard", "Team training session", "30 days of support"] },
  ],
  "workflow-automation": [
    { name: "Single Workflow", price: 200, billing: "one-off", delivery: "2–4 days", bestFor: "Connecting two apps", features: ["1 workflow in n8n, Make, Zapier or Power Automate", "Up to 3 apps", "Error notifications", "Short handover video"] },
    { name: "Multi-Workflow", price: 450, billing: "one-off", delivery: "1–2 weeks", bestFor: "Several daily tasks", popular: true, features: ["Up to 4 workflows", "Webhooks and API calls", "Retries and error workflow", "Execution logging", "Documentation"] },
    { name: "Operations Suite", price: 900, billing: "one-off", delivery: "2–3 weeks", bestFor: "Team-wide automation", features: ["Up to 10 workflows", "Shared error handling and alerting", "Weekly owner report automation", "Platform cost review", "Team training"] },
  ],
  "business-process-automation": [
    { name: "Process Audit", price: 300, billing: "one-off", delivery: "1 week", bestFor: "A low-risk first step", features: ["Process mapping workshop", "Bottleneck and time-cost analysis", "Prioritised automation roadmap", "Tool recommendations", "Fee credited in full against your build"] },
    { name: "Process Automation", price: 750, billing: "one-off", delivery: "2–3 weeks", bestFor: "One end-to-end process", popular: true, features: ["Audit + redesign of 1 process", "Automation across up to 5 tools", "Approval steps", "SOP documentation", "30 days of support"] },
    { name: "End-to-End", price: 1500, billing: "one-off", delivery: "4–6 weeks", bestFor: "Several connected processes", features: ["Up to 3 processes redesigned and automated", "Document processing where needed", "Reporting dashboard", "Team training", "60 days of support"] },
  ],
  "api-integration": [
    { name: "Single Integration", price: 250, billing: "one-off", delivery: "3–5 days", bestFor: "One app-to-app connection", features: ["1 API or webhook integration", "Field mapping", "Signed webhooks / secure keys", "Error alerts"] },
    { name: "Multi-System", price: 600, billing: "one-off", delivery: "1–2 weeks", bestFor: "Connecting your stack", popular: true, features: ["Up to 4 integrations", "OpenAI or other AI API", "Retries and idempotency", "Logging", "Documentation"] },
    { name: "Custom API", price: 1200, billing: "one-off", delivery: "2–4 weeks", bestFor: "Bespoke middleware", features: ["Custom API or middleware service", "Authentication and rate limiting", "Hosting set-up", "Monitoring", "30 days of support"] },
  ],
  "ai-chatbot-development": [
    { name: "Website Assistant", price: 299, billing: "one-off", delivery: "3–5 days", bestFor: "Answering FAQs 24/7", features: ["Chatbot on your website", "Trained on your approved content", "Human hand-off", "Conversation logs"] },
    { name: "Lead Generation", price: 599, billing: "one-off", delivery: "1–2 weeks", bestFor: "Capturing qualified leads", popular: true, features: ["Everything in Website Assistant", "Lead qualification questions", "CRM capture", "Email/WhatsApp alerts", "30 days of tuning"] },
    { name: "Booking & Actions", price: 999, billing: "one-off", delivery: "2–3 weeks", bestFor: "Bookings and custom actions", features: ["Everything in Lead Generation", "Appointment booking", "WhatsApp channel", "Custom actions via API", "Analytics dashboard"] },
  ],
  "ai-agent-development": [
    { name: "Single-Task Agent", price: 600, billing: "one-off", delivery: "1–2 weeks", bestFor: "One well-defined job", features: ["1 agent with up to 3 tools", "Approved data sources", "Human approval for actions", "Test set of real examples"] },
    { name: "Multi-Tool Agent", price: 1200, billing: "one-off", delivery: "2–4 weeks", bestFor: "Support or sales agent", popular: true, features: ["Up to 8 tools/integrations", "Memory and context", "Guardrails and logging", "Evaluation report", "30 days of tuning"] },
    { name: "Agent System", price: 2500, billing: "one-off", delivery: "4–8 weeks", bestFor: "Several coordinated agents", features: ["Multiple agents with roles", "Approval queue", "Monitoring dashboard", "Security review", "60 days of support"] },
  ],
  "ai-receptionist": [
    { name: "After-Hours", price: 399, billing: "one-off", delivery: "1 week", bestFor: "Never missing night calls", features: ["AI answers after hours or when busy", "Approved FAQ script", "Message taking + call summaries", "Email/WhatsApp alerts"] },
    { name: "Booking Receptionist", price: 799, billing: "one-off", delivery: "1–2 weeks", bestFor: "Booking appointments by phone", popular: true, features: ["Everything in After-Hours", "Calendar booking & rescheduling", "Urgent-call transfer", "CRM records", "30 days of tuning"] },
    { name: "Full Front Desk", price: 1499, billing: "one-off", delivery: "2–3 weeks", bestFor: "24/7 phone + chat", features: ["Voice + website chat + WhatsApp", "Multi-location routing", "Lead qualification", "Analytics", "60 days of support"] },
  ],
  "crm-automation": [
    { name: "Pipeline Setup", price: 299, billing: "one-off", delivery: "3–5 days", bestFor: "Getting organised", features: ["Pipeline stages and fields", "Lead capture from forms", "Owner assignment", "Basic reporting"] },
    { name: "Follow-Up Automation", price: 599, billing: "one-off", delivery: "1–2 weeks", bestFor: "Never losing a lead", popular: true, features: ["Everything in Pipeline Setup", "Instant replies", "Follow-up sequences with stop rules", "Task reminders", "Email/SMS/WhatsApp templates"] },
    { name: "Complete Sales Automation", price: 1200, billing: "one-off", delivery: "2–4 weeks", bestFor: "A full sales system", features: ["Everything in Follow-Up", "Lead scoring", "Proposal & invoice integration", "Dashboards", "Team training"] },
  ],
  "crm-integration": [
    { name: "Single Sync", price: 250, billing: "one-off", delivery: "3–5 days", bestFor: "Connecting one tool", features: ["1 integration (forms, booking or accounting)", "Field mapping", "Duplicate prevention", "Error alerts"] },
    { name: "Multi-App", price: 550, billing: "one-off", delivery: "1–2 weeks", bestFor: "A connected CRM", popular: true, features: ["Up to 4 integrations", "Two-way sync rules", "UTM/source capture", "Documentation"] },
    { name: "Migration + Integration", price: 1100, billing: "one-off", delivery: "2–4 weeks", bestFor: "Moving to a new CRM", features: ["Data export, clean-up and import", "Up to 6 integrations", "Test migration", "Team training", "30 days of support"] },
  ],
  "follow-up-boss-automation": [
    { name: "Lead Routing Setup", price: 249, billing: "one-off", delivery: "3–5 days", bestFor: "Getting every lead to an agent", features: ["Lead flow rules for up to 5 sources", "Ponds and reassignment rules", "Stages and core smart lists", "Test with sample leads", "Handover notes"] },
    { name: "Setup & Automation", price: 549, billing: "one-off", delivery: "1–2 weeks", bestFor: "A complete Follow Up Boss build", popular: true, features: ["Everything in Lead Routing Setup", "Up to 5 Automations for follow-up and reassignment", "2 Zapier or Make connections", "Duplicate and stage clean-up", "Handover video", "30 days of support"] },
    { name: "Team System", price: 999, billing: "one-off", delivery: "2–3 weeks", bestFor: "Teams with many sources and agents", features: ["Everything in Setup & Automation", "Up to 6 Zapier, Make or API connections", "Agent groups and round-robin rules", "Reporting smart lists for the team lead", "Team training session", "30 days of support"] },
  ],
  "document-form-automation": [
    { name: "Single Form or Template", price: 49, billing: "one-off", delivery: "1–3 days", bestFor: "One form or document", features: ["One form, fillable PDF or signing template", "One round of changes"] },
    { name: "Form to Signed Document", price: 249, billing: "one-off", delivery: "3–5 days", bestFor: "One complete document flow", popular: true, features: ["One form", "One document", "Signature", "Storage", "Email alerts"] },
    { name: "Full Client Intake System", price: 599, billing: "one-off", delivery: "1–2 weeks", bestFor: "A complete intake process", features: ["Up to three forms", "Two documents", "CRM link", "Reminders", "Handover video"] },
  ],
  "jotform-setup": [
    { name: "Single Form", price: 49, billing: "one-off", delivery: "1\u20133 days", bestFor: "One form or one fillable PDF", features: ["One form built or rebuilt", "Logic and validation", "One round of changes"] },
    { name: "Connected Form", price: 149, billing: "one-off", delivery: "3\u20135 days", bestFor: "A form that does the follow-up", popular: true, features: ["Up to 2 forms", "Responses to your CRM or sheet", "Confirmation and alert emails", "Handover notes"] },
    { name: "Form System", price: 349, billing: "one-off", delivery: "1\u20132 weeks", bestFor: "Several forms and documents", features: ["Up to 5 forms", "PDF or document output", "CRM and storage connections", "Reminders", "Handover video"] },
  ],
  "typeform-setup": [
    { name: "Single Form", price: 49, billing: "one-off", delivery: "1\u20133 days", bestFor: "One form or one fillable PDF", features: ["One form built or rebuilt", "Logic and validation", "One round of changes"] },
    { name: "Connected Form", price: 149, billing: "one-off", delivery: "3\u20135 days", bestFor: "A form that does the follow-up", popular: true, features: ["Up to 2 forms", "Responses to your CRM or sheet", "Confirmation and alert emails", "Handover notes"] },
    { name: "Form System", price: 349, billing: "one-off", delivery: "1\u20132 weeks", bestFor: "Several forms and documents", features: ["Up to 5 forms", "PDF or document output", "CRM and storage connections", "Reminders", "Handover video"] },
  ],
  "google-forms-automation": [
    { name: "Single Form", price: 49, billing: "one-off", delivery: "1\u20133 days", bestFor: "One form or one fillable PDF", features: ["One form built or rebuilt", "Logic and validation", "One round of changes"] },
    { name: "Connected Form", price: 149, billing: "one-off", delivery: "3\u20135 days", bestFor: "A form that does the follow-up", popular: true, features: ["Up to 2 forms", "Responses to your CRM or sheet", "Confirmation and alert emails", "Handover notes"] },
    { name: "Form System", price: 349, billing: "one-off", delivery: "1\u20132 weeks", bestFor: "Several forms and documents", features: ["Up to 5 forms", "PDF or document output", "CRM and storage connections", "Reminders", "Handover video"] },
  ],
  "fillable-pdf-forms": [
    { name: "Single Form", price: 49, billing: "one-off", delivery: "1\u20133 days", bestFor: "One form or one fillable PDF", features: ["One form built or rebuilt", "Logic and validation", "One round of changes"] },
    { name: "Connected Form", price: 149, billing: "one-off", delivery: "3\u20135 days", bestFor: "A form that does the follow-up", popular: true, features: ["Up to 2 forms", "Responses to your CRM or sheet", "Confirmation and alert emails", "Handover notes"] },
    { name: "Form System", price: 349, billing: "one-off", delivery: "1\u20132 weeks", bestFor: "Several forms and documents", features: ["Up to 5 forms", "PDF or document output", "CRM and storage connections", "Reminders", "Handover video"] },
  ],
  "docusign-setup": [
    { name: "Template Setup", price: 99, billing: "one-off", delivery: "2\u20134 days", bestFor: "Your first templates", features: ["Up to 2 templates", "Fields, roles and signing order", "Reminders and branding"] },
    { name: "Automated Signing", price: 249, billing: "one-off", delivery: "1 week", bestFor: "Documents sent automatically", popular: true, features: ["Up to 4 templates", "Filled from your CRM or form", "Signed copies filed automatically", "Handover notes"] },
    { name: "Full Document Workflow", price: 499, billing: "one-off", delivery: "2 weeks", bestFor: "Every client document", features: ["Up to 10 templates", "CRM and form connections", "Approvals and reminders", "Team training", "30 days of support"] },
  ],
  "pandadoc-setup": [
    { name: "Template Setup", price: 99, billing: "one-off", delivery: "2\u20134 days", bestFor: "Your first templates", features: ["Up to 2 templates", "Fields, roles and signing order", "Reminders and branding"] },
    { name: "Automated Signing", price: 249, billing: "one-off", delivery: "1 week", bestFor: "Documents sent automatically", popular: true, features: ["Up to 4 templates", "Filled from your CRM or form", "Signed copies filed automatically", "Handover notes"] },
    { name: "Full Document Workflow", price: 499, billing: "one-off", delivery: "2 weeks", bestFor: "Every client document", features: ["Up to 10 templates", "CRM and form connections", "Approvals and reminders", "Team training", "30 days of support"] },
  ],
  "monday-com-setup": [
    { name: "Quick Start", price: 149, billing: "one-off", delivery: "3\u20135 days", bestFor: "A clean starting setup", features: ["1 team or workflow", "Board or project structure", "Up to 3 automations", "Short training video"] },
    { name: "Team Setup", price: 399, billing: "one-off", delivery: "1\u20132 weeks", bestFor: "A full team workspace", popular: true, features: ["Up to 3 workflows", "Custom fields, views and templates", "Up to 10 automations", "Dashboard", "Live training session"] },
    { name: "Business System", price: 799, billing: "one-off", delivery: "2\u20134 weeks", bestFor: "Several teams, connected", features: ["Workspace design for several teams", "Integrations with your other tools", "Migration from your current tool", "Dashboards for managers", "30 days of support"] },
  ],
  "clickup-setup": [
    { name: "Quick Start", price: 149, billing: "one-off", delivery: "3\u20135 days", bestFor: "A clean starting setup", features: ["1 team or workflow", "Board or project structure", "Up to 3 automations", "Short training video"] },
    { name: "Team Setup", price: 399, billing: "one-off", delivery: "1\u20132 weeks", bestFor: "A full team workspace", popular: true, features: ["Up to 3 workflows", "Custom fields, views and templates", "Up to 10 automations", "Dashboard", "Live training session"] },
    { name: "Business System", price: 799, billing: "one-off", delivery: "2\u20134 weeks", bestFor: "Several teams, connected", features: ["Workspace design for several teams", "Integrations with your other tools", "Migration from your current tool", "Dashboards for managers", "30 days of support"] },
  ],
  "notion-setup": [
    { name: "Quick Start", price: 149, billing: "one-off", delivery: "3\u20135 days", bestFor: "A clean starting setup", features: ["1 team or workflow", "Board or project structure", "Up to 3 automations", "Short training video"] },
    { name: "Team Setup", price: 399, billing: "one-off", delivery: "1\u20132 weeks", bestFor: "A full team workspace", popular: true, features: ["Up to 3 workflows", "Custom fields, views and templates", "Up to 10 automations", "Dashboard", "Live training session"] },
    { name: "Business System", price: 799, billing: "one-off", delivery: "2\u20134 weeks", bestFor: "Several teams, connected", features: ["Workspace design for several teams", "Integrations with your other tools", "Migration from your current tool", "Dashboards for managers", "30 days of support"] },
  ],
  "asana-setup": [
    { name: "Quick Start", price: 149, billing: "one-off", delivery: "3\u20135 days", bestFor: "A clean starting setup", features: ["1 team or workflow", "Board or project structure", "Up to 3 automations", "Short training video"] },
    { name: "Team Setup", price: 399, billing: "one-off", delivery: "1\u20132 weeks", bestFor: "A full team workspace", popular: true, features: ["Up to 3 workflows", "Custom fields, views and templates", "Up to 10 automations", "Dashboard", "Live training session"] },
    { name: "Business System", price: 799, billing: "one-off", delivery: "2\u20134 weeks", bestFor: "Several teams, connected", features: ["Workspace design for several teams", "Integrations with your other tools", "Migration from your current tool", "Dashboards for managers", "30 days of support"] },
  ],
  "trello-setup": [
    { name: "Quick Start", price: 149, billing: "one-off", delivery: "3\u20135 days", bestFor: "A clean starting setup", features: ["1 team or workflow", "Board or project structure", "Up to 3 automations", "Short training video"] },
    { name: "Team Setup", price: 399, billing: "one-off", delivery: "1\u20132 weeks", bestFor: "A full team workspace", popular: true, features: ["Up to 3 workflows", "Custom fields, views and templates", "Up to 10 automations", "Dashboard", "Live training session"] },
    { name: "Business System", price: 799, billing: "one-off", delivery: "2\u20134 weeks", bestFor: "Several teams, connected", features: ["Workspace design for several teams", "Integrations with your other tools", "Migration from your current tool", "Dashboards for managers", "30 days of support"] },
  ],
  "jira-setup": [
    { name: "Quick Start", price: 149, billing: "one-off", delivery: "3\u20135 days", bestFor: "A clean starting setup", features: ["1 team or workflow", "Board or project structure", "Up to 3 automations", "Short training video"] },
    { name: "Team Setup", price: 399, billing: "one-off", delivery: "1\u20132 weeks", bestFor: "A full team workspace", popular: true, features: ["Up to 3 workflows", "Custom fields, views and templates", "Up to 10 automations", "Dashboard", "Live training session"] },
    { name: "Business System", price: 799, billing: "one-off", delivery: "2\u20134 weeks", bestFor: "Several teams, connected", features: ["Workspace design for several teams", "Integrations with your other tools", "Migration from your current tool", "Dashboards for managers", "30 days of support"] },
  ],
  "airtable-setup": [
    { name: "Quick Start", price: 149, billing: "one-off", delivery: "3\u20135 days", bestFor: "A clean starting setup", features: ["1 team or workflow", "Board or project structure", "Up to 3 automations", "Short training video"] },
    { name: "Team Setup", price: 399, billing: "one-off", delivery: "1\u20132 weeks", bestFor: "A full team workspace", popular: true, features: ["Up to 3 workflows", "Custom fields, views and templates", "Up to 10 automations", "Dashboard", "Live training session"] },
    { name: "Business System", price: 799, billing: "one-off", delivery: "2\u20134 weeks", bestFor: "Several teams, connected", features: ["Workspace design for several teams", "Integrations with your other tools", "Migration from your current tool", "Dashboards for managers", "30 days of support"] },
  ],
  "calendly-setup": [
    { name: "Booking Setup", price: 79, billing: "one-off", delivery: "1\u20133 days", bestFor: "Getting bookings online", features: ["Up to 3 appointment types", "Availability and buffers", "Calendar and video links"] },
    { name: "Automated Booking", price: 199, billing: "one-off", delivery: "3\u20135 days", bestFor: "Bookings with follow-up", popular: true, features: ["Up to 6 appointment types", "Intake or routing questions", "Reminders and follow-ups", "CRM connection"] },
    { name: "Team Scheduling", price: 399, billing: "one-off", delivery: "1\u20132 weeks", bestFor: "Teams and routing", features: ["Team and round robin scheduling", "Routing rules", "Payments where supported", "CRM and reporting", "Team training"] },
  ],
  "acuity-scheduling-setup": [
    { name: "Booking Setup", price: 79, billing: "one-off", delivery: "1\u20133 days", bestFor: "Getting bookings online", features: ["Up to 3 appointment types", "Availability and buffers", "Calendar and video links"] },
    { name: "Automated Booking", price: 199, billing: "one-off", delivery: "3\u20135 days", bestFor: "Bookings with follow-up", popular: true, features: ["Up to 6 appointment types", "Intake or routing questions", "Reminders and follow-ups", "CRM connection"] },
    { name: "Team Scheduling", price: 399, billing: "one-off", delivery: "1\u20132 weeks", bestFor: "Teams and routing", features: ["Team and round robin scheduling", "Routing rules", "Payments where supported", "CRM and reporting", "Team training"] },
  ],
  "google-sheets-automation": [
    { name: "Fix or Template", price: 49, billing: "one-off", delivery: "1\u20133 days", bestFor: "One sheet or tracker", features: ["One tracker or fix", "Clean inputs and formulas", "Short instructions"] },
    { name: "Automated Workbook", price: 149, billing: "one-off", delivery: "3\u20135 days", bestFor: "A workbook that updates itself", popular: true, features: ["Imports and clean-up", "Dashboard", "One automation (email, PDF or report)", "Handover notes"] },
    { name: "Reporting System", price: 399, billing: "one-off", delivery: "1\u20132 weeks", bestFor: "Regular reports, hands-free", features: ["Several sources combined", "Scheduled reports", "Several automations", "Documentation and training"] },
  ],
  "excel-automation": [
    { name: "Fix or Template", price: 49, billing: "one-off", delivery: "1\u20133 days", bestFor: "One sheet or tracker", features: ["One tracker or fix", "Clean inputs and formulas", "Short instructions"] },
    { name: "Automated Workbook", price: 149, billing: "one-off", delivery: "3\u20135 days", bestFor: "A workbook that updates itself", popular: true, features: ["Imports and clean-up", "Dashboard", "One automation (email, PDF or report)", "Handover notes"] },
    { name: "Reporting System", price: 399, billing: "one-off", delivery: "1\u20132 weeks", bestFor: "Regular reports, hands-free", features: ["Several sources combined", "Scheduled reports", "Several automations", "Documentation and training"] },
  ],
  "tutoring-business-automation": [
    { name: "Tutor Starter", price: 299, billing: "one-off", delivery: "1 week", bestFor: "Independent tutors", features: ["Enquiry form", "Trial lesson booking", "Payment at booking", "Reminders"] },
    { name: "Tutoring Centre", price: 599, billing: "one-off", delivery: "2 weeks", bestFor: "Centres with several tutors", features: ["Everything in Tutor Starter", "Several tutors and calendars", "Lesson notes", "Parent progress updates", "Team training"] },
  ],
  "school-admissions-consent-forms": [
    { name: "Consent Forms", price: 249, billing: "one-off", delivery: "1 week", bestFor: "Trip and activity consent", features: ["Up to 3 consent forms", "E-signature", "Missing-replies list", "Automatic reminders"] },
    { name: "Admissions & Consent", price: 599, billing: "one-off", delivery: "2\u20133 weeks", bestFor: "A full online admissions process", features: ["Admission form with uploads", "Up to 6 consent forms", "Office review list", "Accessible PDFs of key documents", "Staff training"] },
  ],
  "online-course-setup": [
    { name: "Course Launch", price: 399, billing: "one-off", delivery: "1\u20132 weeks", bestFor: "Your first course", features: ["Platform setup", "Up to 20 lessons uploaded", "Checkout and payments", "Welcome email", "Quiz and certificate"] },
    { name: "Course Business", price: 799, billing: "one-off", delivery: "2\u20133 weeks", bestFor: "Several courses or a membership", features: ["Everything in Course Launch", "Up to 3 courses", "Drip emails", "Email list connection", "Coupons and payment plans"] },
  ],
  "student-planners-and-tool-training": [
    { name: "Planner", price: 19, billing: "one-off", delivery: "1\u20132 days", bestFor: "A ready planner", features: ["Study, revision or thesis planner", "Excel, Google Sheets or Notion", "Setup instructions"] },
    { name: "Live Training", price: 39, billing: "one-off", delivery: "Book a time", bestFor: "One hour, one to one", features: ["Live session in Excel, Notion or AI tools", "Practice with your own planner", "Notes after the session"] },
  ],
  "website-development": [
    { name: "Starter Website", price: 499, billing: "one-off", delivery: "1–2 weeks", bestFor: "New or small businesses", features: ["Up to 5 pages", "Mobile-first design", "Contact form + WhatsApp button", "Basic on-page SEO", "Analytics set-up"] },
    { name: "Business Website", price: 999, billing: "one-off", delivery: "2–4 weeks", bestFor: "Lead-generating site", popular: true, features: ["Up to 12 pages + blog", "Custom design in your brand", "CRM-connected forms and booking", "Technical SEO and schema", "CMS training"] },
    { name: "Premium Website", price: 1999, billing: "one-off", delivery: "4–6 weeks", bestFor: "Custom, high-performance site", features: ["Up to 25 pages, Next.js or WordPress", "Custom animations and components", "AI chatbot integration", "Core Web Vitals optimisation", "60 days of support"] },
  ],
  "seo-services": [
    { name: "SEO Audit", price: 199, billing: "one-off", delivery: "5–7 days", bestFor: "Finding what holds you back", features: ["Technical SEO crawl", "On-page review of key pages", "Keyword opportunities", "Prioritised action plan"] },
    { name: "Growth SEO", price: 349, billing: "monthly", delivery: "Ongoing", bestFor: "Steady organic growth", popular: true, features: ["Technical fixes", "2 human-reviewed articles / month", "On-page optimisation", "Google Business Profile", "Monthly Search Console report"] },
    { name: "Authority SEO", price: 699, billing: "monthly", delivery: "Ongoing", bestFor: "Competitive markets", features: ["Everything in Growth", "5 articles / month", "Content refreshes", "Digital PR & citations", "Conversion tracking review"] },
  ],
  "shopify-store-development": [
    { name: "Store Launch", price: 599, billing: "one-off", delivery: "1–2 weeks", bestFor: "Starting on Shopify", features: ["Theme set-up and branding", "Up to 30 products", "Payments, shipping and taxes", "Essential apps", "Launch checklist"] },
    { name: "Growth Store", price: 1199, billing: "one-off", delivery: "2–4 weeks", bestFor: "Converting more visitors", popular: true, features: ["Custom theme sections", "Up to 200 products / migration", "Email automation (e.g. Klaviyo)", "SEO set-up", "Speed optimisation"] },
    { name: "Custom & Automated", price: 2499, billing: "one-off", delivery: "4–8 weeks", bestFor: "Scaling brands", features: ["Custom theme development", "Shopify Flow automations", "Order-status chatbot", "Accounting & ERP integrations", "60 days of support"] },
  ],
};

export const priceLabel = (p: ServicePackage) => `$${p.price.toLocaleString("en-US")}${p.billing === "monthly" ? "/month" : ""}`;
