import type { Author } from "./types";
import { site } from "@/config/site";

/**
 * Real, named author. Profile links are his own public profiles (site.founder.profiles).
 * No photo for now (owner's request, Dec 2026).
 */
const shahid: Author = {
  name: site.founder.name,
  role: "Founder of Shahidex · AI automation and CRM implementation",
  bio: "Shahid Iqbal founded Shahidex and has delivered automation, CRM and integration projects for clients on Upwork, PeoplePerHour and Guru, including HubSpot integrations, Jira setups and form and document automation. He writes or reviews every article before it is published.",
  url: `${site.url}/about#founder`,
  sameAs: site.founder.profiles.map((p) => p.href),
  isPerson: true,
};

export const authors: Record<string, Author> = {
  editorial: shahid,
  shahid,
};
