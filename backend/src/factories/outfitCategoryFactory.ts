/**
 * @file Outfit Category Factory - Factory pattern implementation for OutfitCategory creation
 */

import { BadRequestError } from "../exceptions/badRequestError";
import logger from "../logger/logger";
import OutfitCategory, {IOutfitCategory} from "../model/OutfitCategory";

/**
 * Creates a new OutfitCategory with validation and default values
 * 
 * This factory function handles the creation of outfit categories with automatic timestamp
 * assignment and validation of required fields. It ensures proper initialization and
 * creates the database document with appropriate defaults.
 * 
 * @param data - Partial OutfitCategory data (required field: name)
 * @returns Promise<IOutfitCategory> - The created and saved outfit category
 * @throws BadRequestError - When the required 'name' field is missing
 */
export const createOutfitCategoryWithFactory = async (data: Partial<IOutfitCategory>) => {

    //Add default value for date
    const itemData = {
        dateCreated: data.dateCreated ?? Date.now(),
        ...data,
    }

    //Check required field
    if(!itemData.name!){
        logger.error("Request is missing required field 'name'");
        throw new BadRequestError("Missing required fields");
    }

    //save new category to database
    const newItem = new OutfitCategory(itemData);
    await newItem.save();
    logger.info(`New OutfitCategory ${newItem.name} succesfully created`)

    return newItem;
}