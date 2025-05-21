import express from "express";
//import mongoose, {Types} from "mongoose";
//import multer from "multer";
//import path from "path";
//import { v4 as uuidv4 } from "uuid";
//import fs from "fs";

import { createClothingItem, deleteClothingItem, getClothingItems, updateClothingItem, getClothingItemById } from "../controller/clothingController"




const clothingRouter = express.Router();

//endpoint for creating a clothing item
clothingRouter.post("/createClothingItem", createClothingItem);

//endpoint for getting all clothing items
clothingRouter.get("/getClothingItems", getClothingItems);

// endpoint for updating a ClothingItem
clothingRouter.put("/:clothingId", updateClothingItem);

//endpoint for getting a single clothing item by id
clothingRouter.get("/:clothingId", getClothingItemById);

//endpoint for deleting a ClothingItem
clothingRouter.delete("/:clothingId", deleteClothingItem);

export default clothingRouter;