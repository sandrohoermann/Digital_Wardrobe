import { Request, Response} from "express";
import Outfit from "../model/Outfit";
import logger from "../logger/logger";
import {clothingCategories} from "../constants/clothingCategories";
import mongoose from "mongoose";


export const createOutfit = async (req: Request, res: Response)=> {

    const outfitData= req.body;
    logger.info(typeof(outfitData));


    if(!outfitData.name){

        logger.error("Could not create new Outfit. No Name entered!");
        res.status(400).send("Outfit name not entered");
        return;

    }

    try {

        let existing = await Outfit.findOne({name: outfitData.name});

        if (existing) {

            logger.error("Could not create new Outfit. Name already exists!");
            res.status(400).send("Outfit Name already exists");
            return;
        }


        for (const category of clothingCategories) {
            //Check if all categories are given and if not create the missing ones with empty arrays
            if (!(category in outfitData)) {

                logger.debug("")
                outfitData[category] = [];

            } else if (!Array.isArray(outfitData[category])) {
                //if empty string entered, replace with empty array
                outfitData[category] = [];

            }
        }

        //to ensure that the fav option is a boolean
        if (typeof outfitData.fav === "string") {
            outfitData.fav = outfitData.fav === "true";
        }
    } catch (err) {
        logger.error("Error creating outfit:", err);
        res.status(500).send("Internal server error");
        return;
    }



    const newOutfit = new Outfit(outfitData);
    const newOutfitSaved = await newOutfit.save();
    logger.info("New outfit saved: " + newOutfitSaved);

    res.status(201).json(newOutfitSaved);
    return;

}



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
        res.status(204).json({
            message:"Outfit deleted successfully!"
        });
        return;


    }catch(err){

        logger.error("Error deleting outfit: ", err);

        res.status(500).send("Internal server error");
    }
}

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


