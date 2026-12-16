#!/usr/bin/env node
// Runs the `molrag` command of @molecularrag/cli.
await import(new URL("../bin/molrag.mjs", import.meta.resolve("@molecularrag/cli")).href);
