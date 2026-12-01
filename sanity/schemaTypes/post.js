/**
 * Sanity schema for SEO blog posts (master prompt §12).
 * Plain objects (no `sanity` import) so this repo builds without the Sanity package.
 * When Sanity Studio is set up: `npm create sanity@latest`, then add these types to the studio's schema.
 * Publishing rule: the custom document action in ./actions.js blocks publishing unless status === "approved".
 */
const STATUSES = [
  ["idea", "Idea"], ["researching", "Researching"], ["briefApproved", "Brief Approved"], ["drafting", "Drafting"],
  ["editorialReview", "Editorial Review"], ["factChecking", "Fact Checking"], ["expertReview", "Expert Review"], ["seoReview", "SEO Review"], ["aiSearchReviewStage", "AI Search Review"],
  ["approved", "Approved"], ["published", "Published"], ["needsUpdating", "Needs Updating"],
].map(([value, title]) => ({ value, title }));

export const post = {
  name: "post",
  title: "Blog post",
  type: "document",
  groups: [
    { name: "basic", title: "Basic", default: true },
    { name: "seo", title: "SEO" },
    { name: "content", title: "Content" },
    { name: "research", title: "Research" },
    { name: "aiSearch", title: "AI search" },
    { name: "workflow", title: "Workflow" },
  ],
  fields: [
    // Basic
    { name: "title", type: "string", group: "basic", validation: (r) => r.required().max(90) },
    { name: "slug", type: "slug", group: "basic", options: { source: "title", maxLength: 80, slugify: (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") }, validation: (r) => r.required() },
    { name: "excerpt", type: "text", rows: 3, group: "basic", validation: (r) => r.required().max(220) },
    { name: "mainImage", type: "image", group: "basic", options: { hotspot: true }, fields: [{ name: "alt", title: "Alt text", type: "string", validation: (r) => r.required() }] },
    { name: "author", type: "reference", to: [{ type: "author" }], group: "basic", validation: (r) => r.required() },
    { name: "reviewer", type: "reference", to: [{ type: "author" }], group: "basic" },
    { name: "publishedAt", type: "datetime", group: "basic" },
    { name: "updatedAt", type: "datetime", group: "basic" },
    { name: "category", type: "string", group: "basic", options: { list: ["AI Automation", "Workflow Automation", "AI Chatbots", "AI Receptionist", "CRM Automation", "Lead Generation", "Platforms", "AI Agents", "Industry Guides", "Practical Guides", "Buying Guides", "Implementation"] } },
    { name: "tags", type: "array", of: [{ type: "string" }], group: "basic", options: { layout: "tags" } },
    { name: "readingTime", title: "Estimated reading time (min)", type: "number", group: "basic" },
    // SEO
    { name: "seoTitle", type: "string", group: "seo", validation: (r) => r.max(60).warning("Keep under 60 characters") },
    { name: "metaDescription", type: "text", rows: 2, group: "seo", validation: (r) => r.max(160).warning("Keep under 160 characters") },
    { name: "focusKeyword", type: "string", group: "seo" },
    { name: "secondaryKeywords", type: "array", of: [{ type: "string" }], group: "seo", options: { layout: "tags" } },
    { name: "searchIntent", type: "string", group: "seo", options: { list: ["Informational", "Commercial", "Transactional", "Navigational"] } },
    { name: "targetCountry", type: "string", group: "seo", options: { list: ["Global EN", "US", "UK", "CA", "AU", "IE", "NZ", "AE", "SG", "DE", "FR"] } },
    { name: "targetLanguage", type: "string", group: "seo", initialValue: "en" },
    { name: "canonicalUrl", type: "url", group: "seo", description: "Leave empty for self-referencing canonical" },
    { name: "ogTitle", type: "string", group: "seo" },
    { name: "ogDescription", type: "text", rows: 2, group: "seo" },
    { name: "ogImage", type: "image", group: "seo" },
    { name: "noindex", title: "Exclude from search (noindex)", type: "boolean", group: "seo", initialValue: false },
    { name: "articleSchema", type: "object", group: "seo", fields: [{ name: "type", type: "string", options: { list: ["BlogPosting", "Article", "TechArticle"] }, initialValue: "BlogPosting" }, { name: "includeFaqSchema", type: "boolean", initialValue: true }] },
    // Content
    { name: "directAnswer", title: "Direct answer (40–80 words)", type: "object", group: "content", fields: [{ name: "question", type: "string" }, { name: "answer", type: "text", rows: 4 }] },
    { name: "keyTakeaways", type: "array", of: [{ type: "string" }], group: "content" },
    { name: "body", type: "array", group: "content", of: [{ type: "block" }, { type: "image", fields: [{ name: "alt", type: "string" }] }, { type: "table" }] },
    { name: "showToc", title: "Show table of contents", type: "boolean", group: "content", initialValue: true },
    { name: "faqs", type: "array", group: "content", of: [{ type: "object", fields: [{ name: "q", title: "Question", type: "string" }, { name: "a", title: "Answer", type: "text" }] }] },
    { name: "relatedArticles", type: "array", group: "content", of: [{ type: "reference", to: [{ type: "post" }] }] },
    { name: "relatedService", type: "string", group: "content", description: "One service slug, e.g. crm-automation", validation: (r) => r.required() },
    { name: "relatedSolutions", type: "array", group: "content", of: [{ type: "string" }] },
    { name: "relatedIndustries", type: "array", group: "content", of: [{ type: "string" }] },
    { name: "cta", type: "object", group: "content", fields: [{ name: "text", type: "string" }, { name: "button", type: "string" }, { name: "href", type: "string" }] },
    { name: "references", type: "array", group: "content", of: [{ type: "object", fields: [{ name: "title", type: "string" }, { name: "url", type: "url" }, { name: "accessed", type: "date" }] }] },
    // Research
    { name: "researchDate", type: "date", group: "research" },
    { name: "keywordSource", type: "string", group: "research" },
    { name: "searchVolumeEvidence", type: "text", rows: 2, group: "research", description: "Verified figure + tool, or N/A. Never estimate." },
    { name: "keywordDifficultyEvidence", type: "text", rows: 2, group: "research" },
    { name: "trendsNotes", type: "text", rows: 3, group: "research" },
    { name: "competitorContentReviewed", type: "array", of: [{ type: "url" }], group: "research" },
    { name: "uniqueAngle", type: "text", rows: 3, group: "research", validation: (r) => r.required() },
    { name: "briefNo", title: "Brief number (article-briefs.csv)", type: "number", group: "research" },
    // Workflow
    // AI search (AEO/GEO) — see seo/ai-search/ai-search-strategy.md
    { name: "mainQuestion", title: "Main question answered", type: "string", group: "aiSearch" },
    { name: "supportingQuestions", type: "array", of: [{ type: "string" }], group: "aiSearch" },
    { name: "keyFacts", title: "Key facts (each must be sourced or first-hand)", type: "array", of: [{ type: "string" }], group: "aiSearch" },
    { name: "originalExamples", title: "Original examples / first-hand experience", type: "text", rows: 3, group: "aiSearch" },
    { name: "relevantEntities", title: "Entities (tools, companies, concepts) named", type: "array", of: [{ type: "string" }], group: "aiSearch", options: { layout: "tags" } },
    { name: "citationWorthySections", title: "Sections designed to stand alone", type: "array", of: [{ type: "string" }], group: "aiSearch" },
    { name: "lastFactCheck", title: "Last fact-check date", type: "date", group: "aiSearch" },
    { name: "aiSearchReview", title: "AI search review passed", type: "boolean", group: "aiSearch", initialValue: false, description: "Answer-first, standalone facts, sources cited, entity names consistent, no hidden/AI-only content." },
    { name: "status", type: "string", group: "workflow", options: { list: STATUSES, layout: "dropdown" }, initialValue: "idea", validation: (r) => r.required() },
    { name: "priority", type: "string", group: "workflow", options: { list: ["High", "Medium", "Low"] } },
    { name: "plannedDate", type: "date", group: "workflow" },
    { name: "humanReview", type: "object", group: "workflow", fields: [{ name: "approved", type: "boolean" }, { name: "reviewer", type: "string" }, { name: "date", type: "date" }, { name: "notes", type: "text" }] },
    { name: "checklist", title: "Pre-publication checklist", type: "object", group: "workflow", fields: [
      "keywordResearch", "intentConfirmed", "competitorReview", "uniqueAngle", "originalWriting", "factChecked", "sourcesIncluded", "seoTitle", "metaDescription", "h1Correct",
      "headingStructure", "imagesOptimised", "altText", "internalLinks", "serviceCta", "realFaqs", "canonical", "schemaValidated", "mobileChecked", "noBrokenLinks", "noKeywordStuffing", "humanApproval",
    ].map((name) => ({ name, type: "boolean" })) },
  ],
  preview: { select: { title: "title", subtitle: "status" } },
};
