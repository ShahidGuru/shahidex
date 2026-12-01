"""Single source of truth for the Shahidex SEO plan (keywords, URL map, 120 briefs).

Run `python3 seo/scripts/build_plan.py` to regenerate every CSV in seo/research, seo/strategy and seo/content.
Metrics policy: Volume / KD / CPC are "N/A" unless verified in a keyword tool. Never fill them by estimate.
"""

RESEARCH_DATE = "2026-12-01"

# ---------------------------------------------------------------- URL architecture
SERVICES = {
    "ai-automation": "AI Automation Services",
    "workflow-automation": "Workflow Automation",
    "ai-chatbot-development": "AI Chatbot Development",
    "ai-receptionist": "AI Receptionist",
    "ai-agent-development": "AI Agent Development",
    "crm-automation": "CRM Automation",
    "crm-integration": "CRM Integration",
    "business-process-automation": "Business Process Automation",
    "api-integration": "API & Webhook Integration",
    "website-development": "Website Development",
    "seo-services": "SEO Services",
    "shopify-store-development": "Shopify Store Development",
}
SOLUTIONS = {
    "automated-lead-follow-up": "Automated Lead Follow-Up",
    "lead-qualification": "Lead Qualification",
    "appointment-booking-automation": "Appointment Booking Automation",
    "customer-support-automation": "Customer Support Automation",
    "customer-onboarding": "Customer Onboarding Automation",
    "sales-pipeline-automation": "Sales Pipeline Automation",
    "document-processing": "Document Processing Automation",
    "email-automation": "Email Automation",
    "crm-data-synchronisation": "CRM Data Synchronisation",
    "invoice-processing": "Invoice Processing Automation",
}
INTEGRATIONS = {
    "openai": "OpenAI", "n8n": "n8n", "zapier": "Zapier", "make": "Make", "power-automate": "Microsoft Power Automate",
    "hubspot": "HubSpot", "gohighlevel": "GoHighLevel", "zoho-crm": "Zoho CRM", "salesforce": "Salesforce", "pipedrive": "Pipedrive",
}
INDUSTRIES = {
    "dental-practices": "Dental Practices", "law-firms": "Law Firms", "real-estate": "Real Estate", "home-services": "Home Services",
    "med-spas": "Med Spas & Aesthetic Clinics", "auto-repair": "Auto Repair", "insurance-agencies": "Insurance Agencies",
    "accounting-firms": "Accounting Firms", "marketing-agencies": "Marketing Agencies", "ecommerce": "E-commerce",
}

