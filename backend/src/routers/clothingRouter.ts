import express from "express";
//import mongoose, {Types} from "mongoose";
//import multer from "multer";
//import path from "path";
//import { v4 as uuidv4 } from "uuid";
//import fs from "fs";

import { createClothingItem, deleteClothingItem, getClothingItems, updateClothingItem, getClothingItemById } from "../controller/clothingController"
import { uploadImage } from "../utils/multerUploads";




const clothingRouter = express.Router();

//endpoint for creating a clothing item
/**
 * @openapi
 * /api1/clothing-items/createClothingItem:
 *   post:
 *     tags:
 *       - ClothingItem
 *     summary: Create and save a new ClothingItem to MongoDB
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ClothingItemRequest'
 *     responses:
 *       201:
 *         description: ClothingItem successfully created
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: New clothing item created
 *                 item:
 *                   $ref: '#/components/schemas/ClothingItemResponse'
 *       400:
 *         description: Bad request, possibly due to missing required fields or invalid data
 *       500:
 *         description: Internal server error
 */
clothingRouter.post("/createClothingItem", createClothingItem);

//endpoint for getting all clothing items
/**
 * @openapi
 * /api1/clothing-items/getClothingItems:
 *   get:
 *     tags:
 *       - ClothingItem
 *     summary: Get all ClothingItem entries from MongoDB
 *     responses:
 *       200:
 *         description: A list of ClothingItems
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/ClothingItemResponse'
 *       500:
 *         description: Internal server error
 */
clothingRouter.get("/getClothingItems", getClothingItems);

// endpoint for updating a ClothingItem
/**
 * @openapi
 * /api1/clothing-items/{clothingId}:
 *   patch:
 *     tags:
 *       - ClothingItem
 *     summary: Update a ClothingItem by ID
 *     parameters:
 *       - in: path
 *         name: clothingId
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId of the ClothingItem to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ClothingItemUpdateRequest'
 *     responses:
 *       200:
 *         description: ClothingItem successfully updated
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 updatedItem:
 *                   $ref: '#/components/schemas/ClothingItemResponse'
 *       400:
 *         description: Invalid clothing ID format, disallowed update field or invalid clothing category
 *       404:
 *         description: Clothing item not found
 *       500:
 *         description: Internal server error
 */
clothingRouter.patch("/:clothingId", uploadImage, updateClothingItem);

//endpoint for getting a single clothing item by id
/**
 * @openapi
 * /api1/clothing-items/{clothingId}:
 *   get:
 *     tags:
 *       - ClothingItem
 *     summary: Get a single ClothingItem by ID
 *     parameters:
 *       - in: path
 *         name: clothingId
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId of the ClothingItem
 *     responses:
 *       200:
 *         description: Successfully retrieved the ClothingItem
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ClothingItemResponse'
 *       400:
 *         description: Invalid clothingId format
 *       404:
 *         description: ClothingItem not found
 *       500:
 *         description: Internal server error
 */
clothingRouter.get("/:clothingId", getClothingItemById);

//endpoint for deleting a ClothingItem
/**
 * @openapi
 * /api1/clothing-items/{clothingId}:
 *   delete:
 *     tags:
 *       - ClothingItem
 *     summary: Delete a ClothingItem by ID
 *     parameters:
 *       - in: path
 *         name: clothingId
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId of the ClothingItem to delete
 *     responses:
 *       200:
 *         description: ClothingItem successfully deleted
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Clothing item with id: 6834659e918fb69d6ce7b1e2 and title: jeans_001 deleted successfully"
 *       400:
 *         description: Invalid clothingId or ClothingItem is still used in an outfit
 *       404:
 *         description: Clothing item not found
 *       500:
 *         description: Internal server error
 */
clothingRouter.delete("/:clothingId", deleteClothingItem);

export default clothingRouter;