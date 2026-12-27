import { fixBlogWhatsApp } from "@/lib/blog-whatsapp";
import { fixBlogLinks } from "@/lib/blog-links";
import { and, desc, eq, sql } from "drizzle-orm";
import { db } from "./client";
import { posts } from "./schema";
import { uploadBlogImage } from "@/lib/storage/images";

export type BlogPostView = {
  slug: string;
  title: string;
  date: string;
  categories: string[];
  excerpt: string;
  wordCount: number;
  coverImage: string | null;
  contentHtml: string;
  faqs?: { question: string; answer: string }[];
  author?: { name: string; title: string };
  noindex?: boolean;
};

/** Posts hidden from Google on purpose. Chosen by hand, never by word count -
 * an automatic <400-word rule (2026-10-06) hid posts that were earning traffic. */
export const NOINDEX_SLUGS = new Set([
  "the-key-difference-between-preventive-action-and-corrective-action-explained",
  "things-to-know-before-enrolling-in-fire-and-safety-courses",
  "why-petroleum-safety-training-is-crucial-for-oil-and-gas-professionals",
  "industrial-safety-practices-to-prevent-major-accidents",
  "how-fire-safety-training-can-save-lives-and-boost-workplace-readiness",
  "what-you-need-to-know-before-starting-a-career-in-petroleum-safety",
]);

/** Maps a `posts` DB row onto the shape existing blog pages/components expect
 * (`src/lib/data/blog.ts`'s `BlogPost` type) — kept as an adapter here rather
 * than changing every consumer component's prop shape. */
export function toBlogPostView(row: typeof posts.$inferSelect): BlogPostView {
  return {
    slug: row.slug,
    title: row.title,
    date: (row.publishedAt ?? row.createdAt).toISOString(),
    categories: row.category ? [row.category] : [],
    excerpt: row.excerpt,
    wordCount: row.wordCount,
    coverImage: row.coverImage || null,
    contentHtml: fixBlogLinks(fixBlogWhatsApp(row.content)),
    faqs: row.faqs?.map((f) => ({ ...f, answer: fixBlogLinks(fixBlogWhatsApp(f.answer ?? "")) })),
    author: row.authorName
      ? { name: row.authorName, title: row.authorTitle }
      : undefined,
    noindex: NOINDEX_SLUGS.has(row.slug),
  };
}

export function slugify(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function getPublishedPosts(): Promise<
  (typeof posts.$inferSelect)[]
> {
  const fallback = require("../data/blog-posts.json");
  const fallbackRows = fallback.map((p: any, idx: number) => ({
    id: idx + 1,
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt ?? "",
    content: p.contentHtml ?? "",
    coverImage: p.coverImage ?? null,
    category: p.categories?.[0] ?? "",
    seoTitle: p.title,
    metaDescription: p.excerpt ?? "",
    ogImage: p.coverImage ?? null,
    wordCount: p.wordCount ?? 0,
    faqs: p.faqs ?? null,
    authorName: p.author?.name ?? null,
    authorTitle: p.author?.title ?? null,
    status: "published" as const,
    publishedAt: new Date(p.date),
    createdAt: new Date(p.date),
    updatedAt: new Date(p.date),
  }));

  if (!process.env.DATABASE_URL) {
    return fallbackRows;
  }
  try {
    // DB is the source of truth now (167 posts vs. this JSON's 157) — no
    // fallback merge on success, or retired slugs still in the JSON leak
    // back into the blog list and sitemap as phantom entries.
    return await db
      .select()
      .from(posts)
      .where(eq(posts.status, "published"))
      .orderBy(desc(posts.publishedAt));
  } catch {
    return fallbackRows;
  }
}

export async function getAllPosts(): Promise<(typeof posts.$inferSelect)[]> {
  if (!process.env.DATABASE_URL) {
    return getPublishedPosts();
  }
  try {
    return await db.select().from(posts).orderBy(desc(posts.createdAt));
  } catch {
    return getPublishedPosts();
  }
}

export async function getPostBySlug(
  slug: string,
): Promise<typeof posts.$inferSelect | null> {
  if (process.env.DATABASE_URL) {
    try {
      const rows = await db
        .select()
        .from(posts)
        .where(and(eq(posts.slug, slug), eq(posts.status, "published")))
        .limit(1);
      if (rows[0]) return rows[0];
    } catch (err) {
      console.warn("DB getPostBySlug failed, checking JSON fallback:", err);
    }
  }
  const fallback = require("../data/blog-posts.json");
  const p = fallback.find((post: any) => post.slug === slug);
  if (!p) return null;
  return {
    id: 1,
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt ?? "",
    content: p.contentHtml ?? "",
    coverImage: p.coverImage ?? null,
    category: p.categories?.[0] ?? "",
    seoTitle: p.title,
    metaDescription: p.excerpt ?? "",
    ogImage: p.coverImage ?? null,
    wordCount: p.wordCount ?? 0,
    faqs: p.faqs ?? null,
    authorName: p.author?.name ?? null,
    authorTitle: p.author?.title ?? null,
    status: "published" as const,
    publishedAt: new Date(p.date),
    createdAt: new Date(p.date),
    updatedAt: new Date(p.date),
  };
}

export async function getPostById(id: number) {
  const rows = await db.select().from(posts).where(eq(posts.id, id)).limit(1);
  return rows[0] ?? null;
}

type PostInput = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  seoTitle: string;
  metaDescription: string;
  ogImage: string;
  faqs?: { question: string; answer: string }[];
};

