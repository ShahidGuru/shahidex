import type { Article } from "../types";
import { aiAutomationCost } from "./ai-automation-cost";
import { n8nVsZapier } from "./n8n-vs-zapier";
import { whatIsAnAiReceptionist } from "./what-is-an-ai-receptionist";
import { whatIsCrmAutomation } from "./what-is-crm-automation";
import { whatAreAiAgents } from "./what-are-ai-agents";
import { virtualVsAiReceptionist } from "./virtual-receptionist-vs-ai-receptionist";
import { automatedLeadFollowUpGuide } from "./automated-lead-follow-up-guide";
import { whatIsWorkflowAutomation } from "./what-is-workflow-automation";
import { aiAutomationForSmallBusiness } from "./ai-automation-for-small-business";
import { aiChatbotForBusiness } from "./ai-chatbot-for-business";
import { aiChatbotDevelopmentCost } from "./ai-chatbot-development-cost";
import { aiReceptionistForSmallBusiness } from "./ai-receptionist-for-small-business";
import { automateAppointmentBookingWithAi } from "./automate-appointment-booking-with-ai";
import { whatDoesAnAiAutomationAgencyDo } from "./what-does-an-ai-automation-agency-do";

/**
 * Drafted articles. They stay private (admin preview only) until status is "Published"
 * AND review.humanApproved === true (set by a real reviewer). See seo/content/editorial-guidelines.md.
 */
export const drafts: Article[] = [aiAutomationCost, n8nVsZapier, whatIsAnAiReceptionist, whatIsCrmAutomation, whatAreAiAgents, virtualVsAiReceptionist, automatedLeadFollowUpGuide, whatIsWorkflowAutomation, aiAutomationForSmallBusiness, aiChatbotForBusiness, aiChatbotDevelopmentCost, aiReceptionistForSmallBusiness, automateAppointmentBookingWithAi, whatDoesAnAiAutomationAgencyDo];
