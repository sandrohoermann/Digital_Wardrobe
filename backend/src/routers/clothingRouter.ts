import express from "express";
//import mongoose, {Types} from "mongoose";
//import multer from "multer";
//import path from "path";
//import { v4 as uuidv4 } from "uuid";
//import fs from "fs";
import { deleteClothingItem, getClothingItems } from "../controller/clothingController"


const clothingRouter = express.Router();

//endpoint for getting all clothing items
clothingRouter.get("/getClothingItems", getClothingItems);

//endpoint for deleting a ClothingItem
clothingRouter.delete("/:clothingId", deleteClothingItem)

export default clothingRouter;