// Import required modules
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
import { validTLDs } from '../constants/validTLDs';

dotenv.config(); // Load environment variables from .env file

// Interface to define the expected shape of a User document
interface UserType extends Document {
    name: string;
    email: string;
    password: string;
}

// Test endpoint to check if the route/controller is working
export const test = async (_: Request, res: Response) => {
    try {
        res.status(200).json({ message: 'Test successful!' });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error occured!');
    }
}

/**
 * Helper function to create a signed JWT token containing the user ID.
 *
 * - The JWT (JSON Web Token) is created using a secret key (`JWT_SECRET`)
 *   that should be stored securely in the `.env` file.
 * - The token contains the `_id` of the user in its payload.
 * - `expiresIn: "1d"` means the token is valid for 24 hours.
 *
 * JWT structure: Header (algorithm + type) + Payload (data) + Signature (hash)
 */
const createToken = (_id: string) => {
    return jwt.sign(
        { _id }, // Payload: only user ID
        process.env.JWT_SECRET as string, // Secret used to sign token (stored in .env)
        { expiresIn: "1d" } // Token will expire after 1 day
    );
}

/**
 * Handles user registration
 *
 * Steps:
 * 1. Validate required fields
 * 2. Validate email format and domain TLD
 * 3. Validate password strength
 * 4. Check for existing user
 * 5. Hash password and save new user
 * 6. Create and return auth token in HTTP-only cookie
 */
export const register = async (req: Request, res: Response) => {
    try {
        console.log("Registering user", req.body);

        const { name, email, password } = req.body;

        // Check for required fields
        if (!name || !email || !password) {
            logger.debug('Not all fields filled');
            res.status(400).send({ message: 'Please fill all fields' });
            return;
        }

        // Validate email structure
        if (!validator.isEmail(email)) {
            logger.debug('Invalid email format');
            res.status(400).send({ message: 'Email is not valid' });
            return;
        }

        // Extract and validate domain TLD from email (e.g., ".de", ".org")
        try {
            const domain = email.split("@")[1];
            const tld = domain.split(".").pop();

            if (!tld || !validTLDs.includes(tld.toLowerCase()) || !email.includes("@")) {
                res.status(400).send({ message: "Die Domain-Endung ist nicht erlaubt" });
                return;
            }
        } catch (err) {
            console.error("Error: " + err);
        }

        // Enforce strong password policy using `validator` package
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

        // Check if the user already exists in the database
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            logger.debug('User already exists');
            res.status(400).send({ message: 'This email is already taken' });
            return;
        }

        // Hash password using bcrypt
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create and save new user document
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
        });

        const userSaved = await newUser.save() as UserType;

        // Create signed JWT token for the newly registered user
        const token = createToken(String(userSaved._id));

        logger.info('User created:', userSaved.email);

        // Set cookie with token to authenticate the user in future requests
        res
            .cookie("token", token, {
                httpOnly: true, // Can't be accessed via JavaScript (secure)
                secure: process.env.NODE_ENV === "production", // Only secure in production
                sameSite: "lax", // Prevent CSRF in most cases
                maxAge: 1000 * 60 * 60 * 24, // Valid for 1 day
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

/**
 * Handles user login
 *
 * Steps:
 * 1. Find user by email
 * 2. Compare passwords using bcrypt
 * 3. If valid, generate JWT and send it in HTTP-only cookie
 */
export const login = async (req: Request, res: Response) => {
    try {
        const loginUser = await User.findOne({ email: req.body.email });

        // If user does not exist
        if (!loginUser) {
            res.status(401).json({
                message: "Email or Password invalid",
                status: "401 Not Found"
            });
            logger.debug("Email does not exist");
            return;
        }

        // Compare provided password with stored hash
        const validPassword = await bcrypt.compare(
            req.body.password,
            loginUser.password
        );

        if (!validPassword) {
            res.status(400).json({
                message: "Invalid password",
                status: "400 Bad Request",
            });
            logger.debug("Wrong password");
            return;
        }

        // Create JWT token with user's ID if login is successful
        const token = createToken(loginUser._id as string);

        /**
         * Send token in HTTP-only cookie.
         *
         * - The token can be used for authentication on protected routes.
         * - HTTP-only ensures it cannot be accessed via client-side JS, adding security.
         * - This approach avoids storing tokens in localStorage/sessionStorage, reducing XSS risk.
         */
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

    } catch (error) {
        logger.error(error, "Error logging in");
        res.status(500).json({
            status: "500 Internal Server Error",
            message: "500 Internal Server Error, User not logged in",
        });
    }
};

export default authRouter;
