import { Command } from "commander";
import { client } from "../lib/client.js";
import { output } from "../lib/output.js";
import { handleError } from "../lib/errors.js";

export const orgResource = new Command("org")
  .description("Organization info and categories");

// ── INFO ──────────────────────────────────────────────
orgResource
  .command("info")
  .description("Get organization info")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    "\nExamples:\n  mercury-cli org info\n  mercury-cli org info --json",
  )
  .action(async (opts: { json?: boolean; format?: string }) => {
    try {
      const data = await client.get("/organization");
      output(data, { json: opts.json, format: opts.format });
    } catch (err) {
      handleError(err, opts.json);
    }
  });

// ── CATEGORIES ────────────────────────────────────────
orgResource
  .command("categories")
  .description("List expense categories")
  .option("--fields <cols>", "Comma-separated columns to display")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    "\nExamples:\n  mercury-cli org categories\n  mercury-cli org categories --json",
  )
  .action(async (opts: Record<string, string | undefined>) => {
    try {
      const data = await client.get("/categories") as { categories?: unknown[] };
      output(data.categories ?? data, {
        json: opts.json === "" || opts.json === "true" ? true : !!opts.json,
        format: opts.format,
        fields: opts.fields?.split(","),
      });
    } catch (err) {
      handleError(err, !!opts.json);
    }
  });
