import { EnquiryForm } from "@/components/sections/enquiry-form";

export function EnquirySection() {
  return (
    <section id="enquire" className="mx-auto max-w-3xl px-6 py-16">
      <div className="rounded-xl border border-border bg-card p-6 text-foreground sm:p-8">
        <h2 className="font-display text-2xl italic">Ask about fees, eligibility and batch dates</h2>
        <p className="mt-2 mb-6 text-sm text-muted-foreground">
          Send your details below, or message us on WhatsApp.
        </p>
        <EnquiryForm />
      </div>
    </section>
  );
}