# ---------------------------------------------------------------- keyword families
# (primary keyword, intent, target url, content type, trends note, demand evidence 1-5, [related/long-tail])
T_UP = "Rising Jan–Jul 2026 (US/UK/CA); unclear since (Trends data step-change)"
T_NM = "Not measured"
KEYWORDS = [
 # A. AI automation
 ("ai automation", "Commercial", "/services/ai-automation", "Service page", T_UP, 5, ["what is ai automation", "ai automation examples", "ai automation meaning", "ai automation for business"]),
 ("ai automation agency", "Commercial", "/services/ai-automation", "Service page", "Very low relative interest (US 1–3)", 3, ["ai automation company", "ai automation firm", "hire ai automation agency", "ai automation agency near me", "ai automation agency usa", "ai automation agency uk"]),
 ("ai automation services", "Transactional", "/services/ai-automation", "Service page", T_NM, 3, ["ai automation solutions", "ai automation development", "custom ai automation", "ai automation service provider"]),
 ("ai automation consultant", "Commercial", "/services/ai-automation", "Service page", T_NM, 3, ["ai automation consulting", "ai consulting for small business", "ai automation expert"]),
 ("ai automation for small business", "Commercial", "/blog/ai-automation-for-small-business", "Guide", T_NM, 4, ["small business ai automation ideas", "ai tools to automate small business", "how small businesses use ai automation", "ai automation small business examples"]),
 ("ai business automation", "Commercial", "/services/ai-automation", "Service page", T_NM, 3, ["ai for business automation", "business automation with ai", "ai business process automation"]),
 ("ai workflow automation", "Commercial", "/services/workflow-automation", "Service page", T_NM, 3, ["ai workflow automation tools", "ai powered workflow automation", "ai workflow builder"]),
 ("ai process automation", "Informational", "/blog/how-to-automate-business-processes-with-ai", "Guide", T_NM, 2, ["intelligent process automation", "ai driven process automation", "ai rpa"]),
 ("ai automation cost", "Commercial", "/blog/ai-automation-cost", "Guide", T_NM, 4, ["how much does ai automation cost", "ai automation pricing", "ai automation cost small business", "ai automation agency pricing"]),
 ("ai automation tools", "Commercial", "/blog/best-workflow-automation-tools", "Comparison", T_NM, 3, ["ai automation software", "best ai automation tools", "ai automation platforms"]),
 ("business automation services", "Transactional", "/services/business-process-automation", "Service page", "US relative 10–26 (vs ai automation agency 1–3)", 4, ["business automation company", "business automation consultant", "business automation solutions", "small business automation services"]),
 ("business process automation", "Commercial", "/services/business-process-automation", "Service page", T_NM, 4, ["business process automation services", "bpa services", "business process automation examples", "business process automation software", "process automation consulting"]),
 # B. Chatbots
 ("ai chatbot for business", "Commercial", "/blog/ai-chatbot-for-business", "Guide", "US relative avg 22 ('AI chatbot')", 4, ["business ai chatbot", "ai chatbot for my business", "best ai chatbot for business", "ai chatbot for company website"]),
 ("ai chatbot development", "Transactional", "/services/ai-chatbot-development", "Service page", T_NM, 4, ["ai chatbot development company", "ai chatbot development services", "chatbot development agency", "hire chatbot developer"]),
 ("custom ai chatbot", "Transactional", "/services/ai-chatbot-development", "Service page", T_NM, 4, ["custom chatbot development", "build custom ai chatbot", "custom gpt chatbot for business", "bespoke ai chatbot"]),
 ("website ai chatbot", "Commercial", "/blog/add-ai-chatbot-to-website", "Guide", T_NM, 3, ["ai chatbot for website", "add chatbot to website", "website chatbot", "chatbot for wordpress site"]),
 ("customer service chatbot", "Commercial", "/solutions/customer-support-automation", "Solution page", T_NM, 3, ["customer support chatbot", "ai chatbot for customer service", "ai customer support", "support chatbot for small business"]),
 ("ai lead generation chatbot", "Commercial", "/blog/ai-chatbots-lead-generation-qualification", "Guide", T_NM, 2, ["lead generation chatbot", "chatbot for lead qualification", "ai sales chatbot", "lead capture chatbot"]),
 ("openai chatbot development", "Transactional", "/integrations/openai", "Integration page", T_NM, 3, ["chatgpt chatbot for business", "openai api chatbot", "gpt chatbot development", "chatgpt integration services"]),
 ("chatbot integration services", "Transactional", "/services/ai-chatbot-development", "Service page", T_NM, 2, ["chatbot crm integration", "chatbot integration with website", "whatsapp chatbot integration"]),
 ("whatsapp ai chatbot", "Commercial", "/services/ai-chatbot-development", "Service page", T_NM, 3, ["whatsapp chatbot for business", "whatsapp ai assistant", "whatsapp business automation"]),
 ("ai chatbot cost", "Commercial", "/blog/ai-chatbot-development-cost", "Guide", T_NM, 3, ["custom chatbot development cost", "how much does a chatbot cost", "chatbot pricing"]),
 # C. Receptionist & booking
 ("ai receptionist", "Commercial", "/services/ai-receptionist", "Service page", "US relative avg 3; rising queries in UK (NHS) & AU (RingCentral)", 4, ["ai receptionist for small business", "ai phone receptionist", "ai virtual receptionist", "automated receptionist", "ai answering service", "ai receptionist for dental office", "ai receptionist for law firms"]),
 ("virtual receptionist", "Commercial", "/blog/virtual-receptionist-vs-ai-receptionist", "Comparison", T_NM, 4, ["virtual receptionist for business", "virtual receptionist service", "virtual receptionist vs ai receptionist", "answering service vs ai receptionist"]),
 ("ai receptionist cost", "Commercial", "/services/ai-receptionist", "Service page", T_NM, 4, ["ai receptionist pricing", "cheapest ai receptionist", "how much does an ai receptionist cost"]),
 ("ai appointment booking", "Commercial", "/solutions/appointment-booking-automation", "Solution page", T_NM, 3, ["ai booking assistant", "automated appointment scheduling", "ai scheduling assistant", "appointment booking automation"]),
 ("appointment booking chatbot", "Commercial", "/blog/appointment-booking-chatbot", "Guide", T_NM, 2, ["chatbot for appointment booking", "booking chatbot", "salon booking chatbot"]),
 ("appointment reminder automation", "Informational", "/blog/automate-appointment-reminders", "Guide", T_NM, 3, ["automated appointment reminders", "appointment confirmation automation", "reduce no shows automation", "sms appointment reminders"]),
 # D. CRM
 ("crm automation", "Commercial", "/services/crm-automation", "Service page", "US relative avg 4; UK rising 'crm automation tools' +70%", 4, ["crm automation services", "crm automation agency", "crm workflow automation", "crm sales automation", "crm automation tools"]),
 ("crm integration services", "Transactional", "/services/crm-integration", "Service page", T_NM, 3, ["crm integration", "crm integration consultant", "integrate crm with website", "crm data sync"]),
 ("crm consultant", "Commercial", "/blog/crm-consultant-vs-crm-automation-agency", "Comparison", T_NM, 3, ["crm consultant for small business", "crm implementation services", "crm implementation consultant"]),
 ("crm lead management", "Informational", "/blog/automate-crm-lead-management", "Guide", T_NM, 3, ["lead management in crm", "automate lead assignment", "lead routing automation"]),
 ("crm migration services", "Transactional", "/services/crm-integration", "Service page", T_NM, 2, ["crm data migration", "migrate to hubspot", "crm migration checklist"]),
 ("hubspot automation services", "Transactional", "/integrations/hubspot", "Integration page", T_NM, 3, ["hubspot workflow automation", "hubspot automation consultant", "hubspot integration services"]),
 ("gohighlevel automation", "Transactional", "/integrations/gohighlevel", "Integration page", T_NM, 4, ["gohighlevel workflow setup", "gohighlevel expert", "ghl automation", "gohighlevel crm setup"]),
 ("zoho crm automation", "Transactional", "/integrations/zoho-crm", "Integration page", T_NM, 2, ["zoho crm workflow", "zoho crm consultant", "zoho crm integration"]),
 ("salesforce automation services", "Transactional", "/integrations/salesforce", "Integration page", T_NM, 2, ["salesforce flow automation", "salesforce automation consultant"]),
 ("pipedrive automation", "Transactional", "/integrations/pipedrive", "Integration page", T_NM, 2, ["pipedrive workflow automation", "pipedrive integration"]),
 # E. Workflow
 ("workflow automation", "Commercial", "/services/workflow-automation", "Service page", "US relative avg 13; Feb 2026 spike US/UK/CA", 4, ["workflow automation services", "workflow automation agency", "workflow automation consultant", "business workflow automation", "automated business workflows"]),
 ("n8n automation", "Commercial", "/integrations/n8n", "Integration page", "n8n ≈2× Zapier relative interest (US)", 5, ["n8n automation services", "n8n expert", "n8n consultant", "n8n developer", "n8n workflow automation", "n8n ai agent"]),
 ("zapier automation", "Commercial", "/integrations/zapier", "Integration page", "US relative 14–24", 4, ["zapier automation services", "zapier expert", "zapier consultant", "zapier automation examples"]),
 ("make.com automation", "Commercial", "/integrations/make", "Integration page", T_NM, 3, ["make.com automation services", "make.com expert", "make scenarios", "integromat automation"]),
 ("power automate consulting", "Transactional", "/integrations/power-automate", "Integration page", T_NM, 2, ["microsoft power automate consultant", "power automate developer", "power automate examples"]),
 ("api integration services", "Transactional", "/services/api-integration", "Service page", T_NM, 3, ["api integration company", "custom api integration", "webhook integration services", "connect business apps"]),
 ("no-code automation", "Informational", "/blog/how-to-connect-business-apps", "Guide", T_NM, 2, ["no-code automation services", "low-code automation", "no code workflow tools"]),
 # F. Sales & marketing
 ("lead generation automation", "Commercial", "/blog/automate-lead-generation", "Guide", T_NM, 3, ["automated lead generation", "lead generation automation tools", "automate lead generation small business"]),
 ("automated lead follow-up", "Commercial", "/solutions/automated-lead-follow-up", "Solution page", T_NM, 3, ["lead follow up automation", "automated follow up emails", "speed to lead", "automatic lead response"]),
 ("sales pipeline automation", "Commercial", "/solutions/sales-pipeline-automation", "Solution page", T_NM, 3, ["sales automation", "sales automation services", "sales process automation", "automate sales pipeline"]),
 ("lead qualification automation", "Commercial", "/solutions/lead-qualification", "Solution page", T_NM, 2, ["ai lead qualification", "automated lead scoring", "lead qualification chatbot"]),
 ("customer onboarding automation", "Commercial", "/solutions/customer-onboarding", "Solution page", T_NM, 2, ["automated client onboarding", "client onboarding workflow", "onboarding automation"]),
 ("email automation", "Commercial", "/solutions/email-automation", "Solution page", T_NM, 3, ["business email automation", "automated email follow up", "email workflow automation"]),
 ("marketing automation services", "Transactional", "/services/crm-automation", "Service page", T_NM, 3, ["marketing automation agency", "marketing automation consultant"]),
 # G. Agents
 ("ai agents", "Informational", "/blog/what-are-ai-agents", "Guide", "US relative 26→100 Dec 2025–Jun 2026", 5, ["what are ai agents", "ai agents for business", "ai agents examples", "ai agent vs chatbot"]),
 ("ai agent development", "Transactional", "/services/ai-agent-development", "Service page", T_NM, 4, ["ai agent development company", "ai agent development services", "custom ai agents", "build ai agent for business", "ai agent developer"]),
 ("ai sales agent", "Commercial", "/blog/ai-agents-sales-lead-qualification", "Guide", T_NM, 3, ["ai sdr", "ai sales assistant", "ai agent for lead qualification"]),
 ("ai customer service agent", "Commercial", "/blog/build-ai-customer-support-agent", "Guide", T_NM, 3, ["ai support agent", "ai customer support agent", "ai helpdesk agent"]),
 ("custom ai assistant development", "Transactional", "/services/ai-agent-development", "Service page", T_NM, 2, ["custom ai assistant", "ai business assistant", "internal ai assistant"]),
 # H. Websites, SEO & e-commerce (added 2026-12-01)
 ("website development services", "Transactional", "/services/website-development", "Service page", T_NM, 3, ["small business website development", "business website design", "next.js website development", "wordpress website development", "website developer for small business"]),
 ("seo services", "Transactional", "/services/seo-services", "Service page", T_NM, 3, ["seo services for small business", "local seo services", "technical seo audit", "seo agency", "seo consultant"]),
 ("shopify store development", "Transactional", "/services/shopify-store-development", "Service page", T_NM, 3, ["shopify developer", "shopify store setup", "shopify expert", "shopify migration", "shopify automation"]),
 # Back-office solutions
 ("document processing automation", "Commercial", "/solutions/document-processing", "Solution page", T_NM, 3, ["ai document processing", "intelligent document processing", "automate data extraction from pdf", "ocr automation"]),
 ("invoice processing automation", "Commercial", "/solutions/invoice-processing", "Solution page", T_NM, 3, ["automate invoice processing", "ai invoice processing", "accounts payable automation small business", "payment reminder automation"]),
 ("crm data synchronisation", "Informational", "/solutions/crm-data-synchronisation", "Solution page", T_NM, 2, ["crm data sync", "two way sync crm", "sync crm with accounting software"]),
 ("automated reporting", "Informational", "/blog/automate-business-reporting", "Guide", T_NM, 2, ["business reporting automation", "automated kpi reports", "ai reporting"]),
 ("business automation roi", "Commercial", "/blog/business-automation-roi", "Guide", T_NM, 3, ["automation roi calculator", "how to calculate automation roi", "cost of manual work"]),
]

