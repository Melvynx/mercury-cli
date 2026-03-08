---
name: mercury
description: "Manage mercury via CLI - {{RESOURCES_LIST}}. Use when user mentions 'mercury' or wants to interact with the mercury API."
category: {{CATEGORY}}
---

# mercury-cli

## Setup

If `mercury-cli` is not found, install and build it:
```bash
bun --version || curl -fsSL https://bun.sh/install | bash
npx api2cli bundle mercury
npx api2cli link mercury
```

`api2cli link` adds `~/.local/bin` to PATH automatically. The CLI is available in the next command.

Always use `--json` flag when calling commands programmatically.

## Authentication

```bash
mercury-cli auth set "your-token"
mercury-cli auth test
```

## Resources

{{RESOURCES_HELP}}

## Global Flags

All commands support: `--json`, `--format <text|json|csv|yaml>`, `--verbose`, `--no-color`, `--no-header`
