import Link from "next/link";

export function CentreJobsBadge() {
  return (
    <Link
      href="/placements/"
      className="block break-words rounded-md text-sm font-bold text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
    >
      Jobs board: nifsindia.net/jobs/
    </Link>
  );
}
