-- AI referral reporting: classify lead/order sources (AI assistants vs search vs other).
-- Read-only view in the private shahidex schema (not exposed through the Data API).
create or replace function shahidex.classify_source(p_referrer text, p_utm text)
returns text language sql immutable set search_path = '' as $$
  select case
    when coalesce(p_utm,'') ~* '(^|\.)(chatgpt\.com|chat\.openai\.com)$' or coalesce(p_referrer,'') ~* '(^|\.)(chatgpt\.com|chat\.openai\.com)$' then 'ChatGPT'
    when coalesce(p_utm,'') ~* 'perplexity' or coalesce(p_referrer,'') ~* '(^|\.)perplexity\.ai$' then 'Perplexity'
    when coalesce(p_referrer,'') ~* '(^|\.)copilot\.microsoft\.com$' or coalesce(p_utm,'') ~* 'copilot' then 'Microsoft Copilot'
    when coalesce(p_referrer,'') ~* '(^|\.)gemini\.google\.com$' or coalesce(p_utm,'') ~* 'gemini' then 'Google Gemini'
    when coalesce(p_referrer,'') ~* '(^|\.)claude\.ai$' then 'Claude'
    when coalesce(p_referrer,'') ~* '(^|\.)google\.[a-z.]+$' then 'Google Search'
    when coalesce(p_referrer,'') ~* '(^|\.)bing\.com$' then 'Bing'
    when nullif(p_utm,'') is not null then 'utm: ' || p_utm
    when nullif(p_referrer,'') is not null then p_referrer
    else 'Direct / unknown'
  end
$$;

create or replace view shahidex.ai_referral_report with (security_invoker = true) as
select 'lead'::text as kind, l.created_at, shahidex.classify_source(l.referrer, l.utm_source) as source,
       shahidex.classify_source(l.referrer, l.utm_source) in ('ChatGPT','Perplexity','Microsoft Copilot','Google Gemini','Claude') as is_ai,
       l.first_landing_page as landing_page
from shahidex.leads l
union all
select 'order', o.created_at, shahidex.classify_source(o.attribution->>'referrer', o.attribution->>'utm_source'),
       shahidex.classify_source(o.attribution->>'referrer', o.attribution->>'utm_source') in ('ChatGPT','Perplexity','Microsoft Copilot','Google Gemini','Claude'),
       coalesce(o.attribution->>'first_landing_page', o.landing_page)
from shahidex.orders o;

revoke all on shahidex.ai_referral_report from anon, authenticated;