# Comparison keywords (30)
COMPARISONS = [
 "n8n vs zapier", "make vs zapier", "n8n vs make", "n8n vs make vs zapier", "zapier vs power automate", "make vs power automate",
 "hubspot vs gohighlevel", "hubspot vs salesforce for small business", "pipedrive vs hubspot", "zoho crm vs hubspot",
 "ai chatbot vs live chat", "ai agent vs chatbot", "ai receptionist vs virtual receptionist", "ai receptionist vs answering service",
 "workflow automation vs business process automation", "ai automation vs traditional automation", "rpa vs ai automation",
 "custom chatbot vs chatbot software", "build vs buy automation", "crm automation vs marketing automation",
 "ai automation agency vs consultant", "crm consultant vs crm agency", "tidio vs intercom", "voiceflow vs botpress",
 "chatgpt vs custom chatbot", "zapier agents vs n8n ai agents", "human approval vs fully automated ai", "ai lead qualification vs manual",
 "freelancer vs automation agency", "in-house vs outsourced automation", "make vs n8n self hosted",
]

# Industry keyword groups (30): (industry slug, primary, related)
INDUSTRY_GROUPS = [
 ("dental-practices", "ai receptionist for dental office", ["dental office automation", "dental appointment reminders", "dental front desk ai"]),
 ("dental-practices", "dental patient recall automation", ["dental recall system", "dental no-show reduction"]),
 ("dental-practices", "dental practice crm", ["dental patient follow up", "dental lead management"]),
 ("law-firms", "ai chatbot for law firms", ["law firm chatbot", "legal intake chatbot", "attorney chatbot"]),
 ("law-firms", "law firm intake automation", ["legal client intake software", "law firm lead follow up"]),
 ("law-firms", "ai receptionist for law firms", ["legal answering service ai", "law firm virtual receptionist"]),
 ("real-estate", "ai automation for real estate", ["real estate automation", "real estate ai tools"]),
 ("real-estate", "crm automation for real estate agents", ["real estate crm automation", "real estate lead follow up"]),
 ("real-estate", "real estate chatbot", ["property enquiry chatbot", "real estate lead qualification"]),
 ("home-services", "ai automation for home service businesses", ["home service automation", "field service automation small business"]),
 ("home-services", "ai receptionist for contractors", ["hvac answering service ai", "plumber ai receptionist", "roofing lead follow up"]),
 ("home-services", "missed call text back", ["missed call automation", "contractor missed calls"]),
 ("med-spas", "med spa automation", ["med spa crm", "aesthetic clinic booking automation"]),
 ("med-spas", "ai chatbot for beauty salons and clinics", ["salon chatbot", "beauty clinic chatbot"]),
 ("med-spas", "salon appointment automation", ["salon booking automation", "spa appointment reminders"]),
 ("auto-repair", "auto repair shop automation", ["auto shop crm", "auto repair appointment reminders"]),
 ("auto-repair", "ai receptionist for auto repair shop", ["auto shop answering service"]),
 ("insurance-agencies", "insurance agency automation", ["insurance crm automation", "insurance lead follow up"]),
 ("insurance-agencies", "insurance quote follow up automation", ["insurance renewal reminders automation"]),
 ("accounting-firms", "workflow automation for accounting firms", ["accounting firm automation", "cpa firm automation", "bookkeeping automation"]),
 ("accounting-firms", "client onboarding for accounting firms", ["accountant client onboarding automation", "document collection automation"]),
 ("accounting-firms", "accounting firm chatbot", ["tax season enquiry automation"]),
 ("marketing-agencies", "crm automation for marketing agencies", ["agency client reporting automation", "agency lead management"]),
 ("marketing-agencies", "marketing agency workflow automation", ["agency onboarding automation", "white label automation"]),
 ("marketing-agencies", "automated client reporting", ["agency reporting dashboards"]),
 ("ecommerce", "ecommerce customer support automation", ["ecommerce ai chatbot", "shopify chatbot", "order status automation"]),
 ("ecommerce", "ecommerce workflow automation", ["shopify automation", "order processing automation"]),
 ("ecommerce", "returns automation", ["ecommerce returns workflow"]),
 ("insurance-agencies", "ai receptionist for insurance agencies", ["insurance call answering ai"]),
 ("real-estate", "ai receptionist for real estate", ["real estate answering service"]),
]

