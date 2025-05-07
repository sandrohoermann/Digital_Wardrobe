/**
 * Defines the ClothingItem model for MongoDB using mongoose.
 */
import mongoose, { Schema, Document, ObjectId } from 'mongoose';
import { clothingCategories, ClothingCategory } from '../constants/clothingCategories';

export interface IClothingItem extends Document {
  _id: mongoose.Types.ObjectId;  // will now be automatically assigned to each Object in MongoDB and no longer requires user input
  png_path: string;
  inWardrobe: boolean;
  category: ClothingCategory;
  numwear: number;
  size: string;
  color: string;
  fav: boolean;
}

const clothingItemSchema = new Schema({
  ident: {type: String, required: true},
  png_path: { type: String, required: true },
  inWardrobe: { type: Boolean, default: true },
  category: {
    type: String,
    enum: clothingCategories,
    required: true,
  },
  numwear: { type: Number, default: 0 },
  size: { type: String, required: true },
  color: { type: String, required: true },
  fav: { type: Boolean, default: false },
});

export default mongoose.model<IClothingItem>('ClothingItem', clothingItemSchema);