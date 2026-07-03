import express from "express";
import { addBus, getBus } from "../controller/busController.js";
export const notUserRoutes = express();

notUserRoutes.post("/bus",addBus);
notUserRoutes.get("/bus",getBus);