import { SITE } from "@/lib/data/site-constants";
import type { Metadata } from "next";
import { Overpass } from "next/font/google";
import { ICONS } from "./icons";
import styles from "./links.module.css";

// The page the Instagram bio opens (replaces Linktree). Sits outside
// (marketing) so it renders without the site header, footer and widgets.
// WhatsApp and call taps are counted by the trackers in the root layout.
const overpass = Overpass({
  variable: "--font-overpass",
  subsets: ["latin"],
  weight: ["500", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NIFS India Links: WhatsApp, Admission, Courses, Centres",
  description:
    "Message NIFS on WhatsApp, apply for admission, see all fire and industrial safety courses, or find your nearest centre.",
  // Only meant for people coming from the Instagram bio, not for Google.
  robots: { index: false, follow: true },
};

const WHATSAPP =
  "https://wa.me/917093058594?text=" +
  encodeURIComponent("Hi NIFS, I came from Instagram. Please tell me about course fees and batch dates.");

const SIGNS = [
  { color: "green", icon: "whatsapp", title: "WhatsApp us", note: "Ask about fees and batch dates", href: WHATSAPP },
  { color: "red", icon: "apply", title: "Apply for admission", note: "Fill the form, we call you back", href: "/admissions/" },
  { color: "blue", icon: "courses", title: "See all courses", note: "ADIS, DFS, ADFS, B.Sc and more", href: "/courses/" },
  { color: "yellow", icon: "centre", title: "Find your nearest centre", note: SITE.tagline, href: "/centers/" },
  { color: "green", icon: "free", title: "Free safety course", note: "Ergonomic Safety, 3 hours, online", href: "/courses/ergonomic-safety/" },
  { color: "red", icon: "call", title: "Call us", note: "83743 40999", href: "tel:+918374340999" },
] as const;

const SOCIAL = [
  { icon: "instagram", label: "NIFS on Instagram", href: "https://www.instagram.com/nifsindia/" },
  { icon: "youtube", label: "NIFS on YouTube", href: "https://www.youtube.com/@nifsinstitute" },
  { icon: "linkedin", label: "NIFS on LinkedIn", href: "https://www.linkedin.com/school/nifsindia" },
  { icon: "facebook", label: "NIFS on Facebook", href: "https://www.facebook.com/NIFSINDIA.NET" },
] as const;

const FILLED = new Set<string>(["whatsapp", ...SOCIAL.map((s) => s.icon)]);

function Icon({ name }: { name: keyof typeof ICONS }) {
  const paint = FILLED.has(name)
    ? { fill: "currentColor" }
    : {
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2.1,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
      };
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...paint}>
      {ICONS[name]}
    </svg>
  );
}

export default function LinksPage() {
  return (
    <main id="main-content" className={`${overpass.variable} ${styles.page}`}>
      <div className={styles.wrap}>
        <header className={styles.head}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/nifs-logo-links.webp" alt="NIFS" width={276} height={276} />
          <div>
            <h1>Fire and industrial safety courses</h1>
            <p>National Institute of Fire and Safety</p>
          </div>
        </header>
        <ul className={styles.signs}>
          {SIGNS.map((s) => (
            <li key={s.title}>
              <a className={`${styles.sign} ${styles[s.color]}`} href={s.href}>
                <span className={styles.icon}>
                  <Icon name={s.icon} />
                </span>
                <span className={styles.text}>
                  <strong>{s.title}</strong>{" "}
                  <span>{s.note}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <nav className={styles.social} aria-label="NIFS social pages">
          {SOCIAL.map((s) => (
            <a key={s.icon} href={s.href} aria-label={s.label}>
              <Icon name={s.icon} />
            </a>
          ))}
        </nav>
      </div>
    </main>
  );
}
