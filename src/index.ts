#!/usr/bin/env bun
import { Command } from "commander";
import { globalFlags } from "./lib/config.js";
import { authCommand } from "./commands/auth.js";
import { accountsResource } from "./resources/accounts.js";
import { transactionsResource } from "./resources/transactions.js";
import { transfersResource } from "./resources/transfers.js";
import { recipientsResource } from "./resources/recipients.js";
import { invoicesResource } from "./resources/invoices.js";
import { customersResource } from "./resources/customers.js";
import { webhooksResource } from "./resources/webhooks.js";
import { orgResource } from "./resources/org.js";

const program = new Command();

program
  .name("mercury-cli")
  .description("CLI for the Mercury Banking API - manage accounts, transactions, transfers, and more")
  .version("0.1.0")
  .option("--json", "Output as JSON", false)
  .option("--format <fmt>", "Output format: text, json, csv, yaml", "text")
  .option("--verbose", "Enable debug logging", false)
  .option("--no-color", "Disable colored output")
  .option("--no-header", "Omit table/csv headers (for piping)")
  .hook("preAction", (_thisCmd, actionCmd) => {
    const root = actionCmd.optsWithGlobals();
    globalFlags.json = root.json ?? false;
    globalFlags.format = root.format ?? "text";
    globalFlags.verbose = root.verbose ?? false;
    globalFlags.noColor = root.color === false;
    globalFlags.noHeader = root.header === false;
  });

program.addCommand(authCommand);
program.addCommand(accountsResource);
program.addCommand(transactionsResource);
program.addCommand(transfersResource);
program.addCommand(recipientsResource);
program.addCommand(invoicesResource);
program.addCommand(customersResource);
program.addCommand(webhooksResource);
program.addCommand(orgResource);

program.parse();
