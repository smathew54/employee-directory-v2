import express from "express";
const app = express();
export default app;
app.use(express.json());

import employeeRoutes from "./api/employeesrouter.js"

app.route("/").get((req, res) => {
  res.send("Hello employees!");
})

app.use("/employees", employeeRoutes);

app.use((err, req, res, next) => {
  res.status(500).send("error", err);
})

