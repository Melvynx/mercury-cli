import { Command } from "commander";
import { client } from "../lib/client.js";
import { output } from "../lib/output.js";
import { handleError } from "../lib/errors.js";

export const customersResource = new Command("customers")
  .description("Manage Mercury AR customers");

// ── LIST ──────────────────────────────────────────────
customersResource
  .command("list")
  .description("List all customers")
  .option("--fields <cols>", "Comma-separated columns to display")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    "\nExamples:\n  mercury-cli customers list\n  mercury-cli customers list --json",
  )
  .action(async (opts: Record<string, string | undefined>) => {
    try {
      const data = await client.get("/ar/customers") as { customers?: unknown[] };
      output(data.customers ?? data, {
        json: opts.json === "" || opts.json === "true" ? true : !!opts.json,
        format: opts.format,
        fields: opts.fields?.split(","),
      });
    } catch (err) {
      handleError(err, !!opts.json);
    }
  });

// ── GET ───────────────────────────────────────────────
customersResource
  .command("get")
  .description("Get a specific customer by ID")
  .argument("<customer-id>", "Customer ID")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    "\nExamples:\n  mercury-cli customers get cust_123\n  mercury-cli customers get cust_123 --json",
  )
  .action(async (customerId: string, opts: { json?: boolean; format?: string }) => {
    try {
      const data = await client.get(`/ar/customers/${customerId}`);
      output(data, { json: opts.json, format: opts.format });
    } catch (err) {
      handleError(err, opts.json);
    }
  });
