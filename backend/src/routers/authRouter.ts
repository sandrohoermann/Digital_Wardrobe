import express from 'express';
const authRouter = express.Router();
import User from '../model/Users';
import bcrypt from 'bcryptjs';

authRouter.get('/', function(_req: any, res: { send: (arg0: string) => void; }) {
    res.send('Hello This is the Authorization Page');
});


authRouter.post('/register', async (req,res)=> {
    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).send('User already exists');
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });

        const userSaved = await newUser.save();

        console.log('Gespeicherter User:', userSaved);

        return res.status(201).json(userSaved);

    } catch (error) {
        console.error(error);
        return res.status(500).send('Ein Fehler ist aufgetreten!');
    }
});



export default authRouter;
