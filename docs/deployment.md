# Deployment (Vercel)

1. **Supabase** — run `supabase/migrations/20261130000000_shahidex_schema.sql` (it creates its own `shahidex` schema, so it can share a project). Then store the website secret: `insert into shahidex_private.app_config (key, value) values ('rpc_secret', '<SUPABASE_RPC_SECRET>');`
2. **Owner account** — Supabase → Authentication → add your user, then: `insert into shahidex.profiles (id, email, full_name, role) values ('<auth-user-id>', 'you@domain.com', 'Your Name', 'owner');`
3. **Vercel** — import the repo. Framework: Next.js. Add environment variables from `.env.example` (Production + Preview). Never add the service-role key as a `NEXT_PUBLIC_` variable.
4. **Domain** — add the domain in Vercel; HTTPS is automatic. Set `NEXT_PUBLIC_SITE_URL` to the final `https://` URL and redeploy (canonicals and sitemap use it).
5. **n8n** — create the workflow (see `integrations.md`), set `N8N_WEBHOOK_URL` and `N8N_WEBHOOK_SECRET`.
6. **OpenAI** — set `OPENAI_API_KEY`, `OPENAI_MODEL`; set a monthly usage limit in the OpenAI dashboard.
7. **Calendly** — set `NEXT_PUBLIC_CALENDLY_URL`.
8. **Search Console** — add property, use the HTML-tag method, put the token in `GOOGLE_SITE_VERIFICATION`, redeploy, verify, then submit `https://your-domain/sitemap.xml`.
9. **Analytics** — set `NEXT_PUBLIC_GA_ID` / `NEXT_PUBLIC_CLARITY_ID`. They load only after cookie consent.
10. **Verify production** — submit the contact form, test the chatbot lead form, check a row appears in `leads` and an entry in `automation_logs`, check `/robots.txt` and `/sitemap.xml`.

**Rollback** — Vercel → Deployments → promote the previous deployment. **Backups** — enable Supabase point-in-time recovery or scheduled backups on a paid plan.
