import type { Author } from "./types";

/**
 * TODO(owner): add a real, named author/reviewer with genuine credentials and profile links.
 * Google's guidance treats made-up names or credentials as deception — never invent them.
 * `isPerson: false` keeps Person schema off until a real person is configured.
 */
export const authors: Record<string, Author> = {
  editorial: {
    name: "Shahidex Editorial Team",
    role: "AI automation & CRM implementation",
    bio: "Written by the Shahidex team, who design and build AI automation, chatbot and CRM workflows for small and medium businesses. Every article is reviewed by a person before publication.",
    isPerson: false,
  },
};
