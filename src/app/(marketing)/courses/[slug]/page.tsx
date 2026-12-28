import { CoursePhoto } from "@/components/course-photo";
import { fitMeta } from "@/lib/seo/fit";
import WhatsAppSeatChecker from "@/components/ui/whatsapp-seat-checker";
import { EnquiryForm } from "@/components/sections/enquiry-form";
import { courses } from "@/lib/data/courses";
import { SITE } from "@/lib/data/site-constants";
import { BreadcrumbSchema, CourseSchema, FAQSchema } from "@/lib/seo/schema";
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course) return {};
  const title = course.seoTitle ?? `${course.name} | NIFS India`;
  const description = course.seoDescription ?? course.summary;
  const canonicalUrl = `https://nifsindia.net/courses/${slug}/`;
  return fitMeta({
    title,
    description,
    alternates: { canonical: `/courses/${slug}/` },
    openGraph: { title, description, url: canonicalUrl },
  });
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course) notFound();

  const faqs = course.faqs ?? [
    {
      question: `What is ${course.name}?`,
      answer: course.summary,
    },
    {
      question: `What is the eligibility for ${course.name}?`,
      answer: `${course.name} requires ${course.eligibility}. The course duration is ${course.duration} and is available in ${course.mode} mode.`,
    },
    {
      question: `What is the duration of ${course.name}?`,
      answer: `${course.name} has a duration of ${course.duration}.`,
    },
    {
      question: `What are the career opportunities after ${course.name}?`,
      answer: `After completing ${course.name}, graduates can pursue careers as ${course.careers.join(", ")}.`,
    },
    {
      question: `Is ${course.name} recognized by the government?`,
      answer:
        course.accreditedBy === "NSDC"
          ? `Yes, ${course.name} is NSDC-affiliated. NIFS India is also ISO 9001:2015 certified.`
          : course.accreditedBy === "ANU"
            ? `${course.name} is offered in association with Acharya Nagarjuna University. NIFS India is also NSDC-approved and ISO 9001:2015 certified.`
            : course.accreditedBy === "SBTET-AP"
              ? `${course.name} is affiliated to the State Board of Technical Education & Training, Andhra Pradesh (SBTET-AP). NIFS India is also NSDC-approved and ISO 9001:2015 certified.`
              : `NIFS India is an NSDC & Skill India approved, ISO 9001:2015 certified training institute.`,
    },
  ];

  return (
    <>
      <CourseSchema
        name={course.name}
        description={course.summary}
        url={`https://nifsindia.net/courses/${course.slug}/`}
        duration={course.duration}
        tier={course.tier}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://nifsindia.net" },
          { name: "Courses", url: "https://nifsindia.net/courses/" },
          {
            name: course.name,
            url: `https://nifsindia.net/courses/${course.slug}/`,
          },
        ]}
      />
      <FAQSchema faqs={faqs} />
      <article className="pt-32 lg:pt-36">
        <div className="mx-auto max-w-5xl px-6 py-12 lg:px-10">
          <div data-path-target="true">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              {course.tier}
            </span>
            <h1 className="font-display mt-3 max-w-3xl text-4xl italic leading-tight md:text-5xl">
              {course.h1 ?? course.name}
            </h1>
            <p className="speakable-summary mt-6 max-w-2xl text-lg text-muted-foreground">
              {course.summary}
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href="/admissions/"
                className="bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground"
              >
                Enquire Now
              </a>
              <a
                href={`https://wa.me/917093058594?text=${encodeURIComponent(`Hi NIFS, I want to know more about ${course.name}, course fees, eligibility and admissions.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-border px-7 py-3.5 text-sm font-medium hover:bg-muted"
              >
                WhatsApp Us
              </a>
            </div>
            {course.slug === "advanced-diploma-in-industrial-safety-adis" && (
              <>
                <div className="mt-6 max-w-2xl rounded-xl border border-border bg-card p-5">
                  <h2 className="font-display text-xl italic text-foreground">
                    ADIS course fees
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    ADIS (Advanced Diploma in Industrial Safety) course fees at NIFS depend on the centre and classroom or online mode, so NIFS shares the exact fee on request. ADIS runs 12 months, is open to 10+2 or diploma students, and carries an ANU certificate.
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    Ask for the fee breakup in writing. To get the ADIS fee for your centre, use the Request Call Back form on this page or{" "}
                    <Link href="/admissions/" className="font-medium text-primary underline underline-offset-4">
                      NIFS admissions
                    </Link>, or WhatsApp{" "}
                    <a
                      href="https://wa.me/917093058594?text=Hi%20NIFS%2C%20please%20share%20the%20ADIS%20course%20fee%20for%20my%20centre."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-primary underline underline-offset-4"
                    >
                      +91 70930 58594
                    </a>. See our{" "}
                    <Link
                      href="/blog/safety-officer-course-fees-in-india-what-the-fee-should-cover/"
                      className="font-medium text-primary underline underline-offset-4"
                    >
                      safety officer course fees guide
                    </Link>.
                  </p>
                </div>
                <p className="mt-4 max-w-2xl text-base text-muted-foreground">
                  ADIS ka full form hai Advanced Diploma in Industrial Safety.
                </p>
                <div className="mt-6 max-w-2xl overflow-x-auto">
                  <table className="w-full border border-border text-left text-sm">
                    <thead className="bg-muted">
                      <tr>
                        <th className="p-3 font-medium">Course</th>
                        <th className="p-3 font-medium">Full form</th>
                        <th className="p-3 font-medium">Eligibility</th>
                        <th className="p-3 font-medium">Duration</th>
                      </tr>
                    </thead>
                    <tbody>
                      {courses
                        .filter((c) =>
                          [
                            "advanced-diploma-in-industrial-safety-adis",
                            "diploma-in-fire-safety",
                          ].includes(c.slug),
                        )
                        .map((c) => (
                          <tr key={c.slug} className="border-t border-border">
                            <td className="p-3 font-medium">{c.shortName}</td>
                            <td className="p-3">
                              {c.name.replace(/\s*\(.*\)$/, "")}
                            </td>
                            <td className="p-3">{c.eligibility}</td>
                            <td className="p-3">{c.duration}</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
            {course.slug === "industrial-safety-engineer-sbtet" && (
              <p className="mt-3 max-w-2xl text-base text-muted-foreground">
                SBTET full form is State Board of Technical Education &amp; Training, Andhra Pradesh. SBTET is a government board, not a course. NIFS India&apos;s Industrial Safety Engineer program is affiliated to SBTET AP and runs as a one-year, full-time classroom course. Call or WhatsApp +91 83743 40999 for fees and the next batch.
              </p>
            )}
          </div>

          <div
            data-path-target="true"
            className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
          >
            {[
              { label: "Duration", value: course.duration, isAction: true, targetId: "#faq" },
              { label: "Eligibility", value: course.eligibility, isAction: true, targetId: "#faq" },
              { label: "Mode", value: course.mode, isAction: true, targetId: "#faq" },
              { label: "Tier", value: course.tier, isAction: true, targetId: "#curriculum" },
              { label: "Fee Aid", value: "EMI & Assistance", isAction: true, targetId: "#fee-brochure" },
            ].map((f) =>
              f.isAction ? (
                <a
                  key={f.label}
                  href={f.targetId}
                  className="border border-border p-3.5 rounded-sm bg-card transition-colors hover:border-primary/50 group block cursor-pointer"
                >
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold flex items-center justify-between">
                    <span>{f.label}</span>
                    <span className="text-[9px] text-primary font-bold">↓</span>
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                    {f.value}
                  </p>
                </a>
              ) : (
                <div
                  key={f.label}
                  className="border border-border p-3.5 rounded-sm bg-card select-none cursor-default pointer-events-none"
                >
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">
                    {f.label}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-bold text-foreground">{f.value}</p>
                </div>
              ),
            )}
          </div>

          {/* Upfront Fee Transparency & Search Intent Resolution */}
          <div
            id="fee-brochure"
            className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-primary/5 border border-primary/20 px-4 py-2.5 text-xs text-muted-foreground"
          >
            <span className="flex items-center gap-1.5 font-medium text-foreground">
              <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
              Contact for fees. Flexible Installment / EMI options across all {SITE.centerCount} centers.
            </span>
            <a
              href={`https://wa.me/917093058594?text=${encodeURIComponent(`Hi NIFS, I want to know the 2026 fee structure, installment plans, and syllabus for ${course.name}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-primary hover:underline inline-flex items-center gap-1 shrink-0"
            >
              <span>Request Fee &amp; Syllabus on WhatsApp</span>
              <span>&rarr;</span>
            </a>
          </div>

          {/* Trust Badges Bar */}
          <div
            data-path-target="true"
            className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 border-y border-border py-4 select-none cursor-default pointer-events-none"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
              <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
              <span>NSDC / Govt Approved</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
              <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
              <span>25+ Years Legacy</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
              <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
              <span>{SITE.centerCount} Centers in India</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
              <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
              <span>{SITE.studentsPlaced} Alumni</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
              <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
              <span>ISO 9001:2015</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
              <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
              <span>Practical Training Yard</span>
            </div>
          </div>

          {/* University Collaboration Moat Card */}
          {course.accreditedBy === "ANU" && (
            <div className="mt-8 rounded-2xl border-2 border-primary/40 bg-primary/5 p-6 sm:p-8 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-md">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-primary/10 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-primary">
                      State Government University Degree
                    </span>
                    <span className="rounded-full bg-background px-3 py-0.5 text-xs font-bold text-muted-foreground border border-border">
                      NAAC &apos;A+&apos; Accredited
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                    Awarded in Academic Collaboration with Acharya Nagarjuna
                    University
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    This degree program is directly conferred by{" "}
                    <strong>Acharya Nagarjuna University (ANU)</strong>, a
                    premier Andhra Pradesh State Government University
                    established under the UGC Act, 1956. Unlike autonomous
                    private certificates, ANU degree qualifications provide 100%
                    legal eligibility under{" "}
                    <strong>Section 40B of The Factories Act, 1948</strong>,
                    qualify for Central/State PSU recruitment drives (IOCL,
                    ONGC, NTPC, SAIL), and are fully eligible for{" "}
                    <strong>
                      Ministry of External Affairs (MEA) attestation
                    </strong>{" "}
                    for overseas employment across Gulf countries (UAE, Saudi
                    Arabia, Qatar).
                  </p>
                  <div className="pt-2">
                    <Link
                      href="/blog/nifs-india-achieves-milestone-collaboration-with-acharya-nagarjuna-university/"
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-primary hover:underline"
                    >
                      <ShieldCheck className="h-4 w-4" />
                      <span>
                        Read Full Statutory Degree Recognition &amp; Legal MoU
                        Details &rarr;
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div
            data-path-target="true"
            className="relative mt-8 aspect-[16/7] w-full overflow-hidden rounded-sm border border-border"
          >
            <CoursePhoto
              desktopWidth="1024px"
              src={course.image}
              alt={`${course.name} — practical training`}
              className="object-cover"
            />
          </div>

          {/* Section: What You Will Learn & Career Scope */}
          <div id="curriculum" className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-6">
              <h2 className="font-display text-2xl italic text-foreground">
                Core Curriculum &amp; Modules
              </h2>
              <p className="text-xs text-muted-foreground mt-1 mb-4">
                Hands-on practical &amp; statutory compliance modules covered in
                this program:
              </p>
              <ul className="space-y-3">
                {course.subjects.map((s) => (
                  <li
                    key={s}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-border bg-card p-6">
              <h2 className="font-display text-2xl italic text-foreground">
                Career Paths &amp; Designations
              </h2>
              <p className="text-xs text-muted-foreground mt-1 mb-4">
                Immediate job designations our graduates step into upon course
                completion:
              </p>
              <ul className="space-y-3">
                {course.careers.map((c) => (
                  <li
                    key={c}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm">
                <Link
                  href="/placements/"
                  className="font-medium text-primary underline underline-offset-4"
                >
                  see current safety openings
                </Link>
              </p>
            </div>
          </div>

          {/* Section: Statutory Importance & Legal Value */}
          <div
            id="salary-scope"
            className="mt-12 space-y-4 rounded-2xl border border-border bg-muted/30 p-6 sm:p-8"
          >
            <h2 className="font-display text-2xl italic text-foreground">
              Statutory Legal Mandate &amp; Industrial Demand
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Under the{" "}
              <strong>
                Occupational Safety, Health and Working Conditions Code, 2020
              </strong>{" "}
              (in force since 21 November 2025), factories and other
              establishments that meet the prescribed thresholds must appoint
              qualified safety officers.
            </p>
            <p className="text-sm">
              <Link
                href="/blog/safety-officer-salary-in-india-2026-complete-guide/"
                className="font-medium text-primary underline underline-offset-4"
              >
                See safety officer salary per month in India, with sources
              </Link>
            </p>
          </div>
          {/* Section: Practical Training Yard Experience */}
          <div className="mt-12 space-y-4 rounded-2xl border border-primary/20 bg-primary/5 p-6 sm:p-8">
            <h2 className="font-display text-2xl italic text-foreground">
              Real Hands-On Drills at NIFS Practical Training Yard
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Theoretical knowledge alone is never sufficient on an industrial
              plant floor. At NIFS India, every student enrolled in{" "}
              {course.name} receives intense physical training at our dedicated
              Practical Firefighting and Safety Yard:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                <span>
                  Live Class A, B, C, D fire suppression with dry powder, CO₂,
                  and foam.
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                <span>
                  Self-Contained Breathing Apparatus (SCBA) in zero-visibility
                  smoke chambers.
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                <span>
                  High-altitude rescue, harness inspection, and scaffolding
                  safety.
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                <span>
                  Chemical spill management, emergency response planning, and
                  first aid triage.
                </span>
              </div>
            </div>
          </div>

          {/* Top Recruiters */}
          <div className="mt-12 space-y-4">
            <h2 className="font-display text-2xl italic text-foreground">
              Top Hiring Partners for {course.shortName}
            </h2>
            <p className="text-xs text-muted-foreground">
              Our alumni work across industrial sectors, including:
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-2">
              {[
                "Larsen & Toubro (L&T)",
                "Adani Group",
                "Reliance Industries",
                "ITC Limited",
                "GMR Group",
                "MEIL",
                "Amazon India",
                "Sun Pharma",
              ].map((comp) => (
                <span
                  key={comp}
                  className="text-xs font-semibold text-foreground"
                >
                  {comp}
                </span>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div id="faq" className="mt-12 space-y-4">
            <h2 className="font-display text-2xl italic text-foreground">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6 pt-2">
              {faqs.map((f) => (
                <div key={f.question} className="border-b border-border pb-6">
                  <h3 className="font-medium">{f.question}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {f.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* WhatsApp Seat Checker */}
          <div className="mt-14">
            <WhatsAppSeatChecker
              courseName={course.name}
              isUniversityDegree={course.accreditedBy === "ANU"}
            />
          </div>

          {/* Inline Enquiry Form */}
          <div className="mt-12 rounded-xl border border-border bg-card p-6 sm:p-8">
            <h2 className="font-display text-2xl italic text-foreground">
              Request {course.name} Fees &amp; Callback
            </h2>
            <p className="mt-2 text-sm text-muted-foreground mb-6">
              Submit your details below or WhatsApp us for eligibility, batch dates, and nearest centre info.
            </p>
            <EnquiryForm />
          </div>

          {/* Action Bar */}
          <div className="mt-16 flex flex-wrap items-center gap-4 border-t border-border pt-10">
            <a
              href={`https://wa.me/917093058594?text=${encodeURIComponent(`Hi NIFS, I want to know more about ${course.name}, course fees, eligibility and admissions.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-[#25D366] hover:bg-[#20bd5a] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#25D366]/25 transition-all duration-200"
            >
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.173.086.275.072.376-.043.101-.116.433-.506.549-.68.116-.173.231-.144.39-.086s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824zm-3.423-14.416c-6.627 0-12 5.373-12 12 0 2.112.551 4.095 1.517 5.823l-1.61 5.877 6.04-1.584c1.664.908 3.567 1.424 5.592 1.424 6.627 0 12-5.373 12-12s-5.373-12-12-12z" />
              </svg>
              <span>Chat on WhatsApp for Fees &amp; Eligibility</span>
            </a>
            <Link
              href="/admissions"
              className="bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 rounded-sm"
            >
              Apply Online
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary"
            >
              All courses <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
