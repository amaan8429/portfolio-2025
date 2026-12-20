import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CopyPrompt } from "@/components/copy-prompt";
import { PageShell } from "@/components/page-shell";
import { Pill } from "@/components/bento-cell";
import {
  formatResourceDate,
  getResourceById,
  resources,
} from "@/data/resources";
import { readResourcePrompt } from "@/lib/resource-content";

type ResourcePageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return resources.map((resource) => ({ id: resource.id }));
}

export async function generateMetadata({
  params,
}: ResourcePageProps): Promise<Metadata> {
  const { id } = await params;
  const resource = getResourceById(id);

  if (!resource) {
    return { title: "Resource not found — Amaan" };
  }

  return {
    title: `${resource.title} — Amaan`,
    description: resource.summary,
    openGraph: {
      title: resource.title,
      description: resource.summary,
      type: "article",
    },
  };
}

export default async function ResourcePage({ params }: ResourcePageProps) {
  const { id } = await params;
  const resource = getResourceById(id);

  if (!resource) {
    notFound();
  }

  const prompt = await readResourcePrompt(resource);
  const downloadHref = `/resources/${resource.promptFile}`;

  return (
    <PageShell title={resource.title} intro={resource.summary}>
      <div className="space-y-10">
        <section className="grid gap-5 border border-border bg-card p-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:p-6">
          <div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {resource.description}
            </p>
            <div className="mt-4">
              {resource.tags.map((tag) => (
                <Pill key={tag}>{tag}</Pill>
              ))}
            </div>
          </div>
          <dl className="grid content-start gap-3 text-sm sm:min-w-48">
            <div>
              <dt className="text-xs text-muted-foreground">Category</dt>
              <dd>{resource.category}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Prompt version</dt>
              <dd>{resource.promptVersion}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Last updated</dt>
              <dd>{formatResourceDate(resource.updatedOn)}</dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="how-to-use-resource">
          <h2 id="how-to-use-resource" className="text-xl font-bold tracking-tight sm:text-2xl">
            How to use it
          </h2>
          <ol className="mt-4 grid gap-3">
            {resource.steps.map((step, index) => (
              <li
                key={step}
                className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3 border border-border p-4 text-sm leading-relaxed"
              >
                <span className="text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="tools-for-resource">
          <h2 id="tools-for-resource" className="text-xl font-bold tracking-tight sm:text-2xl">
            Tools you can use
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            The prompt is not tied to one product. Use any tool that can search and open public web pages; scheduling is a separate feature.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {resource.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-border bg-card p-4 transition-colors hover:border-foreground/40 hover:bg-accent/40"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold">{link.label}</h3>
                  <span className="text-muted-foreground transition-colors group-hover:text-foreground">
                    ↗
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {link.note}
                </p>
              </a>
            ))}
          </div>
        </section>

        <aside className="border-l-2 border-foreground pl-4 text-sm leading-relaxed text-muted-foreground">
          This is a research starting point, not a promise of complete or current results. Verify the cited sources and review unknown or conflicting facts before acting on the output.
        </aside>

        <CopyPrompt prompt={prompt} downloadHref={downloadHref} />
      </div>
    </PageShell>
  );
}
