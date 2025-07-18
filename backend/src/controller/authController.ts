/**
 * @file Authentication Controller
 * 
 * This module handles user authentication operations including:
 * - User registration with validation and security checks
 * - User login with email/password verification
 * - JWT token generation and cookie management
 * - Password hashing using bcrypt
 * - Email validation with custom TLD restrictions
 * 
 * Security Features:
 * - Strong password requirements
 * - Email domain whitelist validation
 * - Password hashing with salt
 * - HTTP-only cookies for token storage
 * - Generic error messages to prevent user enumeration
 */

import express from 'express';
import { Request, Response } from "express";
const authRouter = express.Router();
import User from "../model/User";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import validator from 'validator';
import logger from '../logger/logger';
import dotenv from 'dotenv';
import {validTLDs} from '../constants/validTLDs';
import { IUser } from '../model/User';

// Load environment variables from .env file
dotenv.config();


/**
 * Test endpoint to verify API connectivity
 */
export const test = async (_: Request, res: Response) => {
    try {
        res.status(200).json({ message: 'Test successful!' });
    } catch (error) {
        logger.error(error, "Error occured");
        res.status(500).send('Error occured');
    }
}

/**
 * Creates a JWT token for user authentication
 * Token expires in 1 day and contains the user's MongoDB ObjectId
 * 
 * @param _id - User's MongoDB ObjectId as string
 * @returns Signed JWT token string
 */
const createToken = (_id : string) =>{
    return jwt.sign({ _id },process.env.JWT_SECRET as string, {expiresIn : "1d" });
}

/**
 * User Registration Endpoint
 * 
 * Handles new user creation with comprehensive validation
 * 
 * @param req - Request object containing user registration data
 * @param res - Response object
 * @returns 201 with user data and auth cookie, or error response
 */
export const register = async (req: Request, res: Response) => {
    try {
        // Log registration attempt
        logger.info("Registering user", req.body);

        const { name, email, password } = req.body;

        // Ensure all mandatory fields are provided before proceeding
        if (!name || !email || !password) {
            logger.debug('Not all fields filled');
            res.status(400).send({ message: 'Please fill all fields' });
            return
        }

        // Use validator library to check if email follows proper format (user@domain.tld)
        if (!validator.isEmail(email)) {
            logger.debug('Invalid email format');
            res.status(400).send({ message: 'Email is not valid' });
            return
        }

        // Custom security check to only allow emails from approved domains
        try {
            const domain = email.split("@")[1]; // Extract domain part
            const tld = domain.split(".").pop(); // Extract top-level domain

            // Check if TLD exists and is in our whitelist, also verify @ symbol exists
            if(!tld || !validTLDs.includes(tld.toLowerCase()) || !email.includes("@")){
                logger.error("This domain is not allowed");
                res.status(400).send({ message: "This domain is not allowed" });
                return;
            }
        } catch(err){
            logger.error("Error: " + err);
        }

        // Enforce strong password policy to enhance account security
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

        // Prevent multiple accounts with the same email address
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            logger.info('User already exists');
            res.status(409).send({ message: 'This email is already taken' });
            return;
        }

        // Generate salt for password hashing
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create new user document with hashed password
        const newUser = new User({
            name,
            email,
            password: hashedPassword, // Store hashed password, never plaintext
        });

        const userSaved = await newUser.save() as IUser;
        
        // Generate JWT token for immediate authentication after registration
        const token = createToken(userSaved._id.toString());

        logger.info('User created:', userSaved.email);

        // Set secure HTTP-only cookie with JWT token
        res
            .cookie("token", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                maxAge: 1000 * 60 * 60 * 24, // 1 day expiration
            })
            .status(201)
            .json({
                _id: userSaved._id,
                name: userSaved.name,
                email: userSaved.email,
            });

    } catch (error) {
        logger.error(error);
        res.status(500).send({ message: 'Internal server error' });
    }
};


/**
 * User Login Endpoint
 * 
 * Handles user authentication with email and password
 * 
 * @param req - Request object containing login credentials (email, password)
 * @param res - Response object
 * @returns 200 with user data and auth cookie, or 401 for invalid credentials
 */
export const login = async (req: Request, res: Response) =>{
    try{
        // Find user by email address in database
        const loginUser = await User.findOne({email: req.body.email});

        if(!loginUser){
            res.status(401).json({
                message: "Email or Password invalid",
                status: "401 Unauthorized"
            });
            logger.info("Email does not exist");
            return;
        }

        // Use bcrypt to compare provided password with stored hash
        const validPassword = await bcrypt.compare(
            req.body.password, 
            loginUser.password
        )

        // Log the password attempt (WARNING: This should be removed in production!)
        logger.info(req.body.password);

        if (!validPassword) {
            res.status(401).json({
                message: "Email or Password invalid",
                status: "401 Unauthorized",
            });
            logger.debug("Wrong password");
            return;
        }

        // Generate JWT token for authenticated user
        const token = createToken(loginUser._id.toString());

        // Configure secure cookie with authentication token
        res
            .cookie("token", token, {
                httpOnly: true, 
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                maxAge: 1000 * 60 * 60 * 24,
            })
            .status(200)
            .json({
                _id: loginUser._id,
                name: loginUser.name,
                email: loginUser.email,
            });

    }catch(error){
        logger.error(error, "Error logging in");
        res.status(500).json({
            status: "Internal Server Error",
            message: "Internal Server Error",
        });
    }
}



export default authRouter;
