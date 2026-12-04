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
  <nav aria-label="Main navigation">
    <a href="/">Home</a> |
    <a href="/about">About</a> |
    <a href="/contact">Contact</a>
  </nav>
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

  if (route === "/about") {
    sendPage(response, 200, "About", "I am a BSIT student learning how to build web applications with Node.js.");
    return;
  }

  if (route === "/contact") {
    sendPage(response, 200, "Contact", "You can reach me through the IV-BSIT C class group.");
    return;
  }

  sendPage(response, 404, "Page not found", "This address does not match a page.");
});

server.listen(port, host, () => {
  console.log(`Server running at http://${host}:${port}/`);
});
