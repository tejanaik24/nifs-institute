import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/page-hero";
import { EnquiryForm } from "@/components/sections/enquiry-form";

export const metadata: Metadata = {
  title: "Admissions — How to Apply | NIFS India",
  description:
    "Apply to NIFS India's Fire & Industrial Safety and Health, Safety & Environment courses. Education loans available for all courses.",
  alternates: { canonical: "/admissions/" },
  openGraph: {
    title: "Admissions — How to Apply | NIFS India",
    description:
      "Apply to NIFS India's Fire & Industrial Safety and Health, Safety & Environment courses. Education loans available for all courses.",
    url: "https://nifsindia.net/admissions/",
  },
};

const steps = [
  { title: "Choose your course", body: "Pick a program that matches your current stage — Certificate, Diploma, PG Diploma, or B.Sc." },
  { title: "Submit your enquiry", body: "Fill the form below or call us directly at +91 83743 40999 — our admissions team responds within 24 hours." },
  { title: "Document verification", body: "Submit eligibility documents; our team verifies and confirms your seat." },
  { title: "Begin classes", body: "Join classroom or online batches, with education loan support available for all courses." },
];

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Admissions Open"
        title="How to apply"
        description="Diploma, PG Diploma, Degree and International courses — education loans available for all programs."
      />

      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-16 px-6 py-16 lg:grid-cols-2 lg:px-10">
        <div className="order-2 lg:order-1">
          <h2 className="font-display text-2xl italic">The Process</h2>
          <ol className="mt-6 space-y-8">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="font-display flex h-9 w-9 shrink-0 items-center justify-center border border-primary text-sm italic text-primary">
                  {i + 1}
                </span>
                <div>
                  <p className="font-medium">{s.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="order-1 lg:order-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl italic">Enquire Now</h2>
            <Link
              href="/courses/abroad-students/"
              className="inline-flex items-center rounded-full border border-border px-3.5 py-1.5 text-xs font-semibold text-muted-foreground hover:border-primary hover:text-primary transition-colors"
            >
              International Students →
            </Link>
          </div>
          <div className="mt-6">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
