/**
 * @file Clothing Item Factory - Factory pattern implementation for ClothingItem creation
 */

import { BadRequestError } from '../exceptions/badRequestError';
import logger from '../logger/logger';
import ClothingItem, { IClothingItem } from '../model/ClothingItem';
import { CLOTHING_CATEGORIES } from '../constants/clothingCategories';

/**
 * Creates a new ClothingItem with validation and default values
 * 
 * This factory function handles the creation of clothing items with comprehensive validation
 * and automatic assignment of default values for optional fields. It validates required fields,
 * ensures category validity, and creates the database document.
 * 
 * @param data - Partial ClothingItem data (required fields: scannerId, name, imagePath, category, size, color)
 * @returns Promise<IClothingItem> - The created and saved clothing item
 * @throws BadRequestError - When required fields are missing or category is invalid
 */
export const createClothingItemWithFactory = async (data: Partial<IClothingItem>) => { //Partial<ClothingItem, so the not required fields do not have to be filled

    // Default values 
    const itemData = {
        inWardrobe: data.inWardrobe ?? true,
        numWear: data.numWear ?? 0,
        fav: data.fav ?? false,
        ...data,
    };

    // double check of required fields (including image path)
    if (!itemData.scannerId || !itemData.name || !itemData.imagePath || !itemData.category || !itemData.size || !itemData.color) {
        logger.error("Request is missing required fields");
        throw new BadRequestError("Missing required fields");
    }

    // Validate category (needs to be included in clothingCategories constant)
    if (!CLOTHING_CATEGORIES.includes(itemData.category)) {
        logger.error(`Invalid category: ${itemData.category}`);
        throw new BadRequestError(`Invalid category: ${itemData.category}`);
    }

    // Create and save new clothingItem document
    const newItem = new ClothingItem(itemData);
    await newItem.save();
    logger.info(`New ClothingItem ${newItem.name} successfully created`)
    return newItem;
};