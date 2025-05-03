import express from "express";
import clothingRouter from "./routers/clothingRouter";

// const userRouter = require("./routers/usersRouter")
//const authRouter = require("./routers/authRouter")

const router = express.Router();

//router.use("/users", userRouter)
//router.use("/auth", authRouter)
router.use("/clothing-items", clothingRouter)

export default router;
