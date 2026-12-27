// Older posts link to addresses that redirect or no longer exist. They are
// corrected when a post is shown, so the stored post text stays as written.
const MOVED: Record<string, string> = {
  "/blog/industrial-safety-training-in-vizag-that-meets-national-and-global-standards/": "/blog/fire-safety-training-visakhapatnam-complete-guide/",
  "/blog/hands-on-fire-and-safety-training-in-vizag-for-real-world-emergency-skills/": "/blog/fire-safety-training-visakhapatnam-complete-guide/",
  "/blog/fire-and-safety-courses-in-visakhapatnam-a-path-to-secure-careers/": "/blog/fire-safety-training-visakhapatnam-complete-guide/",
  "/blog/industrial-safety-course-in-bhubaneswar-best-institute-certifications-and-career-opportunities/": "/blog/nifs-fire-safety-training-centers-chennai-vijayawada-guntur-bhubaneswar/",
  "/category/online-safety-training-courses/": "/blog/",
  "/category/health-and-safety-course/": "/blog/",
  "/jobs/": "/placements/",
  "/safety-officer-salary-in-india/": "/blog/safety-officer-salary-in-india-2026-complete-guide/",
  "/safety-officer-course-after-12th/": "/blog/top-fire-and-safety-courses-after-10th-12th-graduation-2026/",
  "/courses/advanced-diploma-in-fire-safety/": "/courses/advanced-diploma-in-fire-safety-adfs/",
  "/courses/post-diploma-in-industrial-safety-pdis/": "/courses/",
  "/category/safety-officer-course/": "/courses/",
};

// href="/path", href="https://nifsindia.net/path" and the www form.
const HREF = /(<a\b[^>]*?\bhref=")(?:https?:\/\/(?:www\.)?nifsindia\.net(?=[/"?#])|(?=\/(?!\/)))([^"?#]*)([^"]*")/gi;

export function fixBlogLinks(html: string): string {
  return html.replace(HREF, (_all, start: string, path: string, rest: string) => {
    let to = path || "/";
    const file = /\.[a-z0-9]+$/i.test(to);
    if (!file && !to.endsWith("/")) to += "/";
    return `${start}${MOVED[to] ?? to}${rest}`;
  });
}
