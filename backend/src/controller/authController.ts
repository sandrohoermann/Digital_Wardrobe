import express from 'express';
import { Request, Response } from "express";
const authRouter = express.Router();
import User from "../model/Users";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import validator from 'validator';
import logger from '../logger/logger';
import dotenv from 'dotenv';

dotenv.config();



export const test = async (_: Request, res: Response) => {
    try {
        res.status(200).json({ message: 'Test successful!' });
    } catch (error) {
        console.error(error);
        res.status(500).send('Ein Fehler ist aufgetreten!');
    }
}

//create token with user ID
const createToken = (_id : string) =>{
    //JWT_SECRET is a secret that is created to sign the token
    return jwt.sign({ _id },process.env.JWT_SECRET as string, {expiresIn : "1d" });
}

export const register = async (req: Request, res: Response)=> {
    try {


        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if( !name || !email || !password ){
            throw Error('Please fill all fields');
        }

        if( !validator.isEmail(email) ){
            throw Error('Email is not valid!');
        }
        if( !validator.isStrongPassword(password) ){
            throw Error('Password is not strong enough!');
        }
        if (existingUser) {
            res.status(400).send('User already exists');
        }

        const salt = await bcrypt.genSalt(10);

        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });

        const userSaved = await newUser.save();
        const token = createToken(userSaved._id as string);

        console.log('Gespeicherter User:', userSaved);


        res.status(201).json({name  :userSaved.name,
                            email : userSaved.email,
                            token: token});

    } catch (error) {
        console.error(error);
        res.status(500).send('Ein Fehler ist aufgetreten!');
    }
};

export const login = async (req: Request, res: Response) =>{
    try{
        const loginUser = await User.findOne({email: req.body.email});

        if(!loginUser){
            res.status(404).json({
                message: "Email not found",
                status: "404 Not Found"
            });
            logger.debug("Email does not exist");
            return;
        }

        const validPassword = await bcrypt.compare(
            req.body.password,
            loginUser.password
        )

        if (!validPassword) {
            res.status(400).json({
                message: "Invalid password",
                status: "400 Bad Request",
            });
            logger.debug("Wrong password");
            return;
        }

        const token = createToken(loginUser._id as string);

        res.status(200).json({
            name: loginUser.name,
            email: loginUser.email,
            token: token,
        });


    }catch(error){
        res.status(500).json({
            status: "500 Internal Server Error",
            message: "500 Internal Server Error, User not logged in",
        });
    }
}



export default authRouter;
