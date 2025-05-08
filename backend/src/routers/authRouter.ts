import express from "express";
import { register , test } from "../controller/authController";

const authRouter = express.Router();

//endpoint for registering a new user
authRouter.post("/register", register);

//endpoint for testing the auth route
authRouter.get("/test", test)

export default authRouter;