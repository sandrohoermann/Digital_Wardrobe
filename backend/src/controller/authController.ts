import express from 'express';
import { Request, Response } from "express";
const authRouter = express.Router();
import User from "../model/Users";
import bcrypt from 'bcryptjs';

export const test = async (_: Request, res: Response) => {
    try {
        res.status(200).json({ message: 'Test successful!' });
    } catch (error) {
        console.error(error);
        res.status(500).send('Ein Fehler ist aufgetreten!');
    }
}

export const register = async (req: Request, res: Response)=> {
    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            res.status(400).send('User already exists');
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });

        const userSaved = await newUser.save();

        console.log('Gespeicherter User:', userSaved);

        res.status(201).json(userSaved);

    } catch (error) {
        console.error(error);
        res.status(500).send('Ein Fehler ist aufgetreten!');
    }
};



export default authRouter;
