import { Command } from "commander";
import { client } from "../lib/client.js";
import { output } from "../lib/output.js";
import { handleError } from "../lib/errors.js";

export const transactionsResource = new Command("transactions")
  .description("Manage Mercury transactions");

// ── LIST ──────────────────────────────────────────────
transactionsResource
  .command("list")
  .description("List transactions for a specific account")
  .argument("<account-id>", "Account ID")
  .option("--limit <n>", "Max results")
  .option("--offset <n>", "Offset for pagination")
  .option("--start <date>", "Start date (YYYY-MM-DD)")
  .option("--end <date>", "End date (YYYY-MM-DD)")
  .option("--status <status>", "Filter by status")
  .option("--search <query>", "Search transactions")
  .option("--fields <cols>", "Comma-separated columns to display")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    "\nExamples:\n  mercury-cli transactions list acc_123\n  mercury-cli transactions list acc_123 --limit 10 --json\n  mercury-cli transactions list acc_123 --start 2024-01-01 --end 2024-12-31",
  )
  .action(async (accountId: string, opts: Record<string, string | undefined>) => {
    try {
      const params: Record<string, string> = {};
      if (opts.limit) params.limit = opts.limit;
      if (opts.offset) params.offset = opts.offset;
      if (opts.start) params.start = opts.start;
      if (opts.end) params.end = opts.end;
      if (opts.status) params.status = opts.status;
      if (opts.search) params.search = opts.search;

      const data = await client.get(`/account/${accountId}/transactions`, params) as { transactions?: unknown[] };
      output(data.transactions ?? data, {
        json: opts.json === "" || opts.json === "true" ? true : !!opts.json,
        format: opts.format,
        fields: opts.fields?.split(","),
      });
    } catch (err) {
      handleError(err, !!opts.json);
    }
  });

// ── ALL ───────────────────────────────────────────────
transactionsResource
  .command("all")
  .description("List all transactions across all accounts")
  .option("--limit <n>", "Max results")
  .option("--offset <n>", "Offset for pagination")
  .option("--start <date>", "Start date (YYYY-MM-DD)")
  .option("--end <date>", "End date (YYYY-MM-DD)")
  .option("--status <status>", "Filter by status")
  .option("--search <query>", "Search transactions")
  .option("--fields <cols>", "Comma-separated columns to display")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    "\nExamples:\n  mercury-cli transactions all\n  mercury-cli transactions all --limit 50 --json\n  mercury-cli transactions all --search \"Stripe\"",
  )
  .action(async (opts: Record<string, string | undefined>) => {
    try {
      const params: Record<string, string> = {};
      if (opts.limit) params.limit = opts.limit;
      if (opts.offset) params.offset = opts.offset;
      if (opts.start) params.start = opts.start;
      if (opts.end) params.end = opts.end;
      if (opts.status) params.status = opts.status;
      if (opts.search) params.search = opts.search;

      const data = await client.get("/transactions", params) as { transactions?: unknown[] };
      output(data.transactions ?? data, {
        json: opts.json === "" || opts.json === "true" ? true : !!opts.json,
        format: opts.format,
        fields: opts.fields?.split(","),
      });
    } catch (err) {
      handleError(err, !!opts.json);
    }
  });

// ── GET ───────────────────────────────────────────────
transactionsResource
  .command("get")
  .description("Get a specific transaction by ID")
  .argument("<transaction-id>", "Transaction ID")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    "\nExamples:\n  mercury-cli transactions get txn_456\n  mercury-cli transactions get txn_456 --json",
  )
  .action(async (transactionId: string, opts: { json?: boolean; format?: string }) => {
    try {
      const data = await client.get(`/transaction/${transactionId}`);
      output(data, { json: opts.json, format: opts.format });
    } catch (err) {
      handleError(err, opts.json);
    }
  });
