import type { Metadata } from "next";

// Google cuts titles near 60 characters and descriptions near 155.
export function fitTitle(title: string): string {
  if (title.length <= 60 || !title.includes(" | ")) return title;
  const head = title.slice(0, title.lastIndexOf(" | "));
  return `${head} | NIFS`.length <= 60 ? `${head} | NIFS` : head;
}

export function fitDescription(text: string): string {
  if (text.length <= 155) return text;
  let out = "";
  for (const sentence of text.split(/(?<=[.!?])(?<!\b(?:Dr|Mr|Ms|Rs|No|vs)\.)\s+/)) {
    const next = out ? `${out} ${sentence}` : sentence;
    if (next.length > 155) break;
    out = next;
  }
  if (out.length >= 110) return out;
  return `${text.slice(0, 152).replace(/\s+\S*$/, "").replace(/[,;:.\s—-]+$/, "")}…`;
}

type Card = { title?: unknown; description?: unknown };

function fitCard<T extends Card>(card: T): T {
  return {
    ...card,
    ...(typeof card.title === "string" ? { title: fitTitle(card.title) } : {}),
    ...(typeof card.description === "string" ? { description: fitDescription(card.description) } : {}),
  };
}

export function fitMeta(meta: Metadata): Metadata {
  const out = fitCard(meta);
  if (out.openGraph) out.openGraph = fitCard(out.openGraph);
  if (out.twitter) out.twitter = fitCard(out.twitter);
  return out;
}
