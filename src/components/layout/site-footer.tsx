"use client";

import { NifsCrest } from "@/components/nifs-crest";
import { accreditations } from "@/lib/data/centers";
import { primaryNav } from "@/lib/data/nav";
import Link from "next/link";
import { useState } from "react";

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/nifsindia",
    label: "NIFS India on Instagram",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/school/nifsindia",
    label: "NIFS India on LinkedIn",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@nifsinstitute",
    label: "NIFS India on YouTube",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/NIFSINDIA.NET",
    label: "NIFS India on Facebook",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
      </svg>
    ),
  },
];

/**
 * Accordion wrapper — mobile only.
 * On desktop (md+) the button is hidden and content always visible.
 * On mobile the button toggles visibility of children.
 */
function FooterAccordion({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      {/* Mobile toggle button — hidden on md+ */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="md:hidden w-full flex items-center justify-between font-display italic text-lg py-1 cursor-pointer bg-transparent border-none text-background"
      >
        {title}
        <span
          className="text-background/60 transition-transform duration-200 text-xl leading-none"
          style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
          aria-hidden="true"
        >
          +
        </span>
      </button>

      {/* Desktop heading — always visible, no interactivity */}
      <h3 className="hidden md:block font-display italic text-lg">{title}</h3>

      {/* Content: always visible on desktop, toggled on mobile */}
      <div className={open ? "mt-4" : "hidden md:block md:mt-4"}>
        {children}
      </div>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer
      role="contentinfo"
      data-path-target="true"
      className="border-t border-border bg-foreground text-background"
    >
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand — always visible on mobile, no accordion */}
          <div>
            <div className="flex items-center gap-2">
              <NifsCrest className="h-10 w-10" />
              <span className="font-sans text-xl font-bold">NIFS</span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-background/70">
              National Institute of Fire and Safety — igniting careers in fire
              engineering and industrial safety since 2004. An ISO 9001:2015
              certified unit of SSB Institute of Higher Studies Educational
              Society. NIFS brings 25+ years of experience in safety training.
            </p>
            <div
              className="mt-5 flex items-center gap-2.5"
              aria-label="NIFS India social media"
            >
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.name}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-background/20 text-background/75 transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Explore — accordion on mobile, always-expanded on desktop */}
          <FooterAccordion title="Explore">
            <ul className="space-y-2 text-sm text-background/70">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-background">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </FooterAccordion>

          {/* Career Guides — accordion on mobile, always-expanded on desktop */}
          <FooterAccordion title="Career Guides">
            <ul className="space-y-2 text-sm text-background/70">
              <li>
                <Link
                  href="/blog/safety-officer-salary-in-india-2026-complete-guide/"
                  className="hover:text-background"
                >
                  Safety Officer Salary 2026
                </Link>
              </li>
              <li>
                <Link
                  href="/fire-and-safety-course/"
                  className="hover:text-background"
                >
                  Fire &amp; Safety Course Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/top-fire-and-safety-courses-after-10th-12th-graduation-2026/"
                  className="hover:text-background"
                >
                  Safety Courses After 12th
                </Link>
              </li>
              <li>
                <Link
                  href="/how-to-become-a-safety-officer-in-india/"
                  className="hover:text-background"
                >
                  How to Become a Safety Officer
                </Link>
              </li>
              <li>
                <Link href="/blog/" className="hover:text-background">
                  Safety Career Insights &amp; Blog
                </Link>
              </li>
            </ul>
          </FooterAccordion>

          {/* Accreditations — accordion on mobile, always-expanded on desktop */}
          <FooterAccordion title="Accreditations">
            <ul className="space-y-2 text-sm text-background/70">
              {accreditations
                .filter((a) => a.name !== "NSDC" && a.name !== "Skill India")
                .slice(0, 3)
                .flatMap((a) =>
                  a.name === "Acharya Nagarjuna University"
                    ? [
                        <li key={a.name}>{a.name}</li>,
                        <li key="anu-fire-safety-dept">
                          <a
                            href="https://www.nagarjunauniversity.ac.in/departments/science/firesafety/"
                            target="_blank"
                            rel="noopener"
                            className="hover:text-background"
                          >
                            Fire Safety Dept (ANU)
                          </a>
                        </li>,
                      ]
                    : [<li key={a.name}>{a.name}</li>],
                )}
            </ul>
          </FooterAccordion>

          {/* Contact — always visible on mobile, no accordion */}
          <div>
            <h3 className="font-display italic text-lg">Contact</h3>
            <p className="mt-4 text-sm text-background/70">
              Door No. 47-10-15, 2nd Lane, Dwarakanagar, AG Avenue Building, 3rd
              Floor, Visakhapatnam (A.P.) – 530016
            </p>
            <p className="mt-2 text-sm text-background/70">
              <a
                href="tel:+918374340999"
                className="hover:text-background transition-colors"
              >
                +91-8374-340-999
              </a>
            </p>
            <p className="mt-1 text-sm text-background/70">
              <a
                href="mailto:headoffice@nifsindia.com"
                className="hover:text-background transition-colors"
              >
                headoffice@nifsindia.com
              </a>
            </p>
            <Link
              href="/admissions"
              className="mt-4 inline-block rounded-sm bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
            >
              Apply Now
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-background/20 pt-6 text-xs text-background/50 md:flex-row">
          <span>
            © {new Date().getFullYear()} NIFS India. All rights reserved.
          </span>
          <div className="flex items-center gap-3">
            <span>Igniting Careers in Fire and Industrial Safety</span>
            <span>•</span>
            <Link
              href="/privacy-policy/"
              className="hover:text-background transition-colors"
            >
              Privacy
            </Link>
            <span>•</span>
            <Link
              href="/login"
              className="hover:text-background transition-colors"
            >
              Login
            </Link>
          </div>
          <span>
            Crafted by{" "}
            <a
              href="https://vyzma.in"
              target="_blank"
              rel="noopener"
              className="hover:text-background"
            >
              Vyzma.in
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
