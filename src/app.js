const express = require("express");
const morgan = require("morgan");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./docs/swagger");

const newsRoutes = require("./routes/news.routes");
const adminRoutes = require("./routes/admin.routes");
const notFound = require("./middleware/notfound.middleware");
const errorMiddleware = require("./middleware/error.middleware");

const app = express();

app.use(express.json());
app.use(morgan("dev"));
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get("/health", (req, res) => res.json({ ok: true }));

app.use("/api/news", newsRoutes);
app.use("/api/admin", adminRoutes);

app.use(notFound);
app.use(errorMiddleware);

module.exports = app;
