/**
 * @file
 * This file is one of the most integral of the entire project since it sets every middleware, util, routes and API setting.
 * These settings will then be used to build, run and maintain the environment.
 */

import express from 'express';
import cors from 'cors';
import router from './routes';
import path from "path";
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';

// this sets the correct environment for the tests or the normal one if we don't want to test
const envPath =
    process.env.NODE_ENV === 'test'
        ? path.resolve(__dirname, '../.env.test')
        : path.resolve(__dirname, '../.env');
dotenv.config({ path: envPath });

const app = express();

const API_VERSION = "/api1";

app.use(cookieParser());

app.use(express.json());

// Serve upload images static files in the uploads directory
app.use("/uploads", express.static(path.join(__dirname, "..", "uploads"))); // this makes the files able to be accessed through : http://localhost:3000/uploads/<filename>

// Serve test images static files in the db/init/images directory
// this is because the index.ts file is compiled to the dist folder, so we need to go up one level
app.use("/src/db/init/images", express.static(path.join(__dirname,"..", "src", "db", "init", "images")));

// frontend access on backend is usually denied for security reasons
app.use(cors({
    origin: 'http://localhost:5173',  // restrict origin to frontend URL
    credentials: true
}));

app.use(API_VERSION, router);

export default app;