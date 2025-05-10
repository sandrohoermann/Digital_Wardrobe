import express from "express";
//import mongoose, {Types} from "mongoose";
//import multer from "multer";
//import path from "path";
//import { v4 as uuidv4 } from "uuid";
//import fs from "fs";
<<<<<<< HEAD
import { createClothingItem, deleteClothingItem, getClothingItems, updateClothingItem, getClothingItemById } from "../controller/clothingController"
=======
import { createClothingItem, deleteClothingItem, getClothingItems, getClothingItemById } from "../controller/clothingController"
>>>>>>> ce50ed4d70c4286b575a1c4bbc5bb76e68cc9113


const clothingRouter = express.Router();

//endpoint for creating a clothing item
clothingRouter.post("/createClothingItem", createClothingItem);

//endpoint for getting all clothing items
clothingRouter.get("/getClothingItems", getClothingItems);

<<<<<<< HEAD
// endpoint for updating a ClothingItem
clothingRouter.put("/:clothingId", updateClothingItem);

=======
>>>>>>> ce50ed4d70c4286b575a1c4bbc5bb76e68cc9113
//endpoint for getting a single clothing item by id
clothingRouter.get("/:clothingId", getClothingItemById);

//endpoint for deleting a ClothingItem
clothingRouter.delete("/:clothingId", deleteClothingItem);

export default clothingRouter;