import { desc } from "drizzle-orm";
import { LeadsTable } from "@/components/dashboard/leads-table";
import { db } from "@/lib/db/client";
import { abroadEnquiries } from "@/lib/db/schema";

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

async function InternationalEnquiries() {
  const rows = await db
    .select({
      id: abroadEnquiries.id,
      name: abroadEnquiries.name,
      country: abroadEnquiries.country,
      course: abroadEnquiries.course,
      phone: abroadEnquiries.phone,
      email: abroadEnquiries.email,
      createdAt: abroadEnquiries.createdAt,
    })
    .from(abroadEnquiries)
    .orderBy(desc(abroadEnquiries.createdAt), desc(abroadEnquiries.id))
    .catch((error: unknown) => {
      console.error("[dashboard/enquiries] Could not load international enquiries:", error);
      return null;
    });

  return (
    <section aria-labelledby="international-enquiries">
      <h2 id="international-enquiries" className="text-xl font-bold">
        International Enquiries
      </h2>
      {rows === null ? (
        <p className="mt-2 text-sm">International enquiries are temporarily unavailable. Refresh to try again.</p>
      ) : (
        <>
          <p className="mt-1 text-sm text-[var(--dash-text-muted)]">
            {rows.length} {rows.length === 1 ? "enquiry" : "enquiries"} received
          </p>
          {rows.length > 0 && (
            <div className="mt-4 overflow-x-auto rounded-md border border-[var(--dash-border)]">
              <table className="w-full text-left text-sm">
                <thead className="bg-[var(--dash-surface)]">
                  <tr>
                    {["Name", "Country", "Course", "Phone", "Email", "Received (IST)"].map((label) => (
                      <th key={label} scope="col" className="px-4 py-2 font-medium">{label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.id} className="border-t border-[var(--dash-border)]">
                      <td className="px-4 py-2">{row.name}</td>
                      <td className="px-4 py-2">{row.country || "—"}</td>
                      <td className="px-4 py-2">{row.course}</td>
                      <td className="whitespace-nowrap px-4 py-2">{row.phone}</td>
                      <td className="px-4 py-2">{row.email}</td>
                      <td className="whitespace-nowrap px-4 py-2">{dateFormat.format(row.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default function EnquiriesPage() {
  return (
    <div className="space-y-8">
      <InternationalEnquiries />
      <LeadsTable freeCourse={false} />
    </div>
  );
}
