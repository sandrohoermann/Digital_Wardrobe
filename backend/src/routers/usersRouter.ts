const express = require("express")
const userRouter = express.Router();

userRouter.get('/', function(req: any, res: { send: (arg0: string) => void; }) {
    console.log(req)
    res.send("Hello from users router")
});

userRouter.get()

module.exports = userRouter
