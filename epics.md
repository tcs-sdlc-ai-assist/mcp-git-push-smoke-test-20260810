# Epics

## Epic: Tiny Hello API CLI

### Summary
Deliver a minimal, predictable Node.js command-line program that provides a successful `ok` health response and can be run directly with Node.js without frameworks, a long-running server, or external dependencies.

### User stories

- **User Story 1: Print a successful health response** — As a user running the CLI, I want the Node.js program to print exactly `ok` and exit with status code `0`, so that I can verify the tiny API works successfully.
- **User Story 2: Keep execution minimal and predictable** — As a developer integrating the CLI, I want a single-file `index.js` program without a framework or long-running server, so that it is easy to inspect, run, and automate.
