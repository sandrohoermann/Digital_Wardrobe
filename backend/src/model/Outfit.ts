import mongoose, { Schema, Document, Types } from 'mongoose';
import { clothingCategories, ClothingCategory } from '../clothingCategories';

// an outfit can contain multiple clothingItems of these categories e.g. t-shirt and jacket as two tops
const MultiItemCategories = ['accessories', 'top'] as const;

/**
 * Type Guard function to check if a category is a MultiItem category
 * @param category - The category to check
 * @returns Type predicate indicating if the category is a MultiItemCategoriesType
 */
const isMultiItem = (category: string): category is MultiItemCategoriesType => {
    return (MultiItemCategories as readonly string[]).includes(category);
};

type MultiItemCategoriesType = typeof MultiItemCategories[number];


/**
 * Maps clothing categories to either:
 * An array of ObjectIds (for multi-item categories) or
 * a single ObjectId (for single-item categories)
 */
type OutfitReferenceMap = {
    [key in ClothingCategory]?: key extends MultiItemCategoriesType
    ? Types.ObjectId[]
    : Types.ObjectId;
};

export interface OutfitDocument extends Document, OutfitReferenceMap {
    ident: string;
    name: string;
    fav: boolean;
    outfitCategory: string;
};


// Define fields that all outfits will have
const outfitSchemaFields: Record<string, any> = {
    ident: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    fav: { type: Boolean, default: false },
    outfitCategory: { type: String },
};

// Add field for each clothingCategory in outfitSchemaFields
clothingCategories.forEach((category) => {
    if(isMultiItem(category)){
        // For multi-item categories, define as an array of references
        outfitSchemaFields[category] = [{ type: Schema.Types.ObjectId, ref: 'ClothingItem' }];
    } else {
        // For single-item categories, define as a single reference
        outfitSchemaFields[category] = { type: Schema.Types.ObjectId, ref: 'ClothingItem' };
    }
});

// Create Mongoose schema using the dynamically built fields
const OutfitSchema = new Schema<OutfitDocument>(outfitSchemaFields);

export default mongoose.model<OutfitDocument>('Outfit', OutfitSchema); 