# buildcrew-test-app

A minimal, zero-dependency Node.js (20+) HTTP server used as a test target for the BuildCrew AI coding agent. Start it with `npm start` (listens on `PORT` or 3000) and run the tests with `npm test`. New routes go in the `handler` function in `index.js` and must respond with JSON (`Content-Type: application/json`).
