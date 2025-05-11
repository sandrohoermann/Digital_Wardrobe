import { Request, Response } from "express";
import logger from "../logger/logger";
import OutfitCategory from "../model/OutfitCategory";
import Outfit from "../model/Outfit";
import { createOutfitCategoryWithFactory } from "../factories/outfitCategoryFactory";

// Create an OutfitCategory 
export const createOutfitCategory = async (req: Request, res: Response) => {
    try {
        const newItem = await createOutfitCategoryWithFactory(req.body);
        res.status(201).json({message: "New OutfitCategory created", item: newItem});
    } catch (error) {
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



// Delete an OutfitCategory by name
export const deleteOutfitCategory = async (req: Request, res: Response) => {
    try {

        const { outfitCategory } = req.params;

        // Check if OutfitCategory is valid
        if (!outfitCategory || typeof outfitCategory !== 'string') {
            logger.error(`OutfitCategory with name "${outfitCategory}" is invalid or missing'`);
            res.status(400).json({error: "Invalid or missing OutfitCategory name"});
            return;
        }

        // Check if Outfits in database are still using this OutfitCategory
        const isCategoryUsed = await Outfit.exists({ outfitCategory: outfitCategory });
        if (isCategoryUsed) {
            logger.error(`OutfitCategory with name "${outfitCategory}" is used by Outfit with ID: ${isCategoryUsed._id}`);
            res.status(400).json({ error: `Cannot delete this category: still used by outfits`});
            return;
        }

        const deletedCategory = await OutfitCategory.findOneAndDelete({name: outfitCategory});

        // OutfitCategory not in database
        if (!deletedCategory) {
            logger.error(`OutfitCategory with name ${outfitCategory} does not exist'`)
            res.status(404).json({ error: "OutfitCategory not found" });
            return;
        }

        // OutfitCategory was deleted
        res.status(200).json({
            message: `OutfitCategory with name: ${outfitCategory} successfully deleted`,
            deletedCategory: deletedCategory.name
        });

     } catch(error) {
        logger.error(error, "Error deleting OutfitCategory:");
        res.status(500).json({error: "Internal server error"});
    }
}