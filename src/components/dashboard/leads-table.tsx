import { and, desc, eq, getTableColumns, ne } from "drizzle-orm";
import { db } from "@/lib/db/client";
import { courseRegistrations, enquiries, leadFeedback, leadWhatsApp } from "@/lib/db/schema";
import { ExportButton } from "@/components/dashboard/export-button";
import { COURSE_TAG } from "@/components/sections/ergonomic-course/course-data";
import { getLeadStatusResolver } from "@/lib/lead-status";
import {
  LeadFeedbackControl,
  type SerializedFeedback,
} from "@/components/dashboard/lead-feedback-control";

const exportCols = [
  { key: "name", label: "Candidate Name" },
  { key: "phone", label: "Phone Number" },
  { key: "email", label: "Email" },
  { key: "course", label: "Course Requested" },
  { key: "pagePath", label: "Came From Page" },
  { key: "city", label: "City" },
  { key: "state", label: "State" },
  { key: "status", label: "Status" },
  { key: "outcome", label: "Outcome" },
  { key: "reason", label: "Reason" },
  { key: "note", label: "Note" },
  { key: "updatedBy", label: "Attended by" },
  { key: "updatedAt", label: "Updated at" },
  { key: "dateReceived", label: "Date Received" },
];

// created_at is stored in UTC without a zone (node-postgres reads it as server
// time, UTC on Vercel), so always print it in India time.
function receivedIST(d: Date): string {
  return d.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });
}

const whatsappLabels: Record<string, string> = {
  pending: "Queued",
  uncertain: "Check Vachas",
  sent: "Sent",
  skipped: "Skipped",
};

/** Free-course sign-ups are also written to `enquiries` (tagged COURSE_TAG, see
 * lib/free-course/db.ts), so the two lead lists are split on that tag. */
