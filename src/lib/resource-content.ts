import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Resource } from "@/data/resources";

const resourceDirectory = path.resolve(process.cwd(), "public", "resources");

export async function readResourcePrompt(resource: Resource) {
  const promptPath = path.resolve(resourceDirectory, resource.promptFile);

  if (!promptPath.startsWith(`${resourceDirectory}${path.sep}`)) {
    throw new Error("Resource prompt path must stay inside public/resources");
  }

  return readFile(promptPath, "utf8");
}
