import { Request, Response } from "express";
import ClothingItem from "../model/ClothingItem";


// Create a new ClothingItem and add to MongoDB database
export const createClothingItem = async (req: Request, res: Response) => {
    try {

        const { title, pngPath, inWardrobe, category, numWear, size, color, fav } = req.body;

        // Check required fields
        if (!title || !pngPath || !category || !size || !color) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        // Check if item with same title already exists: discuss in team if we want this functionality
        const normalizedTitle = title.trim().toLowerCase();
        const existingItem = await ClothingItem.findOne({ title: normalizedTitle });
        if (existingItem) {
            return res.status(409).json({ error: "Clothing item already exists" });
        }

        // Create new ClothingItem
        const newItem = new ClothingItem({
            title,
            pngPath,
            inWardrobe: inWardrobe ?? true,
            category,
            numwear: numWear ?? 0,
            size,
            color,
            fav: fav ?? false,
          });
      
          // Item is being saved to MongoDB
          await newItem.save();

          res.status(201).json({ message: "New clothing item created", item: newItem });

    } catch(error) {
        console.error("Error uploading clothing item:", error);
        res.status(500).json({error: "Internal server error"});
    }
};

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
        res.status(200).json({message: `Clothing item with id: ${clothingId} and  title: ${deletedItem.title} deleted successfully`});

    } catch (error) {
        console.error("Error deleting clothing item:", error);
        res.status(500).json({ error: "Internal server error"});
    }
}