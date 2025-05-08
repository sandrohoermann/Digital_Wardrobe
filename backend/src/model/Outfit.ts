/**
 * Defines the Outfit model for MongoDB using Mongoose.
 * 
 * Key Features:
 * - Dynamically generates clothing category fields (all as Arrays).
 * - Ensures all categories exist in documents (empty Array if unused).
 *
 */

import mongoose, { Schema, Document, Types } from 'mongoose';
import { clothingCategories, ClothingCategory } from '../constants/clothingCategories';


/**
 * Creates structure for OutfitDocument fields by going over each category.
 * Every clothing category can contain multiple Object.Ids, meaning that you can
 * create an outfit with multiple tops or multiple accessories.
 * 
 * Categories are always there for consistency, even if they are empty, they are not optional.
 */
type CategoryFieldsForOutfit = {
    [key in ClothingCategory]: Types.ObjectId[]
};


// Represents an Outfit document in MongoDB
export interface IOutfitDocument extends Document, CategoryFieldsForOutfit {
    ident: string;
    name: string;
    fav: boolean;
    outfitCategory: Types.ObjectId[];
};


// Define base fields for outfits
const outfitSchemaFields: Record<string, any> = {
    ident: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    fav: { type: Boolean, default: false },
    outfitCategory: { type: Schema.Types.ObjectId, ref: 'OutfitCategory' },
};

// Add field for each clothingCategory in outfitSchemaFields
clothingCategories.forEach((category) => {
    outfitSchemaFields[category] = [{ type: Schema.Types.ObjectId, ref: 'ClothingItem', default: [] }];
});

// Create Mongoose schema using the dynamically built fields
const OutfitSchema = new Schema<IOutfitDocument>(outfitSchemaFields);

export default mongoose.model<IOutfitDocument>('Outfit', OutfitSchema); 