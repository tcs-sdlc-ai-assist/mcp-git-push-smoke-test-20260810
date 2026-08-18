# High-Level Design (scripted stand-in)

Reads prd.md. Architecture for a zero-dependency Node CLI that prints `ok` and exits 0:
- single module, no framework, no server
- deterministic stdout so tests can assert it
- containerised with a 2-line Dockerfile
