/**
 * @file Clothing Controller - Handles CRUD operations for ClothingItem entities
 *
 * This module provides Express route handlers for managing clothing items in the digital wardrobe application.
 * It includes functionality for creating, reading, updating, and deleting clothing items, with integrated
 * file upload handling via multer and comprehensive validation.
 *
 * Key features:
 * - Image upload and management using multer
 * - Factory pattern for item creation with validation
 * - Dependency checking before deletion (prevents deletion if item is used in outfits)
 * - URL transformation for serving images to frontend
 */

import { Request, Response } from "express";
import ClothingItem from "../model/ClothingItem";
import logger from "../logger/logger";
import mongoose from "mongoose";
import { createClothingItemWithFactory } from "../factories/clothingItemFactory";
import { CLOTHING_CATEGORIES } from "../constants/clothingCategories";
import Outfit from "../model/Outfit";
import { uploadImage } from "../utils/multerUploads";
import { BadRequestError } from "../exceptions/badRequestError";
import { deleteFile } from "../utils/multerDelete";

/**
 * Creates a new ClothingItem with image upload functionality
 *
 * This endpoint handles the creation of new clothing items with required image upload.
 * The function uses multer middleware for file upload handling and the factory pattern
 * for item creation with built-in validation.
 */
export const createClothingItem = async (req: Request, res: Response) => {
    // uploadImage refers to util Function for multer file storage
    uploadImage(req, res, async (err: any) => {
        if (err) {
            logger.error(err, "Multer error");
            return res.status(400).json({ error: "File upload failed" });
        }

        try {
            if (!req.file) {
                res.status(400).json({ error: "Image file is required" });
                return;
            }
            const itemData = {
                ...req.body,    // the normal body of the Item as defined through the factory
                imagePath: `uploads/${req.file.filename}`, // setting the actual stored file path instead of an imageString
            };
            const newItem = await createClothingItemWithFactory(itemData);
            res.status(201).json({ message: "New clothing item created", item: newItem });

        } catch (error) {

            if (error instanceof BadRequestError) {
                logger.error(error, "Validation error");
                res.status(400).json({ error: error.message });
                return;
            }
            logger.error(error, "Error uploading clothing item:");
            res.status(500).json({ error: "Internal server error" });
        }
    });

};

/**
 * Retrieves all ClothingItems from the database
 *
 * This endpoint fetches all clothing items and transforms their image paths to full URLs
 * for frontend usage.
 */
export const getClothingItems = async (_: Request, res: Response) => {
    try {

        const clothingItems = await ClothingItem.find({});

        //this prefixes all the collected Items with the right Paths to be served correctly to the Frontend
        const fullItems = clothingItems.map(item => {
            const itemObj = item.toObject();
            if (item.imagePath) {
                itemObj.imagePath = `${_.protocol}://${_.get("host")}/${item.imagePath}`;
            }
            return itemObj;
        });

        logger.info("Returning all ClothingItems"); // much simpler logging with less spam
        res.status(200).json(fullItems);

    } catch (error) {
        logger.error(error, "Error fetching ClothingItems");
        res.status(500).json({ error: "Internal server error" });
        return;
    }
};


/**
 * Updates an existing ClothingItem by ID with optional image replacement
 *
 * This endpoint allows partial updates to clothing items with optional image upload.
 * It validates the ObjectId format, restricts updates to allowed fields, and handles
 * image file replacement by deleting the old image and storing the new one.
 */
