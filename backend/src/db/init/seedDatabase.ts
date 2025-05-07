import mongoose from 'mongoose';
import ClothingItem from '../../model/ClothingItem';
import logger from '../../../logger/logger';


const mongoUrl = process.env.MONGO_URL || 'mongodb://blabla:password@localhost:27017/?authSource=admin';

const seedData = [
  {
    ident: 'tank_top_001',
    png_path: '../db/images/tank_top_001.png',
    inWardrobe: true,
    category: 'top',
    numwear: 2,
    size: 'S',
    color: 'blue',
    fav: false,
  },
  {
    ident: 'jeans_001',
    png_path: '../db/images/jeans_001.png',
    inWardrobe: true,
    category: 'bottom',
    numwear: 0,
    size: 'M',
    color: 'grey',
    fav: false,
  },
  {
    ident: 'shirt_001',
    png_path: '../db/images/shirt_001.png',
    inWardrobe: false,
    category: 'top',
    numwear: 1,
    size: 'S',
    color: 'red',
    fav: true,
  },
  {
    ident: 'kitten_heels_001',
    png_path: '../db/images/kitten_heels_001.png',
    inWardrobe: true,
    category: 'shoes',
    numwear: 0,
    size: '39',
    color: 'white',
    fav: true,
  }
];


/** 
 * Populates the database with seed data for testing
*/
const seedDatabase = async () => {
  try {
    await mongoose.connect(mongoUrl);
    logger.info('Connected to MongoDB');

    for (const item of seedData) {
      // Check if test item already exists in MongoDB
      const existingItem = await ClothingItem.findOne({ ident: item.ident });

      if (!existingItem) {
        // Create test items and save to MongoDB: Test item will appear in 'test' database in 'clothingitems' collection 
        await ClothingItem.create(item);
        logger.info(`Inserted into MongoDB: ${item.ident}`);
      } else {
        logger.info(`Skipped (item already exists): ${item.ident}`);
      }
    }

    logger.info('Database seeding complete and connection closed.');
    await mongoose.disconnect();
  } catch (err) {
    logger.error(err, 'Seeding failed:');
  }
};

seedDatabase();
