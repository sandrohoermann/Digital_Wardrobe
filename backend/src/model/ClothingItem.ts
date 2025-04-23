import mongoose, { Schema, Document } from 'mongoose';

export type ClothingCategory = 
  | 'top'
  | 'bottom'
  | 'one-piece'
  | 'shoes'
  | 'headwear'
  | 'tights'
  | 'accessories';

export interface ClothingItemDocument extends Document {
  ident: string;
  png_path: string;
  inWardrobe: boolean;
  category: ClothingCategory;
  numwear: number;
  size: string;
  color: string;
  fav: boolean;
}

const ClothingItemSchema = new Schema({
  ident: { type: String, required: true, unique: true },
  png_path: { type: String, required: true },
  inWardrobe: { type: Boolean, default: true },
  category: {
    type: String,
    enum: ['top', 'bottom', 'one-piece', 'shoes', 'headwear', 'tights', 'accessories'],
    required: true,
  },
  numwear: { type: Number, default: 0 },
  size: { type: String, required: true },
  color: { type: String, required: true },
  fav: { type: Boolean, default: false },
});

export default mongoose.model<ClothingItemDocument>('ClothingItem', ClothingItemSchema);