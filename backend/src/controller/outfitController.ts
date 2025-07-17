/**
 * @file Outfit Controller - Handles CRUD operations for Outfit entities
 * 
 * This module provides Express route handlers for managing outfits in the digital wardrobe application.
 * It includes functionality for creating, reading, updating, and deleting outfits with comprehensive validation
 * and population of related entities (clothing items and categories).
 * 
 * Key features:
 * - Factory pattern for outfit creation with validation
 * - Population of clothing items and outfit categories for complete data responses
 * - Validation of clothing item IDs and category references
 * - Field restriction for updates to maintain data integrity
 */

import { Request, Response } from "express";
import Outfit from "../model/Outfit";
import logger from "../logger/logger";
import { CLOTHING_CATEGORIES } from "../constants/clothingCategories";
import mongoose from "mongoose";
import { createOutfitWithFactory } from "../factories/outfitFactory";
import { BadRequestError } from "../exceptions/badRequestError";
import OutfitCategory from "../model/OutfitCategory";
import { NotFoundError } from "../exceptions/notFoundError";
import { validateClothingItemIds } from "../utils/validateClothingItemIds";
import { ConflictError } from "../exceptions/conflictError";


/**
 * Creates a new Outfit using the factory pattern
 * 
 * This endpoint handles the creation of new outfits with built-in validation for clothing item IDs
 * and outfit categories. It uses BadRequest, NotFound and Conflict error types for detailed error handling.
 */
export const createOutfit = async (req: Request, res: Response) => {
    try {
        const newOutfit = await createOutfitWithFactory(req.body);
        res.status(201).json({ message: "New outfit", item: newOutfit });
    } catch (error) {

        if (error instanceof BadRequestError) {
            logger.error(error, "Validation error");
            res.status(400).json({ error: error.message });
            return;
        }

        if (error instanceof NotFoundError) {
            logger.error(error, "Not Found Error");
            res.status(404).json({ error: error.message });
            return;
        }

        if (error instanceof ConflictError) {
            logger.error(error, "Conflict Error");
            res.status(409).json({ error: error.message });
            return;
        }

        logger.error(error, "Error uploading outfit");
        res.status(500).json({ error: "Internal server error" });
    }
};



/**
 * Deletes an Outfit by ID with validation
 * 
 * This endpoint safely deletes an outfit after validating the ObjectId format and
 * confirming the outfit exists.
 */
export const deleteOutfit = async (req: Request<{ outfitId: string }, {}, {}, {}>, res: Response): Promise<void> => {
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
        return;
    }

    try {
        //find outfit document in db and delete it
        const deleteSuccess = await Outfit.findByIdAndDelete(outfitId);

        if (!deleteSuccess) {
            //send error message if outfit document couldn't be found
            logger.error("Could not find outfit with ID " + outfitId);
            res.status(404).json({
                message: "Outfit not found! Aborting deleting process",
            },);
            return;
        }
        //if everything worked fine send confirmation
        logger.info("Outfit deleted successfully!");
        res.status(200).json({
            message: `Outfit with id: ${outfitId} and name: ${deleteSuccess.name} deleted successfully`
        });
        return;


    } catch (error) {

        logger.error(error, "Error deleting outfit");

        res.status(500).json(("Internal server error"));
    }
};

/**
 * Retrieves all Outfits with populated related entities
 * 
 * This endpoint fetches all outfits and populates both the outfit category and
 * all clothing item categories to provide a complete outfit data response for the frontend.
 */
export const getOutfits = async (_: Request, res: Response) => {
    try {

        const outfits = await Outfit.find({})
            .populate('outfitCategory')
            .populate([...CLOTHING_CATEGORIES]);

        logger.info("Returning all Outfits");
        res.status(200).json(outfits);
        return;

    } catch (error) {
        logger.error(error, "Error fetching Outfits");
        res.status(500).json({ error: "Internal server error" });
    }
};


/**
 * Retrieves a single Outfit by ID with populated related entities
 * 
 * This endpoint fetches a specific outfit by ID and populates both the outfit category
 * and all clothing item categories. It validates the ObjectId format before querying.
 */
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
            .populate([...CLOTHING_CATEGORIES]);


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


/**
 * Updates an existing Outfit by ID
 * 
 * This endpoint allows partial updates to outfits with extensive validation including
 * field restrictions, outfit category existence checking, and clothing item ID validation.
 * Updated outfits are returned with populated related entities.
 */
export const updateOutfit = async (req: Request, res: Response) => {
    try {

        const { outfitId } = req.params;

        // Validate Outfit ObjectID format
        if (!mongoose.isValidObjectId(outfitId)) {
            logger.error("Invalid ObjectID format used");
            res.status(400).json({ error: "Invalid Outfit ObjectID format" });
            return;
        }

        // Restrict updates to fields of Outfit interface properties and clothingCategories (Prohibit addition of new properties through updates)
        const allowedUpdates = ["name", "fav", "outfitCategory", ...CLOTHING_CATEGORIES];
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
        for (const category of CLOTHING_CATEGORIES) {
            if (req.body[category]) {
                await validateClothingItemIds(req.body[category], category);
            }
        }

        // Update Outfit with changes specified in Request body and return updated Outfit
        const updatedOutfit = await Outfit.findByIdAndUpdate(outfitId, req.body, {
            new: true,
            runValidators: true
        }).populate('outfitCategory')
            .populate([...CLOTHING_CATEGORIES]);     // FLAG: when working on frontend, we should discuss if populating fields is needed or if returning only _id references suffices

        // Outfit with this ID not found in database
        if (!updatedOutfit) {
            logger.error(`Outfit with ID ${outfitId} does not exist`)
            res.status(404).json({ error: "Outfit not found" });
            return;
        }

        logger.info(`Outfit with ID ${outfitId} updated with fields: ${updates.join(", ")}`);
        res.status(200).json({ updatedOutfit });

    } catch (error) {

        if (error instanceof BadRequestError) {
            logger.error(error, "Validation error");
            res.status(400).json({ error: error.message });
            return;
        }

        if (error instanceof NotFoundError) {
            logger.error(error, "Not Found Error");
            res.status(404).json({ error: error.message });
            return;
        }

        logger.error(error, "Error updating outfit");
        res.status(500).json({ error: "Internal server error" });
    }
};