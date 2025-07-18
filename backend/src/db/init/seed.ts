/**
 * @file
 * Seeds the MongoDB database with initial data for ClothingItems, OutfitCategories, and Outfits.
 * Uses Mongoose models and seed data arrays. Skips entries that already exist (by identifier).
 */

import { clothingItemSeedData } from './clothingItemData';
import { outfitCategorySeedData } from './outfitCategoryData';
import logger from '../../logger/logger';
import ClothingItem from '../../model/ClothingItem';
import OutfitCategory from '../../model/OutfitCategory';
import mongoose from 'mongoose';
import Outfit from '../../model/Outfit';
import { outfitSeedData } from './outfitData';

// MongoDB connection URL (from env or fallback)
const mongoUrl = process.env.MONGO_URL || 'mongodb://blabla:password@localhost:27017/myWardrobe?authSource=admin';

/**
 * Seeds a MongoDB collection with provided data.
 * Skips documents that already exist (by identifier field).
 * @template T - Mongoose Document type
 * @param model - The Mongoose model to seed
 * @param seedData - Array of data objects to insert
 * @param identifier - Unique field name to check for existence (e.g., 'name')
 */
async function seedCollection<T extends mongoose.Document>(
  model: mongoose.Model<T>,
  seedData: any[],
  identifier: string
) {
  const collection = model.collection;
  for (const item of seedData) {
    // Check if document with the same identifier already exists
    const exists = await collection.findOne({[identifier]: item[identifier]});
    if (!exists) {
      await model.create(item); // Insert new item
      logger.info(`Inserted: ${item[identifier]}`);
    } else {
      logger.info(`Skipped (already exists): ${item[identifier]}`);
    }
  }
  logger.info(`${model.modelName} seeded.`);
}

/**
 * Seeds the database with all required collections.
 * Connects to MongoDB, seeds each collection, then disconnects.
 */
async function seedDatabase() {
  try {

    await mongoose.connect(mongoUrl)

    // Seed ClothingItems, OutfitCategories, and Outfits
    await seedCollection(ClothingItem, clothingItemSeedData, 'name');
    await seedCollection(OutfitCategory, outfitCategorySeedData, 'name');
    await seedCollection(Outfit, outfitSeedData, 'name');

    mongoose.disconnect(); // Disconnect after seeding
  } catch (error) {
    logger.error(error, 'Error while seeding:');
  } 
}

seedDatabase(); // Start the seeding process