export const updateClothingItem = async (req: Request, res: Response) => {
    uploadImage(req, res, async (err: any) => {
        if (err) {
            logger.error("Multer upload error:", err);
            return res.status(400).json({ error: "Image upload failed" });
        }
        try {

            const { clothingId } = req.params;

            // Validate ClothingItem ObjectID format
            if (!mongoose.isValidObjectId(clothingId)) {
                logger.error("Invalid ObjectID format used");
                res.status(400).json({ error: "Invalid clothing ID format" });
                return;
            }


            // Ensure req.body is not null or undefined
            if (!req.body || typeof req.body !== 'object') {
                logger.error("Request body is missing or invalid");
                res.status(400).json({ error: "Request body is required" });
                return;
            }

            // Restrict updates to fields of ClothingItem interface properties
            const allowedUpdates = ["name", "imagePath", "inWardrobe", "category", "numWear", "size", "color", "fav"];
            const updates = Object.keys(req.body);



            const validOperation = updates.every(field => allowedUpdates.includes(field));
            if (!validOperation) {
                logger.error("Only updates to existing properties allowed");
                res.status(400).json({ error: "Invalid operation: only existing fields allowed for updates" });
                return;
            }

            // Validate category
            if (req.body.category && !CLOTHING_CATEGORIES.includes(req.body.category)) {
                logger.error(`Invalid category: ${req.body.category}`);
                res.status(400).json({ error: `Invalid category: ${req.body.category}` });
                return;
            }
            if (req.file) {
                const existingItem = await ClothingItem.findById(clothingId);
                if (existingItem?.imagePath) {
                    deleteFile(existingItem.imagePath);
                }
                req.body.imagePath = req.file.path;
            }

            // Update ClothingItem with changes specified in Request body and return updated ClothingItem
            const updatedItem = await ClothingItem.findByIdAndUpdate(clothingId, req.body, {
                new: true,
                runValidators: true,
            });

            // ClothingItem with this ID not found in database
            if (!updatedItem) {
                logger.error(`ClothingItem with ID ${clothingId} does not exist`);
                res.status(404).json({ error: "Clothing item not found" });
                return;
            }
            // assign new Object
            Object.assign(updatedItem, req.body);
            await updatedItem.save();

            logger.info(`ClothingItem with ID ${clothingId} updated with fields: ${updates.join(", ")}`);
            res.status(200).json({ updatedItem });

        } catch (error) {
            logger.error(error, "Error updating clothing item");
            res.status(500).json({ error: "Internal server error" });
        }

    });

};


/**
 * Retrieves a single ClothingItem by its MongoDB ObjectId
 *
 * This endpoint fetches a specific clothing item and transforms its image path to a full URL
 * for frontend usage. It validates the ObjectId format before attempting the database query.
 */
export const getClothingItemById = async (req: Request, res: Response) => {
    try {
        const { clothingId } = req.params;

        // Validate ClothingItem ObjectID format
        if (!mongoose.isValidObjectId(clothingId)) {
            logger.error("Invalid ObjectID format used");
            res.status(400).json({ error: "Invalid clothing ID format" });
            return;
        }

        const wantedItem = await ClothingItem.findById(clothingId);

        // this Prefixes the imagePath correctly to be served to the Frontend
        if (wantedItem?.imagePath) {
            wantedItem.imagePath = `${req.protocol}://${req.get("host")}/${wantedItem.imagePath}`;
        }

        if (!wantedItem) {
            logger.error(`clothingItem with ID ${clothingId} does not exist`);
            res.status(404).json({ error: "Clothing item not found" });
            return;
        }

        logger.info(`Returning ClothingItem ${wantedItem.name}`);
        res.status(200).json(wantedItem);

    } catch (error) {
        logger.error(error, "Error fetching clothing items");
        res.status(500).json({ error: "Internal server error" });
    }
};

/**
 * Deletes a ClothingItem by ID with dependency validation
 *
 * This endpoint safely deletes a clothing item after checking that it's not being used
 * in any existing outfits. It also handles cleanup of the associated image file from
 * the filesystem.
 */
export const deleteClothingItem = async (req: Request, res: Response) => {
    try {
        const { clothingId } = req.params;

        // Validate ClothingItem ObjectID format
        if (!mongoose.isValidObjectId(clothingId)) {
            logger.error("Invalid ObjectID format used");
            res.status(400).json({ error: "Invalid clothing ID format" });
            return;
        }

        // Check if Outfits in database are still using this ClothingItem
        const isItemUsed = await Outfit.exists({
            //$or checks if clothingId exists in at least one of the categories
            $or: CLOTHING_CATEGORIES.map((category) => ({ //map creates list of conditions [{ tops: itemId }, { shoes: itemId }, ...]
                [category]: clothingId
            }))
        });

        if (isItemUsed) {
            logger.error(`ClothingItem with ID: ${clothingId} is still used in Outfit with ID: ${isItemUsed._id}`);
            res.status(400).json({ error: 'Cannot delete this clothing item: still used in at least one outfit.' });
            return;
        }

        const deletedItem = await ClothingItem.findByIdAndDelete(clothingId);

        //Item not in database
        if (!deletedItem) {
            logger.error(`clothingItem with ID ${clothingId} does not exist`);
            res.status(404).json({ error: "Clothing item not found" });
            return;
        }
        if (deletedItem.imagePath) {
            deleteFile(deletedItem.imagePath);
        }

        //Item was deleted
        res.status(200).json({ message: `Clothing item with id: ${clothingId} and  name: ${deletedItem.name} deleted successfully` });

    } catch (error) {
        logger.error(error, "Error deleting clothing item:");
        res.status(500).json({ error: "Internal server error" });
    }
};