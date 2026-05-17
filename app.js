const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const swaggerUi = require("swagger-ui-express");

const swaggerSpec = require("./swagger");

const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const teacherRoutes = require("./routes/teacher.routes");

const app = express();


// MIDDLEWARE
app.use(express.json());

// app.use(cors());
// do replace
app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(morgan("dev"));


// SWAGGER
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);


// ROUTES
app.use("/api/auth", authRoutes);

app.use("/api/user", userRoutes);

app.use("/api/teachers", teacherRoutes);


module.exports = app;