import express from "express";
import { db } from "./utils/db_connection.js";
import { busRouter } from "./router/busRoutes.js";

const app = express();

app.use(express.json());
app.use(busRouter);

const port = 3000;
app.listen(port, () => {
  console.log("server is running on port ", port);
});
