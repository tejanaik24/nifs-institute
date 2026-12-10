import { Sidebar } from "@/components/dashboard/sidebar";
import { getSession } from "@/lib/auth/session";

// Dashboard pages read authenticated data at request time.
export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  return (
    <div className="flex min-h-screen bg-[var(--dash-bg)] text-[var(--dash-text)]">
      <Sidebar user={session} />
      <main className="min-w-0 flex-1 overflow-y-auto p-4 pt-18 md:p-8">
        {children}
        {/* Lead city/state comes from the DB-IP Lite database (CC BY 4.0), which requires this credit. */}
        <p className="mt-10 text-xs text-[var(--dash-text)] opacity-60">
          Visitor location:{" "}
          <a href="https://db-ip.com/" target="_blank" rel="noopener noreferrer" className="underline">
            IP Geolocation by DB-IP
          </a>
        </p>
      </main>
    </div>
  );
}
