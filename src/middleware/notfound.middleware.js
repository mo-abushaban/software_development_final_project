const { fail } = require("../utils/response");

function notFound(req, res) {
  return fail(res, 404, "Route not found");
}

module.exports = notFound;
