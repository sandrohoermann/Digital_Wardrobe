import express from "express";
import clothingRouter from "./routers/clothingRouter";
import authRouter from "./routers/authRouter";


const router = express.Router();

//router.use("/users", userRouter)
router.use("/clothing-items", clothingRouter)
router.use("/auth", authRouter)

export default router;
