function ok(res, data, meta = null, message = "OK") {
  return res.status(200).json({ success: true, message, data, meta });
}

function created(res, data, message = "Created") {
  return res.status(201).json({ success: true, message, data });
}

function fail(res, status, message, details = null) {
  return res.status(status).json({ success: false, message, details });
}

module.exports = { ok, created, fail };
