// Older posts link WhatsApp to the calls number (83743 40999). Student chats must
// reach Vachas (70930 58594), so those links are corrected when a post is shown.
// Only WhatsApp links change; plain phone numbers and tel: links stay as written.
const OLD_LINK = /((?:wa\.me\/|[?&](?:amp;)?phone=)(?:\+|%2B)?)918374340999/gi;
const NUMBER = String.raw`(?:\+?91[\s-]*)?8374(?:3[\s-]?40[\s-]?999|[\s-]340[\s-]?999)`;
const OLD_NUMBER = new RegExp(NUMBER, "g");
// "WhatsApp: +91 83743 40999" written as plain text, never "WhatsApp NIFS / Call +91 ...".
const WRITTEN = new RegExp(String.raw`(WhatsApp(?:(?!call|phone)[^<>\d+]|<\/?(?:strong|b|em)>|<\/a>){0,40}?)${NUMBER}`, "gi");

export function fixBlogWhatsApp(html: string): string {
  const linksFixed = html.replace(/<a\b[^>]*>[\s\S]*?<\/a>/gi, (link) => {
    const fixed = link.replace(OLD_LINK, "$1917093058594");
    return fixed === link ? link : fixed.replace(OLD_NUMBER, "+91 70930 58594");
  });
  return linksFixed.replace(WRITTEN, "$1+91 70930 58594");
}
