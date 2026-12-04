// Name: Jim Mark Montemayor
// Section: IV-BSIT C
// Activity N6 - Middleware and API Testing

const http = require("node:http");
const { logRequest, setJsonHeader } = require("./middleware");
const host = "127.0.0.1";
const port = 8000;

const students = [
  { id: 1, name: "Maki Montemayor", course: "BSIT" },
  { id: 2, name: "Jit Sarmeinto", course: "BSIT" },
  { id: 3, name: "Mark Tol", course: "BSIT" },
];

let nextId = 4;

function sendJson(response, status, data) {
  response.statusCode = status;
  response.end(JSON.stringify(data, null, 2));
}

async function readStudent(request) {
  request.setEncoding("utf8");
  let body = "";
  let tooLarge = false;

  for await (const chunk of request) {
    if (!tooLarge && body.length + chunk.length <= 10000) {
      body += chunk;
    } else {
      tooLarge = true;
    }
  }
  if (tooLarge) return null;

  let input;
  try {
    input = JSON.parse(body);
  } catch (error) {
    if (error instanceof SyntaxError) return null;
    throw error;
  }

  if (typeof input?.name !== "string" || typeof input?.course !== "string") {
    return null;
  }
  const name = input.name.trim();
  const course = input.course.trim();
  return name && course ? { name, course } : null;
}

async function handleRequest(request, response) {
  const route = request.url.split("?")[0];
  const match = route.match(/^\/api\/students(?:\/([0-9]+))?\/?$/);
  if (!match) return sendJson(response, 404, { error: "Endpoint not found." });

  const id = match[1] === undefined ? null : Number(match[1]);
  const method = request.method;
  const allowed = id === null ? ["GET", "POST"] : ["GET", "PUT", "DELETE"];

  if (!allowed.includes(method)) {
    response.setHeader("Allow", allowed.join(", "));
    return sendJson(response, 405, { error: "Method not allowed." });
  }

  let details;
  if (method === "POST" || method === "PUT") {
    details = await readStudent(request);
    if (!details) {
      return sendJson(response, 400, { error: "Send JSON with a valid name and course." });
    }
  }

  if (id === null) {
    if (method === "GET") return sendJson(response, 200, students);

    const student = { id: nextId, ...details };
    nextId += 1;
    students.push(student);
    return sendJson(response, 201, student);
  }

  const index = students.findIndex((student) => student.id === id);
  if (index === -1) return sendJson(response, 404, { error: "Student not found." });

  if (method === "GET") return sendJson(response, 200, students[index]);
  if (method === "PUT") {
    const student = { id, ...details };
    students[index] = student;
    return sendJson(response, 200, student);
  }

  const [removed] = students.splice(index, 1);
  return sendJson(response, 200, { message: "Student deleted.", student: removed });
}

const server = http.createServer(async (request, response) => {
  try {
    await logRequest(request, response, () =>
      setJsonHeader(request, response, () => handleRequest(request, response))
    );
  } catch {
    if (!response.headersSent && !response.destroyed) {
      sendJson(response, 500, { error: "Could not process the request." });
    }
  }
});
server.listen(port, host, () => {
  console.log(`Student API with middleware running at http://${host}:${port}/api/students`);
});