# Country terminology notes (used for country-keywords.csv)
COUNTRY_RULES = {
 "US": ("en-US", "inquiries; customized; organization; appointment scheduling", ["ai automation agency", "ai automation services", "crm automation", "ai chatbot development", "small business automation", "sales automation", "ai receptionist", "n8n automation"]),
 "UK": ("en-GB", "enquiries; customised; organisation; appointment booking; customer service", ["business automation services", "ai automation agency", "crm automation services", "customer service chatbot", "appointment booking automation", "workflow automation", "ai receptionist"]),
 "CA": ("en-CA", "mixed: inquiries common; Canadian spelling 'organization'", ["ai automation for small business", "business process automation", "crm integration", "ai chatbot services", "workflow automation"]),
 "AU": ("en-AU", "enquiries; customised; organisation", ["business automation", "ai automation services", "workflow automation", "crm automation", "ai customer support", "ai receptionist"]),
 "IE": ("en-IE", "British spelling", ["ai automation services", "business automation", "ai chatbot for business"]),
 "NZ": ("en-NZ", "British spelling", ["business automation", "ai automation services", "crm automation"]),
 "AE": ("en-AE", "English business search common; mixed spelling", ["ai automation company", "ai chatbot development company", "whatsapp ai chatbot", "crm automation"]),
 "SG": ("en-SG", "British spelling", ["ai automation company", "chatbot development company", "crm integration"]),
 "DE": ("de-DE / en", "Trends: English 'AI automation' ≫ 'KI Automatisierung'; n8n top related", ["ai automation", "n8n automation", "KI Automatisierung", "KI Chatbot"]),
 "FR": ("fr-FR / en", "Trends: 'agent IA' strongest French term; 'automatisation CRM' ≈ 0", ["ai automation", "agent IA", "automatisation IA", "chatbot IA"]),
 "NL": ("nl-NL / en", "Not measured — English B2B search assumed; verify", ["ai automation", "workflow automation"]),
 "CH": ("de-CH / fr-CH / en", "Not measured", ["ai automation"]),
}
