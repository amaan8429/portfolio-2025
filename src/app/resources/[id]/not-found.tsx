import Link from "next/link";
import { PageShell } from "@/components/page-shell";

export default function ResourceNotFound() {
  return (
    <PageShell
      title="Resource not found"
      intro="That resource ID does not match anything in the library."
    >
      <Link
        href="/resources"
        className="inline-block border border-border px-4 py-2 text-sm transition-colors hover:bg-accent"
      >
        ← Browse all resources
      </Link>
    </PageShell>
  );
}
