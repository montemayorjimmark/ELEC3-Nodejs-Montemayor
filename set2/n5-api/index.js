// Name: Jim Mark Montemayor
// Section: IV-BSIT C
// Activity N5 - REST-style Student API

const http = require("node:http");
const host = "127.0.0.1";
const port = 8000;

const students = [
  { id: 1, name: "Maria Santos", course: "BSIT" },
  { id: 2, name: "Juan Cruz", course: "BSIT" },
  { id: 3, name: "Alex Reyes", course: "BSIT" },
];

function sendJson(response, status, data) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(data, null, 2));
}

function handleRequest(request, response) {
  const route = request.url.split("?")[0];
  const match = route.match(/^\/api\/students(?:\/([0-9]+))?\/?$/);

  if (!match) return sendJson(response, 404, { error: "Endpoint not found." });

  if (request.method === "GET") {
    if (match[1] === undefined) return sendJson(response, 200, students);

    const student = students.find((item) => item.id === Number(match[1]));
    if (!student) return sendJson(response, 404, { error: "Student not found." });
    return sendJson(response, 200, student);
  }

  response.setHeader("Allow", "GET");
  return sendJson(response, 405, { error: "Method not allowed." });
}

const server = http.createServer(handleRequest);
server.listen(port, host, () => {
  console.log(`Student API running at http://${host}:${port}/api/students`);
});
