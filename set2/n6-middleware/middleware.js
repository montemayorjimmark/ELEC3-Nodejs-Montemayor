function logRequest(request, response, next) {
  const time = new Date().toISOString();
  console.log(`[${time}] ${request.method} ${request.url}`);
  return next();
}

module.exports = { logRequest };
