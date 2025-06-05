
import { clothingCategories } from '../constants/clothingCategories';
import { BadRequestError } from '../exceptions/badRequestError';
import { NotFoundError } from '../exceptions/notFoundError';
import logger from '../logger/logger';
import Outfit, { IOutfit } from '../model/Outfit';
import mongoose from 'mongoose';
import OutfitCategory from '../model/OutfitCategory';
import ClothingItem from '../model/ClothingItem';

/**
 * Factory for creating new outfits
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
    throw new BadRequestError("Outfit name already exists");
  }

  // Check if all categories are given and if not create the missing ones with empty arrays
  for (const category of clothingCategories) {
      if (!(category in outfitData)) {
          outfitData[category] = [];

      } else if (!Array.isArray(outfitData[category])) {
          // if no array is entered, replace with empty array
          outfitData[category] = [];

      } else {
        
          // Check if all entries to clothingCategory arrays are valid MongoDB Object IDs
          const items = outfitData[category];

          for (const id of items) {
            if (!mongoose.isValidObjectId(id)) {
              logger.error(`Invalid ObjectId(s) in '${category}'`);
              throw new BadRequestError(`Invalid ObjectId(s) in '${category}'`);
            }

            // Check if all entries of clothing items to clothingCategory arrays exist in database
            const itemExists = await ClothingItem.findById(id);
            if (!itemExists) {
              logger.error(`ClothingItem with ID ${id} not found in '${category}'`);
              throw new NotFoundError(`ClothingItem with ID ${id} not found in '${category}'`);
            }
          }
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