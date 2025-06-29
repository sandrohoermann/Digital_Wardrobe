import express from 'express';
import { Request, Response } from "express";
const authRouter = express.Router();
import User from "../model/Users";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import validator from 'validator';
import logger from '../logger/logger';
import dotenv from 'dotenv';
import { Document } from 'mongoose';
import {validTLDs} from '../constants/validTLDs';


dotenv.config();

interface UserType extends Document {
    name: string;
    email: string;
    password: string;
}



export const test = async (_: Request, res: Response) => {
    try {
        res.status(200).json({ message: 'Test successful!' });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error occured!');
    }
}

//create token with user ID
const createToken = (_id : string) =>{
    //JWT_SECRET is a secret that is created to sign the token
    return jwt.sign({ _id },process.env.JWT_SECRET as string, {expiresIn : "1d" });
}

export const register = async (req: Request, res: Response) => {
    try {
        console.log("Registering user", req.body);

        const { name, email, password } = req.body;

        // 1. Check all required fields
        if (!name || !email || !password) {
            logger.debug('Not all fields filled');
            res.status(400).send({ message: 'Please fill all fields' });
            return
        }

        // 2. Validate email format
        if (!validator.isEmail(email)) {
            logger.debug('Invalid email format');
            res.status(400).send({ message: 'Email is not valid' });
            return
        }

        try {
            const domain = email.split("@")[1];
            const tld = domain.split(".").pop();

            if(!tld || !validTLDs.includes(tld.toLowerCase()) || !email.includes("@")){
                res.status(400).send({ message: "Die Domain-Endung ist nicht erlaubt" });
                return;
            }
        } catch(err){
            console.error("Error: " + err);
        }

        // 3. Validate password strength
        if (!validator.isStrongPassword(password)) {
            logger.debug('Weak password');
            res.status(400).send({
                message: 'Password is too weak! It must contain:\n' +
                    '- At least 8 characters\n' +
                    '- At least 1 uppercase letter\n' +
                    '- At least 1 lowercase letter\n' +
                    '- At least 1 number\n' +
                    '- At least 1 symbol'
            });
            return;
        }

        // 4. Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            logger.debug('User already exists');
            res.status(400).send({ message: 'This email is already taken' });
            return;
        }

        // 5. Hash password and save new user
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            name,
            email,
            password: hashedPassword,
        });

        const userSaved = await newUser.save() as UserType;
        const token = createToken(String(userSaved._id));

        logger.info('User created:', userSaved.email);

        // 6. Set auth cookie and respond
        res
            .cookie("token", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                maxAge: 1000 * 60 * 60 * 24, // 1 day
            })
            .status(201)
            .json({
                name: userSaved.name,
                email: userSaved.email,
            });

    } catch (error) {
        logger.error(error);
        res.status(500).send({ message: 'Internal server error' });
    }
};


export const login = async (req: Request, res: Response) =>{
    try{
        const loginUser = await User.findOne({email: req.body.email});

        if(!loginUser){
            res.status(401).json({
                message: "Email or Password invalid",
                status: "401 Not Found"
            });
            logger.debug("Email does not exist");
            return;
        }

        const validPassword = await bcrypt.compare(
            req.body.password,
            loginUser.password
        )

        console.log(req.body.password);

        if (!validPassword) {
            res.status(400).json({
                message: "Invalid password",
                status: "400 Bad Request",
            });
            logger.debug("Wrong password");
            return;
        }

        const token = createToken(loginUser._id as string);

        res
            .cookie("token", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                maxAge: 1000 * 60 * 60 * 24,
            })
            .status(200)
            .json({
                name: loginUser.name,
                email: loginUser.email,
            });


    }catch(error){
        logger.error(error, "Error logging in");
        res.status(500).json({
            status: "500 Internal Server Error",
            message: "500 Internal Server Error, User not logged in",
        });
    }
}



export default authRouter;
