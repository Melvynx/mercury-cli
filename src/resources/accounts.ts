import { Command } from "commander";
import { client } from "../lib/client.js";
import { output } from "../lib/output.js";
import { handleError } from "../lib/errors.js";

export const accountsResource = new Command("accounts")
  .description("Manage Mercury bank accounts");

// ── LIST ──────────────────────────────────────────────
accountsResource
  .command("list")
  .description("List all accounts")
  .option("--fields <cols>", "Comma-separated columns to display")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    "\nExamples:\n  mercury-cli accounts list\n  mercury-cli accounts list --json",
  )
  .action(async (opts: Record<string, string | undefined>) => {
    try {
      const data = await client.get("/accounts") as { accounts?: unknown[] };
      output(data.accounts ?? data, {
        json: opts.json === "" || opts.json === "true" ? true : !!opts.json,
        format: opts.format,
        fields: opts.fields?.split(","),
      });
    } catch (err) {
      handleError(err, !!opts.json);
    }
  });

// ── GET ───────────────────────────────────────────────
accountsResource
  .command("get")
  .description("Get a specific account by ID")
  .argument("<account-id>", "Account ID")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    "\nExamples:\n  mercury-cli accounts get acc_123\n  mercury-cli accounts get acc_123 --json",
  )
  .action(async (accountId: string, opts: { json?: boolean; format?: string }) => {
    try {
      const data = await client.get(`/account/${accountId}`);
      output(data, { json: opts.json, format: opts.format });
    } catch (err) {
      handleError(err, opts.json);
    }
  });

// ── CARDS ─────────────────────────────────────────────
accountsResource
  .command("cards")
  .description("List cards for an account")
  .argument("<account-id>", "Account ID")
  .option("--fields <cols>", "Comma-separated columns to display")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    "\nExamples:\n  mercury-cli accounts cards acc_123\n  mercury-cli accounts cards acc_123 --json",
  )
  .action(async (accountId: string, opts: Record<string, string | undefined>) => {
    try {
      const data = await client.get(`/account/${accountId}/cards`);
      output(data, {
        json: opts.json === "" || opts.json === "true" ? true : !!opts.json,
        format: opts.format,
        fields: opts.fields?.split(","),
      });
    } catch (err) {
      handleError(err, !!opts.json);
    }
  });

// ── STATEMENTS ────────────────────────────────────────
accountsResource
  .command("statements")
  .description("Get statements for an account")
  .argument("<account-id>", "Account ID")
  .option("--fields <cols>", "Comma-separated columns to display")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    "\nExamples:\n  mercury-cli accounts statements acc_123\n  mercury-cli accounts statements acc_123 --json",
  )
  .action(async (accountId: string, opts: Record<string, string | undefined>) => {
    try {
      const data = await client.get(`/account/${accountId}/statements`);
      output(data, {
        json: opts.json === "" || opts.json === "true" ? true : !!opts.json,
        format: opts.format,
        fields: opts.fields?.split(","),
      });
    } catch (err) {
      handleError(err, !!opts.json);
    }
  });
