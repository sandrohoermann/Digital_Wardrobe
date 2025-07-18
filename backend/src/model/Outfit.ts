/**
 * @file
 * Defines the Outfit model for MongoDB using Mongoose.
 * 
 * Key Features:
 * - Dynamically generates clothing category fields (all as Arrays).
 * - Ensures all categories exist in documents (empty Array if unused).
 *
 */

import mongoose, { Schema, Document, Types } from 'mongoose';
import { CLOTHING_CATEGORIES, ClothingCategory } from '../constants/clothingCategories';


/**
 * Creates structure for Outfit fields by going over each category.
 * Every clothing category can contain multiple Object.Ids, meaning that you can
 * create an outfit with multiple tops or multiple accessories.
 * 
 * Categories are always there for consistency, even if they are empty, they are not optional.
 */
type CategoryFieldsForOutfit = {
    [key in ClothingCategory]: Types.ObjectId[]
};


/**
 * Interface for an Outfit document in MongoDB.
 * Extends mongoose.Document and includes all category fields.
 */
export interface IOutfit extends Document, CategoryFieldsForOutfit {
    _id: Types.ObjectId;
    name: string;
    fav: boolean;
    outfitCategory: Types.ObjectId; // Reference to OutfitCategory
};


// Define base fields for outfits
const outfitSchemaFields: Record<string, any> = {
    name: { type: String, required: true, unique: true },
    fav: { type: Boolean, default: false },
    outfitCategory: { type: Schema.Types.ObjectId, ref: 'OutfitCategory', required: true },
};

// Add field for each clothingCategory in outfitSchemaFields
CLOTHING_CATEGORIES.forEach((category) => {
    outfitSchemaFields[category] = [{ type: Schema.Types.ObjectId, ref: 'ClothingItem', default: [] }];
});

// Create Mongoose schema using the dynamically built fields
const OutfitSchema = new Schema<IOutfit>(outfitSchemaFields);

export default mongoose.model<IOutfit>('Outfit', OutfitSchema);