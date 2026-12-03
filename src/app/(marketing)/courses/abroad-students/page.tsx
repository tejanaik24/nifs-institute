import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Building2, Globe2, GraduationCap, Award, FileCheck2, Compass } from "lucide-react";
import { AbroadStudentsForm } from "@/components/sections/abroad-students-form";

const title = "Fire & Safety Courses in India for International Students";
const description =
  "Study fire and industrial safety in India as a foreign student. Advance Diploma in Industrial Safety (1 year) and B.Sc. Honours Fire & Industrial Safety (4 years), listed on the Study in India portal under Acharya Nagarjuna University.";
const url = "https://nifsindia.net/courses/abroad-students/";

export const metadata: Metadata = {
  title: `${title} | NIFS`,
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    siteName: "NIFS India",
    locale: "en_IN",
    title,
    description,
    url,
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-default.jpg"],
  },
  other: { "twitter:url": url },
};

// Facts below are from the Study in India portal (studyinindia.gov.in), 2026-27 listing, checked 2026-12-02.
const FAQS = [
  {
    q: "Can international students study fire and safety in India?",
    a: "Yes. NIFS India's two international programs, the Advance Diploma in Industrial Safety and the B.Sc. Honours (Fire and Industrial Safety), are listed on the Government of India Study in India portal under Acharya Nagarjuna University, Guntur, for the 2026-27 year.",
  },
  {
    q: "What is the fee for foreign students?",
    a: "Fees are set by Acharya Nagarjuna University and can differ by country. Contact the NIFS international desk for the current fee for your country before you apply.",
  },
  {
    q: "Do I need to register on the Study in India portal?",
    a: "Yes. From the 2025-26 academic year, every foreign student coming to India for higher studies must register on the Study in India portal and get an SII ID. You need this SII ID for your student visa application.",
  },
  {
    q: "Which visa do I need to study in India?",
    a: "Students registered on the Study in India portal can apply for an Indian student visa, including the e-student visa, using their SII ID and the offer letter from the institution.",
  },
  {
    q: "What do I do after I land in India?",
    a: "Register with the FRRO (Foreigners Regional Registration Office) through e-FRRO within 14 days of arrival, using your SII ID.",
  },
  {
    q: "Is Acharya Nagarjuna University recognised?",
    a: "Acharya Nagarjuna University is a public state university in Andhra Pradesh, established in 1976. It holds a NAAC A+ grade and has a hostel for international students. It ranked 97 overall in NIRF 2024.",
  },
];

