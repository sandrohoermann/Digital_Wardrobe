
/**
 * @file Outfit Factory - Factory pattern implementation for Outfit creation
 */

import { CLOTHING_CATEGORIES } from '../constants/clothingCategories';
import { BadRequestError } from '../exceptions/badRequestError';
import { NotFoundError } from '../exceptions/notFoundError';
import logger from '../logger/logger';
import Outfit, { IOutfit } from '../model/Outfit';
import mongoose from 'mongoose';
import OutfitCategory from '../model/OutfitCategory';
import { validateClothingItemIds } from '../utils/validateClothingItemIds';
import { ConflictError } from '../exceptions/conflictError';

/**
 * Creates a new Outfit with comprehensive validation and initialization
 * 
 * This factory function handles the creation of outfits with extensive validation including
 * required field checking, outfit category validation, clothing item ID validation across
 * all categories, duplicate name prevention, and automatic initialization of missing
 * clothing category arrays. It also handles type coercion for boolean fields.
 * 
 * @param data - Partial Outfit data (required fields: name, outfitCategory)
 * @returns Promise<IOutfit> - The created and saved outfit with initialized clothing categories
 * @throws BadRequestError - When required fields are missing or outfitCategory ID is invalid
 * @throws NotFoundError - When the specified outfitCategory doesn't exist in database
 * @throws ConflictError - When an outfit with the same name already exists
 */
export const createOutfitWithFactory = async (data: Partial<IOutfit>) => {
  const outfitData: Partial<IOutfit> = {
    fav: data.fav ?? false,
    name: data.name,
    outfitCategory: data.outfitCategory,
    ...data
  };

  // Valididation of required fields
  if (!outfitData.name || !outfitData.outfitCategory) {
    logger.error("Missing required fields: 'name' and/or 'outfitCategory'");
    throw new BadRequestError("Missing required fields: 'name' and/or 'outfitCategory'");
  }

  // Validate outfitCategory as ObjectId
  if (!mongoose.isValidObjectId(outfitData.outfitCategory)) {
    logger.error("Invalid outfitCategory ID");
    throw new BadRequestError("Invalid outfitCategory ID");
  }

  // Check if outfitCategory exists in database
  const categoryExists = await OutfitCategory.findById(outfitData.outfitCategory);
  if (!categoryExists) {
    logger.error(`outfitCategory with ID ${outfitData.outfitCategory} not found in database`);
    throw new NotFoundError("outfitCategory not found in database");
  }

  // Check if name already exists
  const existing = await Outfit.findOne({ name: outfitData.name });
  if (existing) {
    logger.error(`Outfit with name "${outfitData.name}" already exists`);
    throw new ConflictError("Outfit name already exists");
  }

  // Check if all categories are given and if not create the missing ones with empty arrays
  for (const category of CLOTHING_CATEGORIES) {
    if (!(category in outfitData)) {
      outfitData[category] = [];

    } else if (!Array.isArray(outfitData[category])) {
      // if no array is entered, replace with empty array
      outfitData[category] = [];

    } else {
      await validateClothingItemIds(outfitData[category], category);
    }
  }

  //to ensure that the fav option is a boolean
  if (typeof outfitData.fav === 'string') {
    outfitData.fav = outfitData.fav === 'true';
  }

  const newOutfit = new Outfit(outfitData);
  await newOutfit.save();

  logger.info(`New outfit "${newOutfit.name}" created`);
  return newOutfit;

};