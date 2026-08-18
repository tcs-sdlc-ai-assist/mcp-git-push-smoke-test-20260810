# Low-Level Design (scripted stand-in)

Reads prd.md and hld.md. Detailed design:
- `index.js`: `console.log('ok')`, exit code 0
- `test.js`: child_process spawn of `node index.js`, asserts stdout == 'ok'
- `Dockerfile`: FROM node:20-alpine, COPY index.js, CMD node index.js
- `docker-compose.yml`: one service `app` running the built image
