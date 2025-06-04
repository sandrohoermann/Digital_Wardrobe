import { Request, Response} from "express";
import Outfit from "../model/Outfit";
import logger from "../logger/logger";
import {clothingCategories} from "../constants/clothingCategories";
import mongoose from "mongoose";
import { createOutfitWithFactory } from "../factories/outfitFactory";
import { BadRequestError } from "../exceptions/badRequestError";
import ClothingItem from "../model/ClothingItem";
import OutfitCategory from "../model/OutfitCategory";
import { NotFoundError } from "../exceptions/notFoundError";


export const createOutfit = async (req: Request, res: Response)=> {
    try {
        const newOutfit = await createOutfitWithFactory(req.body);
          res.status(201).json({message: "New outfit", item: newOutfit });
    } catch (error) {
        
            if (error instanceof BadRequestError) {
                logger.error(error, "Validation error");
                res.status(400).json({ error: error.message });
            }

            if (error instanceof NotFoundError) {
                logger.error(error, "Not Found Error");
                res.status(404).json({ error: error.message });
            }
            
            logger.error(error, "Error uploading outfit");
            res.status(500).json({ error: "Internal server error" });
    }
};



export const deleteOutfit = async (req: Request<{ outfitId: string }, {}, {}, {}> , res: Response): Promise<void> => {
    //read outfit id parameter from URL

    const { outfitId } = req.params;

    // Validate ObjectID format
        if (!mongoose.isValidObjectId(outfitId)) {
            logger.error("Invalid ObjectID format used");
            res.status(400).json({ error: "Invalid Outfit ID" });
            return;
        }

    // make sure ID exists
    if (!outfitId) {
        res.status(400).json({ message: "Outfit ID missing" });
    }

    try {
        //find outfit document in db and delete it
        const deleteSuccess = await Outfit.findByIdAndDelete(outfitId);

        if (!deleteSuccess) {
            //send error message if outfit document couldn't be found
            logger.error("Could not find outfit with ID " + outfitId);
            res.status(404).json({
                message:"Outfit not found!Aborting deleting process",
            },);
            return;
        }
        //if everything worked fine send confirmation
        logger.info("Outfit deleted successfully!");
        res.status(200).json({
             message: `Outfit with id: ${outfitId} and name: ${deleteSuccess.name} deleted successfully`
        });
        return;


    }catch(error){

        logger.error(error, "Error deleting outfit");

        res.status(500).send("Internal server error");
    }
};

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
    }
};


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


// Update an Outfit selected by ID
export const updateOutfit = async (req: Request, res : Response) => {
    try {

        const { outfitId } = req.params;

        // Validate Outfit ObjectID format
        if (!mongoose.isValidObjectId(outfitId)) {
            logger.error("Invalid ObjectID format used");
            res.status(400).json({ error: "Invalid Outfit ObjectID format" });
            return;
        }

        // Restrict updates to fields of Outfit interface properties and clothingCategories (Prohibit addition of new properties through updates)
        const allowedUpdates = ["name", "fav", "outfitCategory", ...clothingCategories];
        const updates = Object.keys(req.body);

        const validOperation = updates.every(field => allowedUpdates.includes(field));
        if (!validOperation) {
            logger.error("Only updates to existing properties allowed");
            res.status(400).json({ error: "Invalid operation: only existing fields allowed for updates" });
            return;
        }

        // Validate outfitCategory ID if provided
        if (req.body.outfitCategory) {
            if (!mongoose.isValidObjectId(req.body.outfitCategory)) {
                logger.error("Invalid outfitCategory ID");
                res.status(400).json({ error: "Invalid outfitCategory ID" });
                return;
            }   
            // Check if outfitCategory exists in database
            const categoryExists = await OutfitCategory.findById(req.body.outfitCategory);
            if (!categoryExists) {
                logger.error(`outfitCategory with ID ${req.body.outfitCategory} not found in database`);
                res.status(404).json({ error: `outfitCategory with ID ${req.body.outfitCategory} not found in database` });
                return;
            }
        }

        // Validate clothingCategory arrays (top, bottom, etc.)
        for (const category of clothingCategories) {
            if (req.body[category]) {
                const items = req.body[category];

                if (!Array.isArray(items)) {
                    logger.error(`Field '${category}' must be an array of MongoDB ObjectIds`);
                    res.status(400).json({ error: `Field '${category}' must be an array` });
                    return;
                }

                // Validate clothingItem IDs
                for (const id of items) {
                    if (!mongoose.isValidObjectId(id)) {
                        logger.error(`Invalid ObjectId in '${category}': ${id}`);
                        res.status(400).json({ error: `Invalid ObjectId in '${category}': ${id}` });
                        return;
                    }

                    // Check if clothingItems exist in database
                    const itemExists = await ClothingItem.findById(id);
                    if (!itemExists) {
                        logger.error(`ClothingItem with ID ${id} not found in '${category}'`);
                        res.status(404).json({ error: `ClothingItem with ID ${id} not found in '${category}'` });
                        return;
                    }
                }
            }
        }

        // Update Outfit with changes specified in Request body and return updated Outfit
        const updatedOutfit = await Outfit.findByIdAndUpdate(outfitId, req.body, {
            new: true,
            runValidators: true
        }).populate('outfitCategory')
            .populate([...clothingCategories]);     // FLAG: when working on frontend, we should discuss if populating fields is needed or if returning only _id references suffices

        // Outfit with this ID not found in database
        if (!updatedOutfit) {
            logger.error(`Outfit with ID ${outfitId} does not exist`)
            res.status(404).json({ error: "Outfit not found" });
            return;
        }

        logger.info(`Outfit with ID ${outfitId} updated with fields: ${updates.join(", ")}`);
        res.status(200).json({ updatedOutfit });

    } catch (error) {
        logger.error(error, "Error updating outfit");
        res.status(500).json({ error: "Internal server error" });
    }
};