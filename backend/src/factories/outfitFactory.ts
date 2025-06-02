
import { clothingCategories } from '../constants/clothingCategories';
import { BadRequestError } from '../exceptions/badRequestError';
import logger from '../logger/logger';
import Outfit, { IOutfit } from '../model/Outfit';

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

  // check if name already exists
  const existing = await Outfit.findOne({ name: outfitData.name });
  if (existing) {
    logger.error(`Outfit with name "${outfitData.name}" already exists`);
    throw new BadRequestError("Outfit name already exists");
  }

  for (const category of clothingCategories) {
   //Check if all categories are given and if not create the missing ones with empty arrays
            if (!(category in outfitData)) {
                outfitData[category] = [];
            } else if (!Array.isArray(outfitData[category])) {
                //if no array is entered, replace with empty array
                outfitData[category] = [];
  }

  //to ensure that the fav option is a boolean
  if (typeof outfitData.fav === 'string') {
    outfitData.fav = outfitData.fav === 'true';
  }

  const newOutfit = new Outfit(outfitData);
  await newOutfit.save();

  logger.info(`New outfit "${newOutfit.name}" created`);
  return newOutfit;
}
};
