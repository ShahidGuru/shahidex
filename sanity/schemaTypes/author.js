/** Real people only. Never invent names, photos or credentials. */
export const author = {
  name: "author", title: "Author / reviewer", type: "document",
  fields: [
    { name: "name", type: "string", validation: (r) => r.required() },
    { name: "slug", type: "slug", options: { source: "name" } },
    { name: "role", type: "string" },
    { name: "bio", type: "text" },
    { name: "image", type: "image", fields: [{ name: "alt", type: "string" }] },
    { name: "credentials", type: "array", of: [{ type: "string" }], description: "Only verifiable credentials" },
    { name: "sameAs", title: "Profile links (LinkedIn, etc.)", type: "array", of: [{ type: "url" }] },
  ],
};
