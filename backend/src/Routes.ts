// @ts-ignore
import userRouter from "./routers/usersRouter";
import authRouter from "./routers/authRouter";
import express from 'express';

const router = express.Router();

router.use("/users", userRouter);
router.use("/auth", authRouter);


export default router;
