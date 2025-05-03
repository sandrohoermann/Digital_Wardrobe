import express, { Request, Response } from "express";
//import mongoose, {Types} from "mongoose";
//import multer from "multer";
//import path from "path";
//import { v4 as uuidv4 } from "uuid";
//import fs from "fs";

import ClothingItem from "../model/ClothingItem";

const clothingRouter = express.Router();

//endpoint for getting all clothing items
clothingRouter.get("/getClothingItems", async (_: Request, res: Response) => {
    try {
        const clothingItems = await ClothingItem.find({});
        res.status(200).json(clothingItems);
    } catch (error) {
        console.error("Error fetching clothing items:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});

export default clothingRouter;