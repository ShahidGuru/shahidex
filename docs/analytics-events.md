# Analytics events (GA4 + Microsoft Clarity)

GA4 property: **shahidex.com** (account "Shahidex", measurement ID `G-X0F7ZJDX0E`, set as `NEXT_PUBLIC_GA_ID` in Vercel).
Scripts load **only after a visitor accepts analytics cookies** (`src/components/layout/consent-analytics.tsx`).
All events go through `track()` in `src/lib/attribution.ts`, which adds `page_path` and `page_type` to every event.
Never send personal data (names, emails, phone numbers, message text) in event parameters.

## Conversions (mark as key events in GA4)
| Event | When | Parameters |
|---|---|---|
| `generate_lead` | Contact form sent, or template download form sent | `form`, `service`, `country`, `preferred_contact` / `method`, `source` |
| `purchase_request` | Order form sent | `service`, `package`, `value`, `currency` |
| `book_call_click` | Click on any link to /book-a-call | `cta_text`, `cta_location` |
| `consultation_booked` | Calendly booking completed | – |
| `sign_up` | Newsletter sign-up | `method`, `source` |

## Behaviour
| Event | When | Parameters |
|---|---|---|
| `cta_click` | Button or button-style link clicked | `cta_text`, `cta_location`, `link_url` or `element` |
| `nav_click` | Header or footer menu link | `link_text`, `link_url`, `menu` |
| `link_click` | In-content link to another page | `link_text`, `link_url`, `cta_location` |
| `proof_click` | Link to PeoplePerHour, Upwork, Guru, LinkedIn or Contra | `platform`, `cta_location` |
| `outbound_click` | Any other external link | `link_domain`, `link_text`, `cta_location` |
| `template_download` | Template file download | `file_name`, `cta_location` |
| `calendly_click`, `email_click`, `phone_click`, `whatsapp_click` | Contact links | `cta_location` |
| `form_start` | First interaction with a form | `form` |
| `form_step` | Contact form step change | `form`, `step` |
| `form_error` | Contact form validation failed | `form`, `step`, `fields` (field names only) |
| `begin_checkout` | Order dialog opened | `service`, `package`, `value`, `currency` |
| `faq_open` | FAQ question opened | `question` |
| `search_open`, `search` | Site search opened / result chosen | `search_term`, `result_url`, `results` |
| `ai_chat_open`, `ai_chat_message` | AI assistant opened / message sent | `message_number` |
| `live_chat_message` | Live chat message sent | `attachments` |
| `scroll_depth` | 25/50/75/90% of a page | `percent` |

`cta_location` is the nearest section heading, or `header`, `footer`, a dialog name, or a `data-track-location` attribute.
Add `data-track="off"` to an element to stop generic click tracking (use it when the element fires its own event).

## GA4 custom dimensions (event scope)
Page type (`page_type`), Button text (`cta_text`), Click location (`cta_location`), Clicked link path (`link_url`),
Form name (`form`), Form error fields (`fields`), Review platform (`platform`), FAQ question (`question`),
Service (`service`), Package (`package`).
