import { Request, Response } from "express";
import mongoose from "mongoose";
import logger from "../logger/logger";
import OutfitCategory from "../model/OutfitCategory";
import Outfit from "../model/Outfit";
import { createOutfitCategoryWithFactory } from "../factories/outfitCategoryFactory";
import { BadRequestError } from "../exceptions/badRequestError";


// Create an OutfitCategory 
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


// Get all OutfitCategories 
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


// Update an OutfitCategory selected by ID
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


// Get a single Outfitcategory by ID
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


// Delete an OutfitCategory by ID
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