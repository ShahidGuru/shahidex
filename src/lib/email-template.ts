/**
 * Branded HTML layout for every email the site sends (customer confirmations, owner alerts,
 * chat notifications, verification codes). Table-based with inline styles so it renders the
 * same in Gmail, Outlook and Apple Mail. The logo is a PNG served from shahidex.com
 * (SVG is blocked by most email clients).
 */
const SITE = "https://shahidex.com";
export const EMAIL_LOGO = `${SITE}/brand/email-mark.png`;

export const escHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

/** Key/value summary table (values are escaped). */
export function emailRows(rows: [string, string | undefined | null][]) {
  const body = rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:10px 14px;border-bottom:1px solid #e8edf5;color:#5b6b82;font:600 13px ${FONT};white-space:nowrap;vertical-align:top;width:34%">${escHtml(k)}</td><td style="padding:10px 14px;border-bottom:1px solid #e8edf5;color:#0b1b33;font:14px/1.5 ${FONT}">${escHtml(String(v)).replace(/\n/g, "<br>")}</td></tr>`,
    )
    .join("");
  return body ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border:1px solid #e8edf5;border-radius:10px;margin:18px 0">${body}</table>` : "";
}

export function emailButton(label: string, url: string) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:22px 0"><tr><td style="border-radius:999px;background:#287bff"><a href="${url}" style="display:inline-block;padding:13px 26px;font:600 15px ${FONT};color:#ffffff;text-decoration:none;border-radius:999px">${escHtml(label)}</a></td></tr></table>`;
}

export function emailCode(code: string) {
  return `<div style="margin:20px 0;padding:18px;border-radius:12px;background:#f2f6ff;border:1px solid #d9e5ff;text-align:center;font:700 32px/1 ${FONT};letter-spacing:8px;color:#0b1b33">${escHtml(code)}</div>`;
}

/**
 * Full email document.
 * `body` is trusted HTML built by the caller (escape user input with escHtml / emailRows).
 */
export function renderEmail(o: { preheader: string; heading: string; body: string; audience?: "customer" | "owner"; footerNote?: string }) {
  const owner = o.audience === "owner";
  const footer = owner
    ? `Internal notification from shahidex.com`
    : `<strong style="color:#0b1b33">Shahidex</strong> · AI automation for service businesses<br>
       <a href="${SITE}" style="color:#287bff;text-decoration:none">shahidex.com</a> · <a href="mailto:hello@shahidex.com" style="color:#287bff;text-decoration:none">hello@shahidex.com</a> · <a href="https://wa.me/923021855995" style="color:#287bff;text-decoration:none">WhatsApp</a>`;
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${escHtml(o.heading)}</title></head>
<body style="margin:0;padding:0;background:#eef2f8">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${escHtml(o.preheader)}&#8203;&nbsp;&#8203;&nbsp;&#8203;&nbsp;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef2f8;padding:28px 12px">
  <tr><td align="center">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:580px">
      <tr><td style="background:#071426;border-radius:16px 16px 0 0;padding:20px 28px">
        <table role="presentation" cellpadding="0" cellspacing="0"><tr>
          <td style="vertical-align:middle;padding-right:10px"><a href="${SITE}"><img src="${EMAIL_LOGO}" width="40" height="34" alt="Shahidex" style="display:block;border:0"></a></td>
          <td style="vertical-align:middle;font:700 22px ${FONT};color:#ffffff;letter-spacing:-0.3px">Shahid<span style="color:#45a3ff">ex</span></td>
        </tr></table>
      </td></tr>
      <tr><td style="background:#ffffff;padding:32px 28px 26px;border-radius:0 0 16px 16px">
        <h1 style="margin:0 0 14px;font:700 22px/1.3 ${FONT};color:#0b1b33">${escHtml(o.heading)}</h1>
        <div style="font:15px/1.65 ${FONT};color:#33415c">${o.body}</div>
        ${o.footerNote ? `<p style="margin:22px 0 0;padding-top:16px;border-top:1px solid #e8edf5;font:12.5px/1.6 ${FONT};color:#7a879c">${o.footerNote}</p>` : ""}
      </td></tr>
      <tr><td style="padding:18px 28px;text-align:center;font:12px/1.7 ${FONT};color:#7a879c">${footer}</td></tr>
    </table>
  </td></tr>
</table>
</body></html>`;
}

export const p = (html: string) => `<p style="margin:0 0 14px">${html}</p>`;
