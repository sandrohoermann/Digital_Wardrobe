import mongoose from 'mongoose';
import ClothingItem from '../model/ClothingItem';
import { BadRequestError } from '../exceptions/badRequestError';
import { NotFoundError } from '../exceptions/notFoundError';
import logger from '../logger/logger';

/**
 * Validates an array of ClothingItem IDs for:
 * - array type
 * - valid MongoDB ObjectIds
 * - uniqueness (no duplicates)
 * - existence in clothingitems collection
 */
export const validateClothingItemIds = async (items: (string | mongoose.Types.ObjectId)[], category: string) => {
    // Check if array
    if (!Array.isArray(items)) {
        logger.error(`Field '${category}' must be an array of MongoDB ObjectIds`);
        throw new BadRequestError(`Field '${category}' must be an array`);
    }

    // Check for duplicate ObjectIds inside one clothing category
    const idStrings = items.map(id => id.toString());
    const hasDuplicates = new Set(idStrings).size !== idStrings.length;
    if (hasDuplicates) {
        logger.error(`Duplicate ClothingItem IDs found in '${category}'`);
        throw new BadRequestError(`Duplicate ClothingItem IDs are not allowed in '${category}'`);
    }

    // Validate ClothingItem IDs
    for (const id of items) {
        if (!mongoose.isValidObjectId(id)) {
            logger.error(`Invalid ObjectId in '${category}': ${id}`);
            throw new BadRequestError(`Invalid ObjectId in '${category}': ${id}`);
        }

        // Check if ClothingItems exist in database
        const item = await ClothingItem.findById(id);
        if (!item) {
            logger.error(`ClothingItem with ID ${id} not found in '${category}'`);
            throw new NotFoundError(`ClothingItem with ID ${id} not found in '${category}'`);
        }

        // Validate clothingCategory of ClothingItem to be inserted
        if (item.category !== category) {
            logger.error(`ClothingItem with ID ${id} is of category '${item.category}', expected '${category}'`);
            throw new BadRequestError(`ClothingItem with ID ${id} and category '${item.category}' is not valid for category '${category}'`);
        }
    }
};
