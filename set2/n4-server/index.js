// Name: Jim Mark Montemayor
// Section: IV-BSIT C
// Activity N4 - Basic HTTP Server

const http = require("node:http");

const host = "127.0.0.1";
const port = 8000;

function sendPage(response, status, title, message) {
  response.writeHead(status, { "Content-Type": "text/html; charset=utf-8" });
  response.end(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
</head>
<body>
  <main>
    <h1>${title}</h1>
    <p>${message}</p>
  </main>
</body>
</html>`);
}

const server = http.createServer((request, response) => {
  const route = request.url.split("?")[0];

  if (route === "/") {
    sendPage(response, 200, "Home", "Jim Mark Montemayor | IV-BSIT C");
    return;
  }

  sendPage(response, 404, "Page not found", "This address does not match a page.");
});

server.listen(port, host, () => {
  console.log(`Server running at http://${host}:${port}/`);
});
