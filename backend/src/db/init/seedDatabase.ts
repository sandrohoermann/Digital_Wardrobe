import mongoose from 'mongoose';
import ClothingItem from '../../model/ClothingItem';
import logger from '../../logger/logger';


const mongoUrl = process.env.MONGO_URL || 'mongodb://blabla:password@localhost:27017/?authSource=admin';

const seedData = [
  {
    title: 'tank_top_001',
    pngPath: 'backend/src/db/init/images/tank_top_001.png',
    inWardrobe: true,
    category: 'top',
    numWear: 2,
    size: 'S',
    color: 'blue',
    fav: false,
  },
  {
    title: 'jeans_001',
    pngPath: 'backend/src/db/init/images/jeans_001.png',
    inWardrobe: true,
    category: 'bottom',
    numWear: 0,
    size: 'M',
    color: 'grey',
    fav: false,
  },
  {
    title: 'shirt_001',
    pngPath: 'backend/src/db/init/images/shirt_001.png',
    inWardrobe: false,
    category: 'top',
    numWear: 1,
    size: 'S',
    color: 'red',
    fav: true,
  },
  {
    title: 'kitten_heels_001',
    pngPath: 'backend/src/db/init/images/kitten_heels_001.png',
    inWardrobe: true,
    category: 'shoes',
    numWear: 0,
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

    // due to refactoring of property 'ident' to 'title', the 'ident' index needed to be dropped from the MongoDB collection
    await ClothingItem.collection.dropIndex("ident_1").catch(error => {
      if (error.codeName !== 'IndexNotFound') {
        throw error;
      }
    });    

    for (const item of seedData) {
      // Check if test item already exists in MongoDB
      const existingItem = await ClothingItem.findOne({ title: item.title });

      if (!existingItem) {
        // Create test items and save to MongoDB: Test item will appear in 'test' database in 'clothingitems' collection 
        await ClothingItem.create(item);
        console.log(`Inserted into MongoDB: ${item.title}`);
      } else {
        console.log(`Skipped (item already exists): ${item.title}`);
      }
    }

    logger.info('Database seeding complete and connection closed.');
    await mongoose.disconnect();
  } catch (err) {
    logger.error(err, 'Seeding failed:');
  }
};

seedDatabase();
