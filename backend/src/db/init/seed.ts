import { clothingItemSeedData } from './clothingItemData';
import { outfitCategorySeedData } from './outfitCategoryData';
import logger from '../../logger/logger';
import ClothingItem from '../../model/ClothingItem';
import OutfitCategory from '../../model/OutfitCategory';
import mongoose from 'mongoose';
import Outfit from '../../model/Outfit';
import { outfitSeedData } from './outfitData';


const mongoUrl = process.env.MONGO_URL || 'mongodb://blabla:password@localhost:27017/myWardrobe?authSource=admin';

async function seedCollection<T extends mongoose.Document>(
  model: mongoose.Model<T>,
  seedData: any[],
  identifier: string
) {
  const collection = model.collection;
  for (const item of seedData) {
    const exists = await collection.findOne({[identifier]: item[identifier]});
    if (!exists) {
      await model.create(item);
      logger.info(`Inserted: ${item[identifier]}`);
    } else {
      logger.info(`Skipped (already exists): ${item[identifier]}`);
    }
  }
  logger.info(`${model.modelName} seeded.`);
}


async function seedDatabase() {
  try {

    await mongoose.connect(mongoUrl)

    await seedCollection(ClothingItem, clothingItemSeedData, 'title');
    await seedCollection(OutfitCategory, outfitCategorySeedData, 'name');
    await seedCollection(Outfit, outfitSeedData, 'name');

    mongoose.disconnect(); 
  } catch (error) {
    logger.error(error, 'Error while seeding:');
  } 
}

seedDatabase();