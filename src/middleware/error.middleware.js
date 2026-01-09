const { fail } = require("../utils/response");

function errorMiddleware(err, req, res, next) {
  console.error(err);
  return fail(res, err.status || 500, err.message || "Server Error");
}

module.exports = errorMiddleware;
