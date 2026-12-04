// Limited logins that may only open specific dashboard pages (enforced in
// middleware.ts; the sidebar hides everything else). Other roles: no limit.
export const ROLE_PAGES: Record<string, string[]> = {
  leads: ["/dashboard/enquiries", "/dashboard/abroad-students"], // admissions leads
  freecourse: ["/dashboard/free-course-leads"], // free course leads only
};

// Access choices on Admin > Staff. Admin logins are not created from the form.
export const STAFF_ROLES = [
  { value: "leads", label: "Counsellor (Callbacks & Leads only)" },
  { value: "freecourse", label: "Free Course Leads only" },
  { value: "staff", label: "Full staff (all pages except Admin)" },
] as const;

export function roleLabel(role: string): string {
  if (role === "admin") return "Admin";
  return STAFF_ROLES.find((r) => r.value === role)?.label ?? role;
}
