import { Request, Response } from "express";
import Outfit from "../model/Outfit";
import logger from "../logger/logger";
import { clothingCategories } from "../constants/clothingCategories";


// Get all outfits, populate their fields and send them as JSON response
export const getOutfits = async (_: Request, res: Response) => {
    try {

        const outfits = await Outfit.find({})
            .populate('outfitCategory')
            .populate([...clothingCategories]);

        logger.info("Returning all Outfits");
        res.status(200).json(outfits);
        return;

    } catch (error) {
        logger.error(error, "Error fetching Outfits");
        res.status(500).json({error: "Internal server error"});
        return;
    }
};