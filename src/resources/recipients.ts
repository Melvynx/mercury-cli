import { Command } from "commander";
import { client } from "../lib/client.js";
import { output } from "../lib/output.js";
import { handleError } from "../lib/errors.js";

export const recipientsResource = new Command("recipients")
  .description("Manage Mercury recipients");

// ── LIST ──────────────────────────────────────────────
recipientsResource
  .command("list")
  .description("List all recipients")
  .option("--fields <cols>", "Comma-separated columns to display")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    "\nExamples:\n  mercury-cli recipients list\n  mercury-cli recipients list --json",
  )
  .action(async (opts: Record<string, string | undefined>) => {
    try {
      const data = await client.get("/recipients") as { recipients?: unknown[] };
      output(data.recipients ?? data, {
        json: opts.json === "" || opts.json === "true" ? true : !!opts.json,
        format: opts.format,
        fields: opts.fields?.split(","),
      });
    } catch (err) {
      handleError(err, !!opts.json);
    }
  });

// ── GET ───────────────────────────────────────────────
recipientsResource
  .command("get")
  .description("Get a specific recipient by ID")
  .argument("<recipient-id>", "Recipient ID")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    "\nExamples:\n  mercury-cli recipients get rec_456\n  mercury-cli recipients get rec_456 --json",
  )
  .action(async (recipientId: string, opts: { json?: boolean; format?: string }) => {
    try {
      const data = await client.get(`/recipient/${recipientId}`);
      output(data, { json: opts.json, format: opts.format });
    } catch (err) {
      handleError(err, opts.json);
    }
  });

// ── CREATE ────────────────────────────────────────────
recipientsResource
  .command("create")
  .description("Create a new recipient")
  .requiredOption("--name <name>", "Recipient name")
  .option("--email <email>", "Recipient email")
  .option("--payment-method <method>", "Payment method (e.g., ach, wire, check)")
  .option("--routing-number <number>", "Bank routing number")
  .option("--account-number <number>", "Bank account number")
  .option("--address <address>", "Recipient address (JSON string)")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    '\nExamples:\n  mercury-cli recipients create --name "Acme Corp" --email billing@acme.com\n  mercury-cli recipients create --name "Acme Corp" --payment-method ach --routing-number 123456789 --account-number 987654321 --json',
  )
  .action(async (opts: Record<string, string | undefined>) => {
    try {
      const body: Record<string, unknown> = { name: opts.name };
      if (opts.email) body.email = opts.email;
      if (opts.paymentMethod) body.paymentMethod = opts.paymentMethod;
      if (opts.routingNumber) body.routingNumber = opts.routingNumber;
      if (opts.accountNumber) body.accountNumber = opts.accountNumber;
      if (opts.address) body.address = JSON.parse(opts.address);

      const data = await client.post("/recipient", body);
      output(data, {
        json: opts.json === "" || opts.json === "true" ? true : !!opts.json,
        format: opts.format,
      });
    } catch (err) {
      handleError(err, !!opts.json);
    }
  });
