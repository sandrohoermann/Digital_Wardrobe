import { Request, Response } from "express";
import ClothingItem from "../model/ClothingItem";
import logger from "../logger";


// Get all ClothingItems and send them as a JSON response
export const getClothingItems = async (_: Request, res: Response) => {    
    try {
                   
        const clothingItems = await ClothingItem.find({});
        logger.info("Returning all ClothingItems");
        res.status(200).json(clothingItems);
        
    } catch (error) {
        logger.error(error, "Error fetching clothing items:");
        res.status(500).json({ error: "Internal server error" });
        return;
    }
};

// Delete a ClothingItem by ID
export const deleteClothingItem = async ( req: Request, res: Response) => {
    try {
        const { clothingId } = req.params;

        const deletedItem = await ClothingItem.findByIdAndDelete(clothingId);

        //Item not in database
        if (!deletedItem) {
            logger.error(`clothingItem with ID ${clothingId} does not exist'`)
            res.status(404).json({ error: "Clothing item not found" });
            return;
        }

        //Item was deleted

        res.status(200).json({message: `Clothing item with id: ${clothingId} and  name: ${deletedItem.ident} deleted successfully`});

    } catch (error) {
        logger.error(error, "Error deleting clothing item:");
        res.status(500).json({ error: "Internal server error"});
    }
}