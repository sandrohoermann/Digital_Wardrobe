import { Request, Response } from "express";
import ClothingItem from "../model/ClothingItem";

// Get all ClothingItems and send them as a JSON response
export const getClothingItems = async (_: Request, res: Response) => {
    try {
        const clothingItems = await ClothingItem.find({});
        res.status(200).json(clothingItems);
    } catch (error) {
        console.error("Error fetching clothing items:", error);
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
            res.status(404).json({ error: "Clothing item not found" });
            return;
        }

        //Item was deleted
        res.status(200).json({message: `Clothing item with id: ${clothingId} and  name: ${deletedItem.ident} deleted successfully`});

    } catch (error) {
        console.error("Error deleting clothing item:", error);
        res.status(500).json({ error: "Internal server error"});
    }
}