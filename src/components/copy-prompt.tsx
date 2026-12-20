"use client";

import { useState } from "react";

type CopyState = "idle" | "copied" | "error";

function copyWithTextarea(value: string) {
  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();

  if (!copied) {
    throw new Error("Copy command was rejected");
  }
}

export function CopyPrompt({
  prompt,
  downloadHref,
}: {
  prompt: string;
  downloadHref: string;
}) {
  const [copyState, setCopyState] = useState<CopyState>("idle");

  async function handleCopy() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(prompt);
      } else {
        copyWithTextarea(prompt);
      }
      setCopyState("copied");
      window.setTimeout(() => setCopyState("idle"), 2000);
    } catch {
      try {
        copyWithTextarea(prompt);
        setCopyState("copied");
        window.setTimeout(() => setCopyState("idle"), 2000);
      } catch {
        setCopyState("error");
      }
    }
  }

  const copyLabel =
    copyState === "copied"
      ? "Copied"
      : copyState === "error"
        ? "Copy failed"
        : "Copy prompt";

  return (
    <section aria-labelledby="resource-prompt" className="border border-border bg-card">
      <div className="flex flex-col gap-4 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-muted-foreground">
            Ready to use
          </p>
          <h2 id="resource-prompt" className="mt-1 text-lg font-bold">
            Full automation prompt
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="border border-foreground bg-foreground px-4 py-2 text-sm text-background transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {copyLabel}
          </button>
          <a
            href={downloadHref}
            download
            className="border border-border px-4 py-2 text-sm transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Download .md
          </a>
        </div>
        <span className="sr-only" aria-live="polite">
          {copyState === "copied"
            ? "Prompt copied to clipboard."
            : copyState === "error"
              ? "The prompt could not be copied. Download it instead."
              : ""}
        </span>
      </div>
      <pre className="max-h-[70vh] overflow-auto whitespace-pre-wrap break-words p-4 text-xs leading-relaxed text-muted-foreground sm:p-6 sm:text-sm">
        <code>{prompt}</code>
      </pre>
    </section>
  );
}
