/**
 * @file
 * Defines the ClothingItem model for MongoDB using mongoose.
 * This model represents a single clothing item in the wardrobe system.
 */
import mongoose, { Schema, Document, ObjectId } from 'mongoose';
import { CLOTHING_CATEGORIES, ClothingCategory } from '../constants/clothingCategories';

/**
 * Interface for a ClothingItem document.
 * Extends mongoose.Document for type safety.
 */
export interface IClothingItem extends Document {
  _id: ObjectId;  // will be automatically assigned to each Object in MongoDB and does not require user input
  scannerId: string; //unique scanner identifier for the item
  name: string;
  imagePath: string;
  inWardrobe: boolean;
  category: ClothingCategory;
  numWear: number;
  size: string;
  color: string;
  fav: boolean;
}

/**
 * Mongoose schema for ClothingItem.
 * Defines the structure and validation for clothing item documents.
 */
const clothingItemSchema = new Schema({
  scannerId: { type: String, required: true },
  name: { type: String, required: true },
  imagePath: { type: String, required: true },
  inWardrobe: { type: Boolean, default: true },
  category: {
    type: String,
    enum: CLOTHING_CATEGORIES,
    required: true,
  },
  numWear: { type: Number, default: 0 },
  size: { type: String, required: true },
  color: { type: String, required: true },
  fav: { type: Boolean, default: false },
});


export default mongoose.model<IClothingItem>('ClothingItem', clothingItemSchema);