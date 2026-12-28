import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Flame } from "lucide-react";
import { BreadcrumbSchema, CourseSchema, FAQSchema } from "@/lib/seo/schema";
import { EnquiryForm } from "@/components/sections/enquiry-form";
import { NIFS_OG_IMAGE, SITE } from "@/lib/data/site-constants";

export const metadata: Metadata = {
  title: { absolute: "Fire and Safety Course 2027: Types, Eligibility, Duration" },
  description:
    `Compare DIS, DFS, ADFS, ADIS, PG DFS & B.Sc fire and safety courses. NSDC approved across 65+ centres in 20 states & UTs. Contact NIFS for fees.`,
  alternates: { canonical: "/fire-and-safety-course/" },
  openGraph: {
    title: "Fire and Safety Course India 2027 | NIFS",
    description:
      `Compare DIS, DFS, ADFS, ADIS, PG DFS & B.Sc fire and safety courses. NSDC approved across 65+ centres in 20 states & UTs. Contact NIFS for fees.`,
    url: "https://nifsindia.net/fire-and-safety-course/",
    images: [NIFS_OG_IMAGE],
  },
};

const faqs = [
  {
    question: "What is a fire and safety course?",
    answer: "A fire and safety course trains students in fire prevention, firefighting techniques, industrial safety protocols, emergency response planning, and workplace hazard management. Courses range from short certificates (3–6 months) to full degree programs (B.Sc — 3 years).",
  },
  {
    question: "Which fire and safety courses does NIFS offer in India?",
    answer: "NIFS fire and safety courses include: DFS (Diploma in Fire & Safety, 1 year), ADFS (Advanced Diploma in Fire & Safety, 18 months), DIS (Diploma in Industrial Safety, 12 months), ADIS (Advanced Diploma in Industrial Safety), and B.Sc in Fire & Industrial Safety (3 years). NIFS offers all these with NSDC approval.",
  },
  {
    question: "What is the eligibility for fire and safety courses in India?",
    answer: "The Certificate Course in Fire & Safety is open after 10th. DIS (Diploma in Industrial Safety) is open to 10th/SSC/HSE. DFS needs 10+2 or ITI. ADFS and ADIS need 10+2 or a diploma. PG diplomas need a bachelor's degree. B.Sc in Fire & Industrial Safety needs 10+2.",
  },
  {
    question: "What is the fee for fire and safety courses at NIFS?",
    answer: "Fees vary by course level and center. Contact NIFS directly at +91-8374-340-999 or visit /admissions for current fees. NIFS does not publish one fixed national fee as costs differ by center and intake.",
  },
  {
    question: "What jobs can I get after a fire and safety course?",
    answer: "Graduates work as Fire Safety Officer, Industrial Safety Officer, EHS Officer, Safety Supervisor, Emergency Response Coordinator, Safety Auditor, and in Gulf-based safety roles. Employers include Adani, L&T, ITC, GMR, Amazon, MEIL, and government PSUs.",
  },
  {
    question: "Which companies hire fire and safety diploma holders in India?",
    answer: "NIFS diploma holders have been placed with Adani, L&T, ITC, GMR, Amazon, and MEIL. Beyond NIFS's own placement record, fire and safety diploma holders across India are in demand at construction, manufacturing, oil & gas, power, aviation, and infrastructure companies, plus government PSUs, Indian Railways, airport authorities, and municipal fire services — sectors with a chronic shortage of trained safety officers.",
  },
  {
    question: "Are fire and safety courses from NIFS recognized by the government?",
    answer: "Yes. NIFS courses are NSDC-approved and Skill India certified. Programs are affiliated with Acharya Nagarjuna University (ANU), a government-recognized institution. NIFS is ISO 9001:2015 certified.",
  },
  {
    question: "Diploma, B.Voc, or B.Sc — which fire and safety course should I choose?",
    answer: "If budget and time are tight, a 1-year Diploma (DFS/DIS) is the fastest, most affordable entry point and is enough for entry-level Safety Officer roles — many candidates start here and upgrade to an Advanced Diploma later. B.Voc adds vocational/practical depth over 2-3 years for those wanting a stronger hands-on base. B.Sc in Fire & Industrial Safety (3 years) suits candidates aiming for supervisory or managerial roles from day one and gives more weight for government/PSU postings. A short diploma plus an internship is often a smarter budget move than jumping straight into a 3-year degree — it gets you working and earning sooner, with the option to upgrade qualifications later.",
  },
];

