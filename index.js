const http = require('node:http');

function sendJson(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

function handler(req, res) {
  const { pathname } = new URL(req.url, 'http://localhost');

  if (req.method === 'GET' && pathname === '/api/hello') {
    return sendJson(res, 200, { message: 'hello' });
  }

  return sendJson(res, 404, { error: 'not found' });
}

if (require.main === module) {
  const port = process.env.PORT || 3000;
  http.createServer(handler).listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

module.exports = { handler };
