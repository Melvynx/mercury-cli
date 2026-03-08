import { Command } from "commander";
import { client } from "../lib/client.js";
import { output } from "../lib/output.js";
import { handleError } from "../lib/errors.js";

export const webhooksResource = new Command("webhooks")
  .description("Manage Mercury webhooks");

// ── LIST ──────────────────────────────────────────────
webhooksResource
  .command("list")
  .description("List all webhooks")
  .option("--fields <cols>", "Comma-separated columns to display")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    "\nExamples:\n  mercury-cli webhooks list\n  mercury-cli webhooks list --json",
  )
  .action(async (opts: Record<string, string | undefined>) => {
    try {
      const data = await client.get("/webhooks") as { webhooks?: unknown[] };
      output(data.webhooks ?? data, {
        json: opts.json === "" || opts.json === "true" ? true : !!opts.json,
        format: opts.format,
        fields: opts.fields?.split(","),
      });
    } catch (err) {
      handleError(err, !!opts.json);
    }
  });

// ── CREATE ────────────────────────────────────────────
webhooksResource
  .command("create")
  .description("Create a new webhook")
  .requiredOption("--url <url>", "Webhook URL")
  .option("--events <events>", "Comma-separated event types to subscribe to")
  .option("--secret <secret>", "Webhook secret for signature verification")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    '\nExamples:\n  mercury-cli webhooks create --url https://example.com/webhook\n  mercury-cli webhooks create --url https://example.com/webhook --events "transaction.created,transaction.updated" --json',
  )
  .action(async (opts: Record<string, string | undefined>) => {
    try {
      const body: Record<string, unknown> = { url: opts.url };
      if (opts.events) body.events = opts.events.split(",");
      if (opts.secret) body.secret = opts.secret;

      const data = await client.post("/webhooks", body);
      output(data, {
        json: opts.json === "" || opts.json === "true" ? true : !!opts.json,
        format: opts.format,
      });
    } catch (err) {
      handleError(err, !!opts.json);
    }
  });
