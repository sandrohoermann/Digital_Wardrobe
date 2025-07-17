import express from "express";
import { register , test, login } from "../controller/authController";

const authRouter = express.Router();

// endpoint for registering a new user
authRouter.post("/register", register);

// endpoint for testing the auth route
authRouter.get("/test", test);

// endpoint for user login of existing user
authRouter.post("/login", login);

export default authRouter;