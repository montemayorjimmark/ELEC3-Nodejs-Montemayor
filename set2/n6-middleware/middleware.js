function logRequest(request, response, next) {
  const time = new Date().toISOString();
  console.log(`[${time}] ${request.method} ${request.url}`);
  return next();
}

function setJsonHeader(request, response, next) {
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  return next();
}

module.exports = { logRequest, setJsonHeader };
