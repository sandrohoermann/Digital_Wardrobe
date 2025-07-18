import express from 'express';
const userRouter = express.Router();

userRouter.get('/', function(_req: any, res: { send: (arg0: string) => void; }) {
    res.send("Hello from users router")
});



export default userRouter;
