import { Request, Response } from "express";
import logger from "../logger/logger";
import OutfitCategory from "../model/OutfitCategory";


// Delete an OutfitCategory by name
// endpoint has not been tested yet
export const deleteOutfitCategory = async (req: Request, res: Response) => {
    try {

        const { outfitCategory } = req.params;

        const deletedCategory = await OutfitCategory.findOneAndDelete({name: outfitCategory});

        // OutfitCategory not in database
        if (!deletedCategory) {
            logger.error(`OutfitCategory with name ${outfitCategory} does not exist'`)
            res.status(404).json({ error: "OutfitCategory not found" });
            return;
        }

        // OutfitCategory was deleted
        res.status(200).json({message: `OutfitCategory with name: ${outfitCategory} successfully deleted`});

     } catch(error) {
        logger.error(error, "Error deleting OutfitCategory:");
        res.status(500).json({error: "Internal server error"});
    }
}