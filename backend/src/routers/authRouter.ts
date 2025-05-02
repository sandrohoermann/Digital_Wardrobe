import express from 'express';
const authRouter = express.Router();
import User from "../model/Users";

authRouter.post('/login', async function(req: any, res: { send: (arg0: string) => void; }) {
    console.log(req);
    const data = req.body;
    const newUser = new User(data);

    await newUser.save();

    res.send(newUser);
});



export default authRouter;
