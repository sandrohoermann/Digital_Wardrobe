import { MongoClient } from 'mongodb';
import { clothingItemSeedData } from './clothingItemData';
import { outfitCategorySeedData } from './outfitCategoryData';
import logger from '../../logger/logger';

const mongoUrl = process.env.MONGO_URL || 'mongodb://blabla:password@localhost:27017/?authSource=admin';

async function seedDatabase() {
  const client = new MongoClient(mongoUrl);

  try {
    await client.connect();
    const db = client.db('test');

    // Clothing Items
    const clothingCollection = db.collection('clothingitems');
    for (const item of clothingItemSeedData) {
        const exists = await clothingCollection.findOne({ title: item.title });
        if (!exists) {
          await clothingCollection.insertOne(item);
          logger.info(`Inserted: ${item.title}`);
        } else {
          logger.info(`Skipped (item already exists): ${item.title}`);
        }
      }
   
    logger.info('Clothing items seeded.');

    // Outfit Categories
    const outfitCategoryCollection = db.collection('outfitcategories');
    for (const category of outfitCategorySeedData) {

        const exists = await outfitCategoryCollection.findOne({ name: category.name });
        
        if (!exists) {
          await outfitCategoryCollection.insertOne(category);
          logger.info(`Inserted: ${category.name}`);
        } else {
          logger.info(`Skipped (category already exists): ${category.name}`);
        }
      }
    logger.info('Outfit categories seeded.');
  } catch (err) {
    logger.error(err, 'Error while seeding:');
  } finally {
    await client.close();
  }
}

seedDatabase();