import { Request, Response } from "express";
import Outfit from "../model/Outfit";
import logger from "../logger/logger";
import { clothingCategories } from "../constants/clothingCategories";
import mongoose from "mongoose";


// Get a single Outfit by ID
export const getOutfitById = async (req: Request, res: Response) => {
   try {


       const { outfitId } = req.params;


       // Validate Outfit ObjectID format
       if (!mongoose.isValidObjectId(outfitId)) {
           logger.error("Invalid ObjectID format used");
           res.status(400).json({ error: "Invalid Outfit ID format" });
           return;
       }


       const wantedOutfit = await Outfit.findById(outfitId)
           .populate('outfitCategory')
           .populate([...clothingCategories]);


       if (!wantedOutfit) {
           logger.error(`Outfit with ID ${outfitId} does not exist`);
           res.status(404).json({ error: "Outfit not found" });
           return;
       }


       logger.info(`Returning Outfit ${wantedOutfit.name}`);
       res.status(200).json(wantedOutfit);


   } catch (error) {
       logger.error(error, "Error fetching Outfit");
       res.status(500).json({ error: "Internal server error" });
   }
};