import { parse } from "yaml";
import { z } from "zod";

/** Read YAML front matter without Node APIs so content also works in the browser. */
export function readMarkdown<T>(source: string, schema: z.ZodType<T>, file: string) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/);
  if (!match) throw new Error(`${file}: expected YAML between opening and closing --- lines.`);
  try {
    return { data: schema.parse(parse(match[1] ?? "")), body: (match[2] ?? "").trim() };
  } catch (error) {
    throw new Error(`${file}: invalid content. ${error instanceof Error ? error.message : String(error)}`);
  }
}