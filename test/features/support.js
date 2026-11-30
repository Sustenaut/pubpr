// cucumber-js's setup for these scenarios: pubtest's steps (GRAMMAR.md), its record/replay
// harness with integrations' GitHub test customer (the GitHub repository "o/r" holds:,
// someone else pushes to ...), and a step may take as long as a test could under node:test.
import * as cucumber from "@cucumber/cucumber";
import { register } from "@sustenaut/pubtest";
import { github } from "@sustenaut/integrations/testing/github.js";

// The network a recording goes through, named: pubtest 0.4.1 takes the global fetch there
// is at each call, and one scenario puts in globalThis a fetch that calls the recording,
// which would call itself without end.
const network = globalThis.fetch;

cucumber.setDefaultTimeout(60_000);
register(cucumber, { customers: [github], network: { fetch: (...args) => network(...args) } });
