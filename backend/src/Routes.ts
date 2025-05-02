// @ts-ignore
const userRouter = require("./routers/usersRouter")
const authRouter = require("./routers/authRouter")

const router = require('express').Router();

router.use("/users", userRouter)
router.use("/auth", authRouter)


module.exports = router
