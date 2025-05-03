import express from "express";
import fileRouter from "./routers/fileRouter";

// const userRouter = require("./routers/usersRouter")
//const authRouter = require("./routers/authRouter")

const router = express.Router();

//router.use("/users", userRouter)
//router.use("/auth", authRouter)
router.use("/files", fileRouter)

export default router;
