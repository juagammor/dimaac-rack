const http = require("node:http");
const next = require("next");

const port = Number(process.env.PORT || 3000);
const app = next({ dev: false });
const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    http.createServer((req, res) => handle(req, res)).listen(port);
  })
  .catch((error) => {
    console.error("No se pudo iniciar Next.js:", error);
    process.exit(1);
  });
// const http = require('http');

// const server = http.createServer((req, res) => {
//     res.writeHead(200, {'Content-Type': 'text/plain'});
//     res.end('Node.js is working! Requested URL: ' + req.url);
// });

// server.listen(process.env.PORT || 3000);