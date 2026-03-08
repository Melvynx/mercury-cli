import { Command } from "commander";
import { client } from "../lib/client.js";
import { output } from "../lib/output.js";
import { handleError } from "../lib/errors.js";

export const transfersResource = new Command("transfers")
  .description("Manage Mercury transfers");

// ── CREATE ────────────────────────────────────────────
transfersResource
  .command("create")
  .description("Create a new transfer")
  .option("--account-id <id>", "Account ID (uses /account/:id/transfer if provided, otherwise /transfer)")
  .requiredOption("--recipient-id <id>", "Recipient ID")
  .requiredOption("--amount <amount>", "Transfer amount in cents")
  .option("--payment-method <method>", "Payment method (e.g., ach, wire, domesticWire)")
  .option("--note <note>", "Transfer note/memo")
  .option("--idempotency-key <key>", "Idempotency key")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    '\nExamples:\n  mercury-cli transfers create --account-id acc_123 --recipient-id rec_456 --amount 10000\n  mercury-cli transfers create --recipient-id rec_456 --amount 5000 --payment-method ach --json',
  )
  .action(async (opts: Record<string, string | undefined>) => {
    try {
      const body: Record<string, unknown> = {
        recipientId: opts.recipientId,
        amount: Number(opts.amount),
      };
      if (opts.paymentMethod) body.paymentMethod = opts.paymentMethod;
      if (opts.note) body.note = opts.note;
      if (opts.idempotencyKey) body.idempotencyKey = opts.idempotencyKey;

      const path = opts.accountId
        ? `/account/${opts.accountId}/transfer`
        : "/transfer";

      const data = await client.post(path, body);
      output(data, {
        json: opts.json === "" || opts.json === "true" ? true : !!opts.json,
        format: opts.format,
      });
    } catch (err) {
      handleError(err, !!opts.json);
    }
  });