/** Pasted images arrive as huge base64 text inside the HTML (one post hit 3 MB).
 * Every save path runs through here, so they are moved to the image bucket once. */
async function moveInlineImages(html: string) {
  const srcs = [...new Set([...html.matchAll(/src=["'](data:image\/[a-z+]+;base64,[^"']+)["']/gi)].map((m) => m[1]))];
  for (const src of srcs) {
    const [, type, b64] = src.match(/^data:(image\/[a-z+]+);base64,(.+)$/i)!;
    const url = await uploadBlogImage(new File([Buffer.from(b64, "base64")], `inline.${type.split("/")[1]}`, { type }));
    html = html.split(src).join(url);
  }
  return html;
}

export async function createPost(data: PostInput) {
  data = { ...data, content: await moveInlineImages(data.content) };
  const rows = await db.insert(posts).values(data).returning();
  return rows[0];
}

export async function updatePost(id: number, data: Partial<PostInput>) {
  if (data.content) data = { ...data, content: await moveInlineImages(data.content) };
  const rows = await db
    .update(posts)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(posts.id, id))
    .returning();
  return rows[0];
}

export async function publishPost(id: number) {
  const rows = await db
    .update(posts)
    .set({
      status: "published",
      publishedAt: new Date(),
      updatedAt: new Date(),
    })
    .where(eq(posts.id, id))
    .returning();
  return rows[0];
}

export async function unpublishPost(id: number) {
  const rows = await db
    .update(posts)
    .set({ status: "draft", updatedAt: new Date() })
    .where(eq(posts.id, id))
    .returning();
  return rows[0];
}

export async function deletePost(id: number) {
  await db.delete(posts).where(eq(posts.id, id));
}

/** DB-only lookup (no JSON fallback) so a bot edit can never hit the wrong row. */
export async function getPostRowBySlug(slug: string) {
  const rows = await db.select().from(posts).where(eq(posts.slug, slug)).limit(1);
  return rows[0] ?? null;
}

/** Old built-in posts live only in blog-posts.json, so the bot could not PATCH them
 * (Bot Desk row 195). The first edit copies the post into the DB as-is (same slug,
 * date and author); from then on the DB copy is the live one. */
export async function copyJsonPostToDb(slug: string) {
  const p = require("../data/blog-posts.json").find((post: any) => post.slug === slug);
  if (!p) return null;
  const rows = await db
    .insert(posts)
    .values({
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt ?? "",
      content: p.contentHtml ?? "",
      coverImage: p.coverImage ?? null,
      category: p.categories?.[0] ?? "",
      seoTitle: p.title,
      metaDescription: p.excerpt ?? "",
      ogImage: p.coverImage ?? null,
      wordCount: p.wordCount ?? 0,
      faqs: p.faqs ?? null,
      authorName: p.author?.name ?? null,
      authorTitle: p.author?.title ?? null,
      status: "published",
      publishedAt: new Date(p.date),
      createdAt: new Date(p.date),
    })
    .returning();
  return rows[0];
}

/** Keeps the full old row before every bot edit, so any bad edit can be undone by hand. */
export async function savePostVersion(row: typeof posts.$inferSelect, editedBy: string) {
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS nifs.post_versions (
      id SERIAL PRIMARY KEY,
      post_id INTEGER NOT NULL,
      slug VARCHAR(255) NOT NULL,
      edited_by TEXT NOT NULL,
      old_row JSONB NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `);
  await db.execute(sql`
    INSERT INTO nifs.post_versions (post_id, slug, edited_by, old_row)
    VALUES (${row.id}, ${row.slug}, ${editedBy}, ${JSON.stringify(row)}::jsonb)
  `);
}
