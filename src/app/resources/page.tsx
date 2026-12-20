import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { Pill } from "@/components/bento-cell";
import { formatResourceDate, resources } from "@/data/resources";

export const metadata: Metadata = {
  title: "Resources — Amaan",
  description:
    "Prompts, tools, and practical guides from Amaan's videos, ready to copy and use.",
};

export default function ResourcesPage() {
  return (
    <PageShell
      title="Resources"
      intro="Prompts, tools, and practical guides from my videos. Copy what is useful, adapt it to your workflow, and build your own version."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {resources.map((resource) => (
          <Link
            key={resource.id}
            href={`/resources/${resource.id}`}
            className="group flex min-h-56 flex-col justify-between border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-foreground/40 hover:bg-accent/40"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <span className="text-[11px] uppercase tracking-widest text-muted-foreground">
                  {resource.category}
                </span>
                <span className="text-muted-foreground transition-colors group-hover:text-foreground">
                  ↗
                </span>
              </div>
              <h2 className="mt-4 text-lg font-bold">{resource.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {resource.summary}
              </p>
            </div>
            <div className="mt-5">
              <p className="mb-2 text-xs text-muted-foreground">
                Prompt v{resource.promptVersion} · Updated {formatResourceDate(resource.updatedOn)}
              </p>
              {resource.tags.slice(0, 4).map((tag) => (
                <Pill key={tag}>{tag}</Pill>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
