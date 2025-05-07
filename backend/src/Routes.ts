import express from "express";
import clothingRouter from "./routers/clothingRouter";
import authRouter from "./routers/authRouter";

// const userRouter = require("./routers/usersRouter")
//const authRouter = require("./routers/authRouter")

const router = express.Router();

//router.use("/users", userRouter)
//router.use("/auth", authRouter)
router.use("/clothing-items", clothingRouter)
router.use("/auth", authRouter)

export default router;