export default function FireAndSafetyCoursePage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://nifsindia.net" },
          { name: "Fire and Safety Course", url: "https://nifsindia.net/fire-and-safety-course/" },
        ]}
      />
      <CourseSchema
        name="Fire and Safety Courses at NIFS India (DIS, DFS, ADFS, ADIS, B.Sc)"
        description="NSDC-approved and ISO 9001:2015 certified fire and industrial safety courses across 65+ centres in 20 states & UTs, with Acharya Nagarjuna University certification on paid courses."
        url="https://nifsindia.net/fire-and-safety-course/"
        duration="6 Months to 3 Years"
        tier="Diploma, Advanced Diploma, PG Diploma & Degree"
      />
      <FAQSchema faqs={faqs} />

      <article className="pt-32 lg:pt-36">
        <div className="bg-primary/5 border-b border-border">
          <div className="mx-auto max-w-5xl px-6 py-14 lg:px-10">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">25+ Years · 65+ Centres in 20 States &amp; UTs · NSDC Approved · ISO 9001:2015</span>
            <h1 className="font-display mt-3 max-w-3xl text-4xl italic leading-tight md:text-5xl">
              Fire and Safety Courses in India — Complete 2027 Guide
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-foreground">
              A fire and safety course trains you to prevent fires, control workplace hazards and handle emergencies. At NIFS, options run from a 3–6 month certificate after 10th to DIS and DFS diplomas, ADIS, ADFS and a 3-year B.Sc. Paid courses carry an Acharya Nagarjuna University certificate. Contact NIFS for fees.
            </p>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              With 25+ years of training, 65+ centres across 20 states &amp; UTs, and 45,000+ alumni, NIFS India offers NSDC-approved, ISO 9001:2015 certified programmes from diploma to B.Sc, taught with India&apos;s Occupational Safety, Health and Working Conditions (OSH) Code, 2020 in view.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/admissions" className="bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground">
                Get Course Details
              </Link>
              <a href="https://wa.me/917093058594?text=I want details about fire and safety courses at NIFS" target="_blank" rel="noopener noreferrer" className="border border-border px-7 py-3.5 text-sm font-medium hover:bg-muted">
                WhatsApp: +91-70930-58594
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-5xl px-6 py-12 lg:px-10">

          {/* Course overview table */}
          <h2 className="font-display text-3xl italic">All Fire &amp; Safety Courses at NIFS (2027)</h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-sm border border-border">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left p-3 font-medium">Course</th>
                  <th className="text-left p-3 font-medium">Level</th>
                  <th className="text-left p-3 font-medium">Duration</th>
                  <th className="text-left p-3 font-medium">Eligibility</th>
                  <th className="text-left p-3 font-medium">Fees</th>
                  <th className="text-left p-3 font-medium">Details</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: "Diploma in Industrial Safety (DIS)", shortName: "DIS Course", slug: "diploma-in-industrial-safety-dis", level: "Diploma", duration: "12 Months", eligibility: "10th / SSC / HSE" },
                  { name: "Diploma in Fire & Safety (DFS)", shortName: "DFS Course", slug: "diploma-in-fire-safety", level: "Diploma", duration: "12 Months", eligibility: "10+2 / ITI" },
                  { name: "Advanced Diploma in Fire & Safety (ADFS)", shortName: "ADFS Course", slug: "advanced-diploma-in-fire-safety-adfs", level: "Advanced Diploma", duration: "18 Months", eligibility: "10+2 / Diploma" },
                  { name: "Advanced Diploma in Industrial Safety (ADIS)", shortName: "ADIS Course", slug: "advanced-diploma-in-industrial-safety-adis", level: "Advanced Diploma", duration: "12 Months", eligibility: "10+2 / Diploma" },
                  { name: "PG Diploma in Fire & Safety (PG DFS)", shortName: "PG DFS Course", slug: "pg-diploma-in-fire-safety-pg-dfs", level: "PG Diploma", duration: "12 Months", eligibility: "Any Graduate" },
                  { name: "B.Sc in Fire & Industrial Safety", shortName: "B.Sc Fire & Safety", slug: "b-sc-in-fire-industrial-safety", level: "B.Sc Degree", duration: "3 Years", eligibility: "10+2 / ITI / Diploma" },
                  { name: "Certificate Course in Fire & Safety (CCFS)", shortName: "CCFS Course", slug: "certificate-course-in-fire-safety", level: "Certificate", duration: "3–6 Months", eligibility: "10th Pass" },
                ].map((c, i) => (
                  <tr key={c.slug} className={i % 2 === 0 ? 'bg-background' : 'bg-muted/30'}>
                    <td className="p-3 font-medium">{c.name}</td>
                    <td className="p-3 text-muted-foreground">{c.level}</td>
                    <td className="p-3 text-muted-foreground">{c.duration}</td>
                    <td className="p-3 text-muted-foreground">{c.eligibility}</td>
                    <td className="p-3 text-muted-foreground">Contact for fees</td>
                    <td className="p-3"><Link href={`/courses/${c.slug}`} className="text-primary inline-flex items-center gap-1 font-medium">{c.shortName} <ArrowRight className="h-3 w-3" /></Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm">
            <Link href="/admissions/" className="font-medium text-primary underline underline-offset-4">
              Request a call back about fees and batches
            </Link>
          </p>

          {/* Fire safety officer course */}
          <h2 className="font-display text-3xl italic mt-16">Fire safety officer course &amp; OSH Code 2020</h2>
          <p className="mt-4 max-w-3xl text-muted-foreground">
            Under India&apos;s Occupational Safety, Health and Working Conditions (OSH) Code, 2020, large factories and construction projects must appoint qualified safety officers. At NIFS, you can start with the 12-month Diploma in Industrial Safety (DIS) after 10th/SSC/HSE or the 12-month Diploma in Fire &amp; Safety (DFS) after 10+2 or ITI, then progress to ADFS (18 months), ADIS (12 months), or the 3-year B.Sc in Fire &amp; Industrial Safety. Every paid course carries an Acharya Nagarjuna University certificate, backed by NSDC approval and ISO 9001:2015 certification across 65+ centres in 20 states &amp; UTs. Contact NIFS for fees and batch schedules.
          </p>

          {/* Why fire and safety */}
          <h2 className="font-display text-3xl italic mt-16">Why Study Fire & Safety in India?</h2>
          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            {[
              { point: "Mandatory statutory requirement", desc: "The Occupational Safety, Health and Working Conditions Code, 2020 (in force since 21 November 2025) sets the rules for appointing safety officers in factories and other establishments." },
              { point: "Shortage of qualified professionals", desc: "India has a significant shortage of certified fire and safety officers, creating strong demand and job security for qualified graduates." },
              { point: "Gulf & international opportunities", desc: "Indian fire and safety qualifications are recognized by Gulf employers. Experienced safety officers also find roles with Gulf employers." },
              { point: "Government and PSU hiring", desc: "Government factories, PSUs, and defense establishments actively hire from government-recognized fire safety programs." },
            ].map((w) => (
              <div key={w.point} className="border border-border p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium">{w.point}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{w.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Fees & government options */}
          <h2 className="font-display text-3xl italic mt-16">Fire and safety course fees and government options</h2>
          <p className="mt-4 max-w-3xl text-muted-foreground">
            Fire and safety course fees at NIFS depend on the course, the centre and classroom or online mode, so NIFS shares the exact fee on request. Ask for the fee breakup in writing. If you are looking for a government fire and safety course, check who signs the certificate: every paid NIFS course carries an Acharya Nagarjuna University (State Government University) certificate, and NIFS is NSDC approved. See our{" "}
            <Link href="/blog/government-recognized-fire-safety-course-india/" className="font-medium text-primary underline underline-offset-4">
              guide to government-recognized fire safety courses
            </Link>{" "}
            and ask about fees with the Request Call Back form on this page or on{" "}
            <Link href="/admissions/" className="font-medium text-primary underline underline-offset-4">
              NIFS admissions
            </Link>.
          </p>

          {/* FAQ */}
          <h2 className="font-display text-3xl italic mt-16">Frequently Asked Questions</h2>
          <div className="mt-6 space-y-6">
            {faqs.map((f) => (
              <div key={f.question} className="border-b border-border pb-6">
                <h3 className="font-medium">{f.question}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.answer}</p>
              </div>
            ))}
          </div>

          {/* Inline Enquiry Form */}
          <div className="mt-16 border border-border bg-card p-6 sm:p-8">
            <h2 className="font-display text-2xl italic">Request Course Fees &amp; Callback</h2>
            <p className="mt-2 text-sm text-muted-foreground mb-6">
              Submit your details below or WhatsApp <strong>+91-8374-340-999</strong> for 2027 admission details.
            </p>
            <EnquiryForm />
          </div>

          {/* CTA */}
          <div className="mt-16 border border-primary/30 bg-primary/5 p-8 text-center">
            <Flame className="mx-auto h-8 w-8 text-primary" />
            <h2 className="font-display text-2xl italic mt-4">Start Your Fire & Safety Career</h2>
            <p className="mt-3 text-muted-foreground">Call or WhatsApp our admissions team: <strong>+91-8374-340-999</strong></p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Link href="/admissions" className="bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground">Apply Now</Link>
              <Link href="/courses" className="border border-border px-7 py-3.5 text-sm font-medium hover:bg-muted inline-flex items-center gap-2">All Courses <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
