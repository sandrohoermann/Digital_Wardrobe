import { clothingItemSeedData } from './clothingItemData';
import { outfitCategorySeedData } from './outfitCategoryData';
import logger from '../../logger/logger';
import ClothingItem from '../../model/ClothingItem';
import OutfitCategory from '../../model/OutfitCategory';
import mongoose from 'mongoose';
import Outfit from '../../model/Outfit';
import { outfitSeedData } from './outfitData';


const mongoUrl = process.env.MONGO_URL || 'mongodb://blabla:password@localhost:27017/myWardrobe?authSource=admin';

async function seedDatabase() {
  try {

    await mongoose.connect(mongoUrl)

    // Clothing Items
    const clothingCollection = ClothingItem.collection;
    for (const item of clothingItemSeedData) {
        const exists = await clothingCollection.findOne({ title: item.title });
        if (!exists) {
          await ClothingItem.create(item);
          logger.info(`Inserted: ${item.title}`);
        } else {
          logger.info(`Skipped (item already exists): ${item.title}`);
        }
      }
   
    logger.info('Clothing items seeded.');

    // Outfit Categories
    const outfitCategoryCollection = OutfitCategory.collection;
    for (const category of outfitCategorySeedData) {

        const exists = await outfitCategoryCollection.findOne({ name: category.name });

        if (!exists) {
          await OutfitCategory.create(category);
          logger.info(`Inserted: ${category.name}`);
        } else {
          logger.info(`Skipped (category already exists): ${category.name}`);
        }
      }
    logger.info('Outfit categories seeded.');

    // Outfits
    const outfitCollection = Outfit.collection;
    for(const outfit of outfitSeedData){

      const exists = await outfitCollection.findOne({ name: outfit.name});

      if(!exists){
        await Outfit.create(outfit);
        logger.info(`Inserted: ${outfit.name}`);
      } else {
        logger.info(`Skipped (outfit already exists): ${outfit.name}`);
        }
      }

    logger.info('Outfits seeded.');

    mongoose.disconnect(); 
  } catch (err) {
    logger.error(err, 'Error while seeding:');
  } 
}

seedDatabase();