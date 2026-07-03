import express from "express";
import { deleteUser, showHomePage, updateUser, userController } from "../controller/routerController.js";

export const busRouter = express.Router();


busRouter.get("/", showHomePage);
busRouter.post("/user", userController);
busRouter.put("/user/update/:id", updateUser);
busRouter.delete("/user/delete/:id", deleteUser);
