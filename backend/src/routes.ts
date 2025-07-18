/**
 * @file
 * This file is meant to handle all the routing between endpoints and such
 */

import express from "express";
import clothingRouter from "./routers/clothingRouter";
import authRouter from "./routers/authRouter";
import outfitRouter from "./routers/outfitRouter";
import outfitCategoryRouter from "./routers/outfitCategoryRouter";
import checkToken from "./middleware/authentication"

const router = express.Router();
const isTestEnv = process.env.NODE_ENV === 'test';

// deactivate all tokens only while in testing mode
router.use("/clothing-items", isTestEnv ? clothingRouter : checkToken, clothingRouter);
router.use("/auth", authRouter);
router.use("/outfit", isTestEnv ? outfitRouter : checkToken, outfitRouter);
router.use("/outfit-category", isTestEnv ? outfitCategoryRouter : checkToken, outfitCategoryRouter);


export default router;

