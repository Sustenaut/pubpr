// cucumber-js's setup for these scenarios: pubtest's steps (GRAMMAR.md), its record/replay
// harness with integrations' GitHub test customer (the GitHub repository "o/r" holds:,
// someone else pushes to ...), and a step may take as long as a test could under node:test.
import * as cucumber from "@cucumber/cucumber";
import { register } from "@sustenaut/pubtest";
import { github } from "@sustenaut/integrations/testing/github.js";

cucumber.setDefaultTimeout(60_000);
register(cucumber, { customers: [github] });
