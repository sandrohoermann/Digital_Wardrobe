/**
 * @file Outfit Category Controller - Handles CRUD operations for OutfitCategory entities
 * 
 * This module provides Express route handlers for managing outfit categories in the digital wardrobe application.
 * It includes functionality for creating, reading, updating, and deleting outfit categories with comprehensive validation.
 * 
 * Key features:
 * - Factory pattern for category creation with validation
 * - Dependency checking before deletion (prevents deletion if category is used in outfits)
 * - Field restriction for updates to maintain data integrity
*/

import { Request, Response } from "express";
import mongoose from "mongoose";
import logger from "../logger/logger";
import OutfitCategory from "../model/OutfitCategory";
import Outfit from "../model/Outfit";
import { createOutfitCategoryWithFactory } from "../factories/outfitCategoryFactory";
import { BadRequestError } from "../exceptions/badRequestError";


/**
 * Creates a new OutfitCategory using the factory pattern
 * 
 * This endpoint handles the creation of new outfit categories with built-in validation
 * through the factory pattern.
 */
export const createOutfitCategory = async (req: Request, res: Response) => {
    try {
        const newItem = await createOutfitCategoryWithFactory(req.body);
        res.status(201).json({ message: "New OutfitCategory created", item: newItem });
    } catch (error) {
            if (error instanceof BadRequestError) {
                logger.error(error, "Validation error");
                res.status(400).json({ error: error.message });
                return;
            }
            logger.error(error, "Error creating new category.");
            res.status(500).json({ error: "Internal server error" });
        }
};


/**
 * Retrieves all OutfitCategories from the database
 * 
 * This endpoint fetches all outfit categories available in the database.
 */
export const getOutfitCategories = async (_: Request, res: Response) => {
    try {

        const outfitCategories = await OutfitCategory.find({});
        logger.info("Returning all OutfitCategories");
        res.status(200).json(outfitCategories);

    } catch (error) {
        logger.error(error, "Error fetching OutfitCategories");
        res.status(500).json({ error: "Internal server error" });
        return;
    }
};


/**
 * Updates an existing OutfitCategory by ID
 * 
 * This endpoint allows partial updates to outfit categories but restricts which fields
 * can be modified. Only name and description fields are allowed to be updated, while
 * dateCreated must remain unchanged to preserve audit trail.
 */
export const updateOutfitCategory = async (req: Request, res: Response) => {
    try {

        const { outfitCategoryId } = req.params;

        // Validate ObjectID format
        if (!mongoose.isValidObjectId(outfitCategoryId)) {
            logger.error("Invalid ObjectID format used");
            res.status(400).json({ error: "Invalid OutfitCategory ID" });
            return;
        }

        // Restrict updates to fields name and description, dateCreated has to stay the same
        const allowedUpdates = ["name", "description"];
        const updates = Object.keys(req.body);

        if(updates.length === 0){
            logger.error("No updates found");
            res.status(400).json({error: "No fields specified for updating"});
            return;
        }

        const validOperation = updates.every(field => allowedUpdates.includes(field));
        if (!validOperation) {
            logger.error(`Only updates to name ${allowedUpdates} properties allowed`);
            res.status(400).json({ error: `Invalid operation: only fields ${allowedUpdates} allowed for updates` });
            return;
        }

        // Update OutfitCategory with changes specified in request body and return updated category
        const updatedItem = await OutfitCategory.findByIdAndUpdate(outfitCategoryId, req.body, {
            new: true,
            runValidators: true,
        });

        // OutfitCategory with this ID not found in database
        if (!updatedItem) {
            logger.error(`OutfitCategory with ID ${outfitCategoryId} does not exist'`)
            res.status(404).json({ error: "OutfitCategory not found" });
            return;
        }

        logger.info(`OutfitCategory with ID ${outfitCategoryId} updated with fields: ${updates.join(", ")}`);
        res.status(200).json({ updatedItem });

    } catch (error) {
        logger.error(error, "Error updating OutfitCategory");
        res.status(500).json({ error: "Internal server error" });
    }
};


/**
 * Retrieves a single OutfitCategory by its MongoDB ObjectId
 * 
 * This endpoint fetches a specific outfit category by ID.
 * It validates the ObjectId format before attempting the database query.
 */
export const getOutfitCategoryById = async (req: Request, res: Response) => {
    try {
        const { outfitCategoryId } = req.params;

        // Validate ObjectID format
        if (!mongoose.isValidObjectId(outfitCategoryId)) {
            logger.error("Invalid ObjectID format used");
            res.status(400).json({ error: "Invalid OutfitCategory ID" });
            return;
        }

        const wantedItem = await OutfitCategory.findById(outfitCategoryId);

        if (!wantedItem) {
            logger.error(`OutfitCategory with ID ${outfitCategoryId} does not exist`);
            res.status(404).json({ error: "OutfitCategory not found" });
            return;
        }

        logger.info(`Returning OutfitCategory ${wantedItem.name}`)
        res.status(200).json(wantedItem);

    } catch (error) {
        logger.error(error, "Error fetching OutfitCategories");
        res.status(500).json({ error: "Internal server error" });
    }
};


/**
 * Deletes an OutfitCategory by ID with dependency validation
 * 
 * This endpoint safely deletes an outfit category after checking that it's not being used
 * by any existing outfits.
 */
export const deleteOutfitCategory = async (req: Request, res: Response) => {
    try {

        const { outfitCategoryId } = req.params;

        // Validate ObjectID format
        if (!mongoose.isValidObjectId(outfitCategoryId)) {
            logger.error("Invalid ObjectID format used");
            res.status(400).json({ error: "Invalid OutfitCategory ID" });
            return;
        }

        // Check if Outfits in database are still using this OutfitCategory
        const isCategoryUsed = await Outfit.exists({ outfitCategory: outfitCategoryId });
        if (isCategoryUsed) {
            logger.error(`OutfitCategory with ID: ${outfitCategoryId} is used by Outfit with ID: ${isCategoryUsed._id}`);
            res.status(400).json({ error: `Cannot delete this category: still used by outfits`});
            return;
        }

        const deletedCategory = await OutfitCategory.findByIdAndDelete(outfitCategoryId);

        // OutfitCategory not in database
        if (!deletedCategory) {
            logger.error(`OutfitCategory with ID ${outfitCategoryId} does not exist'`)
            res.status(404).json({ error: "OutfitCategory not found" });
            return;
        }

        // OutfitCategory was deleted
        res.status(200).json({
            message: `OutfitCategory with name: ${deletedCategory.name} and ID: ${outfitCategoryId} successfully deleted`,
            deletedCategory: deletedCategory
        });

     } catch(error) {
        logger.error(error, "Error deleting OutfitCategory:");
        res.status(500).json({error: "Internal server error"});
    }
};