export async function LeadsTable({ freeCourse }: { freeCourse: boolean }) {
  // ponytail: no limit (a cap of 200 hid older real leads once free-course
  // sign-ups piled up); add paging if a list passes a few thousand rows.
  const [rows, leadStatus] = await Promise.all([
    db
      .select({ ...getTableColumns(enquiries), whatsappState: leadWhatsApp.state })
      .from(enquiries)
      .leftJoin(leadWhatsApp, and(eq(leadWhatsApp.source, "callback"), eq(leadWhatsApp.sourceId, enquiries.id)))
      .where(freeCourse ? eq(enquiries.course, COURSE_TAG) : ne(enquiries.course, COURSE_TAG))
      .orderBy(desc(enquiries.createdAt)),
    getLeadStatusResolver(),
  ]);
  // Free-course emails live on course_registrations; match them by phone.
  const emailByPhone = new Map<string, string>();
  if (freeCourse) {
    const regs = await db.select({ phone: courseRegistrations.phone, email: courseRegistrations.email }).from(courseRegistrations);
    for (const r of regs) if (!emailByPhone.has(r.phone)) emailByPhone.set(r.phone, r.email);
  }

  // Counsellor feedback: get the latest status per enquiry row
  const feedbackByEnquiryId = new Map<number, SerializedFeedback>();
  try {
    const feedbacks = await db
      .select()
      .from(leadFeedback)
      .orderBy(desc(leadFeedback.createdAt), desc(leadFeedback.id));
    for (const fb of feedbacks) {
      if (!feedbackByEnquiryId.has(fb.enquiryId)) {
        feedbackByEnquiryId.set(fb.enquiryId, {
          id: fb.id,
          enquiryId: fb.enquiryId,
          outcome: fb.outcome,
          reason: fb.reason,
          note: fb.note,
          staffName: fb.staffName,
          createdAt: fb.createdAt ? fb.createdAt.toISOString() : null,
        });
      }
    }
  } catch (err) {
    console.warn("Could not query lead_feedback table:", err);
  }

  const cols = freeCourse ? exportCols : exportCols.filter((c) => c.key !== "email");
  const title = freeCourse ? "Free Course Leads" : "Callback Requests & Leads";

  // Pre-format data server-side — no functions cross the Server→Client boundary
  const exportData = rows.map((row) => {
    const fb = feedbackByEnquiryId.get(row.id);
    return {
      name: row.name ?? "",
      phone: row.phone ?? "",
      email: emailByPhone.get(row.phone) ?? "",
      course: row.course ?? "",
      pagePath: row.pagePath ?? "",
      city: row.city ?? "",
      state: row.state ?? "",
      status: leadStatus(row),
      outcome: fb?.outcome ?? "",
      reason: fb?.reason ?? "",
      note: fb?.note ?? "",
      updatedBy: fb?.staffName ?? "",
      updatedAt: fb?.createdAt
        ? new Date(fb.createdAt).toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "Asia/Kolkata",
          })
        : "",
      dateReceived: row.createdAt
        ? receivedIST(row.createdAt)
        : "",
    };
  });

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-[var(--dash-text)]">
            {title}
          </h1>
          <p className="text-xs text-[var(--dash-text-muted)] mt-0.5">
            {freeCourse
              ? `${rows.length} free Ergonomic Safety course sign-ups`
              : `${rows.length} student enquiries recorded (free course sign-ups are under Free Course Leads)`}
          </p>
        </div>
        <ExportButton
          data={exportData}
          filename={freeCourse ? "nifs-free-course-leads" : "nifs-callbacks"}
          columns={cols}
          label="Export to Excel / CSV"
        />
      </div>

      {rows.length === 0 ? (
        <p className="text-sm text-[var(--dash-text-muted)]">No leads yet.</p>
      ) : (
        <div className="overflow-x-auto rounded-md border border-[var(--dash-border)]">
          <table className="w-full text-left text-sm">
            <thead className="bg-[var(--dash-surface)] text-[var(--dash-text-muted)]">
              <tr>
                <th className="px-4 py-2 font-medium">Name</th>
                <th className="px-4 py-2 font-medium">Phone</th>
                {freeCourse && <th className="px-4 py-2 font-medium">Email</th>}
                <th className="px-4 py-2 font-medium">Course</th>
                <th className="px-4 py-2 font-medium">Came from</th>
                <th className="px-4 py-2 font-medium">City</th>
                <th className="px-4 py-2 font-medium">State</th>
                <th className="px-4 py-2 font-medium">Attended by</th>
                <th className="px-4 py-2 font-medium">Feedback</th>
                {!freeCourse && <th className="px-4 py-2 font-medium">WhatsApp</th>}
                <th className="px-4 py-2 font-medium">Received</th>
                <th className="px-4 py-2 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-t border-[var(--dash-border)]">
                  <td className="px-4 py-2">{row.name}</td>
                  <td className="px-4 py-2">
                    <a className="underline" href={`tel:+91${row.phone}`}>{row.phone}</a>
                  </td>
                  {freeCourse && (
                    <td className="px-4 py-2">
                      {emailByPhone.get(row.phone) ? (
                        <a className="underline" href={`mailto:${emailByPhone.get(row.phone)}`}>{emailByPhone.get(row.phone)}</a>
                      ) : "—"}
                    </td>
                  )}
                  <td className="px-4 py-2">{row.course}</td>
                  <td className="px-4 py-2">{row.pagePath || "—"}</td>
                  <td className="px-4 py-2">{row.city || "—"}</td>
                  <td className="px-4 py-2">{row.state || "—"}</td>
                  <td className="whitespace-nowrap px-4 py-2 font-medium">
                    {feedbackByEnquiryId.get(row.id)?.staffName || (
                      <span className="text-[var(--dash-text-muted)]">Not yet</span>
                    )}
                  </td>
                  <td className="px-4 py-2">
                    <LeadFeedbackControl
                      enquiryId={row.id}
                      candidateName={row.name}
                      initialFeedback={feedbackByEnquiryId.get(row.id) ?? null}
                    />
                  </td>
                  {!freeCourse && (
                    <td className="whitespace-nowrap px-4 py-2">
                      {whatsappLabels[row.whatsappState ?? ""] ?? "—"}
                    </td>
                  )}
                  <td className="px-4 py-2 text-[var(--dash-text-muted)]">
                    {receivedIST(row.createdAt)}
                  </td>
                  <td className="px-4 py-2">
                    {leadStatus(row) === "Half-filled" && (
                      <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                        Draft
                      </span>
                    )}
                    {(leadStatus(row) === "Submitted later" || leadStatus(row) === "Joined free course") && (
                      <span className="whitespace-nowrap rounded-full bg-[var(--dash-surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--dash-text-muted)]">
                        {leadStatus(row)}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
