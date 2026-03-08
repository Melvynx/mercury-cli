import { Command } from "commander";
import { client } from "../lib/client.js";
import { output } from "../lib/output.js";
import { handleError } from "../lib/errors.js";

export const invoicesResource = new Command("invoices")
  .description("Manage Mercury AR invoices");

// ── LIST ──────────────────────────────────────────────
invoicesResource
  .command("list")
  .description("List all invoices")
  .option("--fields <cols>", "Comma-separated columns to display")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    "\nExamples:\n  mercury-cli invoices list\n  mercury-cli invoices list --json",
  )
  .action(async (opts: Record<string, string | undefined>) => {
    try {
      const data = await client.get("/ar/invoices") as { invoices?: unknown[] };
      output(data.invoices ?? data, {
        json: opts.json === "" || opts.json === "true" ? true : !!opts.json,
        format: opts.format,
        fields: opts.fields?.split(","),
      });
    } catch (err) {
      handleError(err, !!opts.json);
    }
  });

// ── GET ───────────────────────────────────────────────
invoicesResource
  .command("get")
  .description("Get a specific invoice by ID")
  .argument("<invoice-id>", "Invoice ID")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    "\nExamples:\n  mercury-cli invoices get inv_123\n  mercury-cli invoices get inv_123 --json",
  )
  .action(async (invoiceId: string, opts: { json?: boolean; format?: string }) => {
    try {
      const data = await client.get(`/ar/invoices/${invoiceId}`);
      output(data, { json: opts.json, format: opts.format });
    } catch (err) {
      handleError(err, opts.json);
    }
  });

// ── CREATE ────────────────────────────────────────────
invoicesResource
  .command("create")
  .description("Create a new invoice")
  .requiredOption("--customer-id <id>", "Customer ID")
  .requiredOption("--amount <amount>", "Invoice amount in cents")
  .option("--due-date <date>", "Due date (YYYY-MM-DD)")
  .option("--description <desc>", "Invoice description")
  .option("--invoice-number <number>", "Invoice number")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    '\nExamples:\n  mercury-cli invoices create --customer-id cust_123 --amount 50000 --due-date 2025-01-31\n  mercury-cli invoices create --customer-id cust_123 --amount 10000 --description "Consulting" --json',
  )
  .action(async (opts: Record<string, string | undefined>) => {
    try {
      const body: Record<string, unknown> = {
        customerId: opts.customerId,
        amount: Number(opts.amount),
      };
      if (opts.dueDate) body.dueDate = opts.dueDate;
      if (opts.description) body.description = opts.description;
      if (opts.invoiceNumber) body.invoiceNumber = opts.invoiceNumber;

      const data = await client.post("/ar/invoices", body);
      output(data, {
        json: opts.json === "" || opts.json === "true" ? true : !!opts.json,
        format: opts.format,
      });
    } catch (err) {
      handleError(err, !!opts.json);
    }
  });
