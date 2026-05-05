const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./docs/swagger");
const { responseHandler, globalErrorHandler } = require("./middlewares/error.middleware");

const app = express();

app.use(express.json());

// ✅ MUST come before routes
app.use(responseHandler);

// Routes
app.use("/auth", require("./routes/auth.routes"));
app.use("/notes", require("./routes/note.routes"));
// Swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
// ✅ MUST be last
app.use(globalErrorHandler);

module.exports = app;