const STEPS = [
  { t: "Send your details", d: "Fill the form on this page so the NIFS international desk can guide you." },
  { t: "Get your SII ID", d: "Register on the Study in India portal. The SII ID is compulsory for every foreign student." },
  { t: "Apply to the course", d: "Find Acharya Nagarjuna University on the portal and apply for your chosen program." },
  { t: "Receive offer letter", d: "Accept the offer letter issued for your program." },
  { t: "Apply for student visa", d: "Apply for the Indian student visa or e-student visa with your SII ID and offer letter." },
  { t: "Register with FRRO", d: "Within 14 days of landing in India, register on e-FRRO using your SII ID." },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function AbroadStudentsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* Clean, Elevated Campus Photographic Hero Section */}
      <section className="relative overflow-hidden border-b border-border/80 pt-32 sm:pt-40 md:pt-44 pb-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Navigation Breadcrumb */}
          <div className="mb-6 flex justify-center">
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground backdrop-blur-md hover:border-primary/50 hover:text-primary transition-all"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to All Courses
            </Link>
          </div>

          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary shadow-xs">
              <Globe2 className="h-4 w-4" /> International Safety Programs · ANU Collaboration
            </div>

            <h1 className="font-display mt-5 text-3xl sm:text-5xl md:text-6xl italic leading-tight text-foreground">
              {title}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-muted-foreground font-normal leading-relaxed">
              Study fire and industrial safety in India. Our two international programs are listed on the Government of India Study in India portal under Acharya Nagarjuna University (ANU), Guntur, a NAAC A+ public university.
            </p>

            {/* Quick Badges */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-xs font-medium">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/90 bg-card px-3.5 py-1.5 shadow-xs">
                <Building2 className="h-3.5 w-3.5 text-primary" /> Acharya Nagarjuna University (ANU) Affiliated
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/90 bg-card px-3.5 py-1.5 shadow-xs">
                <GraduationCap className="h-3.5 w-3.5 text-primary" /> 2 Programs on Study in India Portal
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/90 bg-card px-3.5 py-1.5 shadow-xs">
                <Award className="h-3.5 w-3.5 text-primary" /> Global Placement Assistance
              </span>
            </div>
          </div>

          {/* Dedicated High-Clarity Showcase Photo Card (Zero blur, full sharpness) */}
          <div className="mt-10 mx-auto max-w-5xl">
            <div className="group relative aspect-[16/10] sm:aspect-[21/9] w-full overflow-hidden rounded-2xl sm:rounded-3xl border-2 border-border/80 shadow-2xl bg-muted">
              <Image
                src="/images/real/vizag/mou-acharya-nagarjuna-university-vizag-v2.webp"
                alt="Official MoU signing and academic collaboration between NIFS India and Acharya Nagarjuna University"
                fill
                quality={95}
                sizes="(max-width: 768px) 100vw, 1100px"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                priority
              />
              {/* Subtle bottom vignette only so text badge is readable, leaving 85% of photo 100% crisp */}
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-white">
                <div className="flex items-center gap-2">
                  <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs sm:text-sm font-semibold tracking-wide drop-shadow-sm">
                    NIFS India Academic Collaboration · Acharya Nagarjuna University (ANU)
                  </span>
                </div>
                <span className="hidden sm:inline-block rounded-md bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-md">
                  University Affiliated
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Form Area */}
      <section className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 mt-12">
        <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
          Check the official listings on{" "}
          <a href="https://studyinindia.gov.in/courses/exploreallcoruses" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4">
            Study in India
          </a>{" "}
          and{" "}
          <a href="https://www.nagarjunauniversity.ac.in/anuisc/ugprograms.php" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4">
            Acharya Nagarjuna University
          </a>
          .{" "}
          <Link href="/blog/study-fire-and-safety-in-india-as-an-international-student-guide/" className="font-semibold text-primary underline underline-offset-4">
            Read the international student guide
          </Link>
          .
        </p>
        <AbroadStudentsForm />
      </section>

      {/* Course Details Deep Dive Section with Realistic Imagery */}
      <section className="mx-auto mt-28 max-w-6xl px-4 sm:px-6 lg:px-8 border-t border-border/80 pt-20">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            Sanctioned Curriculums
          </span>
          <h2 className="font-display mt-2 text-3xl italic sm:text-4xl">
            Two International Programs
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
            Two university programs for international students who want a career in fire and industrial safety.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Card 1: ADIS with Industrial Safety Inspection Image */}
          <div className="group overflow-hidden rounded-3xl border border-border bg-card shadow-lg transition-all duration-300 hover:border-primary/50 hover:shadow-xl flex flex-col justify-between">
            <div>
              {/* Realistic Course Image */}
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-muted">
                <Image
                  src="/images/courses/abroad-adis-inspection.jpg"
                  alt="Industrial safety engineer inspecting hazard control equipment"
                  fill
                  quality={95}
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-card/90 via-card/20 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="rounded-lg bg-primary/95 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-md backdrop-blur-md">
                    1 Year Program
                  </span>
                </div>
                <div className="absolute bottom-3 left-4 right-4">
                  <span className="text-xs font-semibold text-foreground/90 bg-background/90 px-2.5 py-1 rounded-md backdrop-blur-md shadow-xs">
                    Technical Advanced Diploma
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7">
                <h3 className="font-display text-2xl italic leading-tight text-foreground">
                  Diploma - Advance Diploma in Industrial Safety
                </h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  A one-year diploma for people working in, or moving into, safety roles in manufacturing, oil &amp; gas, infrastructure and heavy engineering. Covers hazard identification, risk assessment (HIRA), chemical safety, and industrial hygiene.
                </p>
                <ul className="mt-6 space-y-2.5 text-xs text-foreground/90">
                  <li className="flex items-center gap-2">
                    <FileCheck2 className="h-4 w-4 text-primary shrink-0" />
                    <span>Built around Indian Factories Act &amp; HSE safety requirements</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <FileCheck2 className="h-4 w-4 text-primary shrink-0" />
                    <span>Intensive hands-on emergency evacuation &amp; firefighting drills</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <FileCheck2 className="h-4 w-4 text-primary shrink-0" />
                    <span>Ideal for foreign engineering graduates and safety professionals</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="p-6 sm:p-7 pt-0 border-t border-border/60 mt-4">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Duration</span>
                <span className="font-semibold text-primary">12 months</span>
              </div>
            </div>
          </div>

          {/* Card 2: B.Sc. Honors with Fire Command Vehicle & Tower Image */}
          <div className="group overflow-hidden rounded-3xl border border-border bg-card shadow-lg transition-all duration-300 hover:border-primary/50 hover:shadow-xl flex flex-col justify-between">
            <div>
              {/* Realistic Course Image */}
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-muted">
                <Image
                  src="/images/courses/abroad-bsc-fire-safety.jpg"
                  alt="Fire safety officer with mobile command vehicle and training tower"
                  fill
                  quality={95}
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-card/90 via-card/20 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="rounded-lg bg-primary/95 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-md backdrop-blur-md">
                    4 Years Degree
                  </span>
                </div>
                <div className="absolute bottom-3 left-4 right-4">
                  <span className="text-xs font-semibold text-foreground/90 bg-background/90 px-2.5 py-1 rounded-md backdrop-blur-md shadow-xs">
                    Undergraduate Honours Degree
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-7">
                <h3 className="font-display text-2xl italic leading-tight text-foreground">
                  B.Sc. - Honors (Fire and Industrial Safety)
                </h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  A full 4-year university honours degree affiliated with Acharya Nagarjuna University. Combines rigorous science education with real-world fire engineering, disaster management, structural safety, and occupational health administration.
                </p>
                <ul className="mt-6 space-y-2.5 text-xs text-foreground/90">
                  <li className="flex items-center gap-2">
                    <FileCheck2 className="h-4 w-4 text-primary shrink-0" />
                    <span>University degree from Acharya Nagarjuna University (NAAC A+, NIRF 2024: 97)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <FileCheck2 className="h-4 w-4 text-primary shrink-0" />
                    <span>Pathway to postgraduate study and safety officer careers</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <FileCheck2 className="h-4 w-4 text-primary shrink-0" />
                    <span>Comprehensive 4-year curriculum with internship placements</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="p-7 pt-0 border-t border-border/60 mt-4">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Duration</span>
                <span className="font-semibold text-primary">4 years (48 months)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How the Process Works */}
      <section className="mx-auto mt-28 max-w-5xl px-6 lg:px-10">
        <div className="rounded-3xl border border-border bg-muted/40 p-8 sm:p-12 shadow-sm">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
              <Compass className="h-3.5 w-3.5" /> 6-Step Admission Guide
            </span>
            <h2 className="font-display mt-2 text-2xl italic sm:text-3xl text-foreground">
              How to Apply from Abroad: SII ID, Visa and FRRO
            </h2>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 text-left">
            {STEPS.map((step, i) => (
              <li key={step.t} className="rounded-2xl border border-border bg-card p-6 shadow-xs">
                <span className="font-display flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm italic text-primary font-bold">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-semibold text-sm">{step.t}</h3>
                <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">{step.d}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 rounded-2xl border border-primary/20 bg-primary/5 p-5 text-center text-xs text-muted-foreground">
            Need immediate international admission counseling? Contact our dedicated desk via WhatsApp at{" "}
            <a
              href="https://wa.me/917093058594?text=Hi%20NIFS%2C%20I%20am%20an%20international%20student%20inquiring%20about%20admissions."
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-primary underline hover:text-primary/80 transition-colors"
            >
              +91 70930 58594
            </a>{" "}
            or email{" "}
            <a href="mailto:headoffice@nifsindia.com" className="font-bold text-primary underline hover:text-primary/80 transition-colors">
              headoffice@nifsindia.com
            </a>
            .
          </div>
        </div>
      </section>

      {/* FAQ for international students */}
      <section className="mx-auto mt-28 max-w-4xl px-6 lg:px-10">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">FAQ</span>
          <h2 className="font-display mt-2 text-2xl italic sm:text-3xl text-foreground">
            Fire &amp; Safety Course in India for Foreign Students: Questions Answered
          </h2>
        </div>
        <div className="mt-10 divide-y divide-border rounded-2xl border border-border bg-card">
          {FAQS.map((f) => (
            <details key={f.q} className="group p-6">
              <summary className="cursor-pointer list-none font-semibold text-sm text-foreground flex items-center justify-between gap-4">
                {f.q}
                <span className="text-primary transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-4 text-center text-[11px] text-muted-foreground">
          University details as listed on the Study in India portal (studyinindia.gov.in) for 2026-27.
        </p>
      </section>
    </div>
  );
}
