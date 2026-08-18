# Tiny Hello API — User Stories

## User Story 1: Print a successful health response

**As a** user running the CLI,  
**I want** the Node.js program to print exactly `ok`,  
**So that** I can verify the tiny API works successfully.

### Acceptance criteria

- Given the CLI is run with Node.js, when `index.js` executes, then it prints exactly `ok` to standard output.
- The output contains no additional text, formatting, or trailing application messages.
- The process exits with status code `0`.

## User Story 2: Keep execution minimal and predictable

**As a** developer integrating the CLI,  
**I want** it to be a single-file Node.js program without a framework or long-running server,  
**So that** it is easy to inspect, run, and automate.

### Acceptance criteria

- The implementation is contained in a single Node.js file named `index.js`.
- The CLI starts and finishes without starting a long-running server.
- No framework is required, and the implementation uses zero external dependencies unless a `package.json` is added.
- There is no `npm start` requirement; running the file directly with Node.js is sufficient.
