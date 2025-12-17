const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const problemRoutes = require("./routes/problem.routes");
const progressRoutes = require("./routes/progress.routes");
const analyticsRoutes = require("./routes/analytics.routes");



const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/problems", problemRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/analytics", analyticsRoutes);



module.exports = app;
