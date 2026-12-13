const test = require('node:test');
const assert = require('node:assert');
const http = require('node:http');
const { handler } = require('../index.js');

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer(handler);
    server.listen(0, () => resolve(server));
  });
}

test('GET /api/hello returns 200 {"message":"hello"}', async () => {
  const server = await startServer();
  try {
    const { port } = server.address();
    const res = await fetch(`http://localhost:${port}/api/hello`);
    assert.strictEqual(res.status, 200);
    assert.deepStrictEqual(await res.json(), { message: 'hello' });
  } finally {
    server.close();
  }
});

test('GET /api/unknown returns 404 {"error":"not found"}', async () => {
  const server = await startServer();
  try {
    const { port } = server.address();
    const res = await fetch(`http://localhost:${port}/api/unknown`);
    assert.strictEqual(res.status, 404);
    assert.deepStrictEqual(await res.json(), { error: 'not found' });
  } finally {
    server.close();
  }
});
