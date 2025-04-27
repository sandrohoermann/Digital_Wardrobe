import mongoose, { Schema, Document, Types } from 'mongoose';
import { clothingCategories, ClothingCategory } from '../clothingCategories';

//an outfit can contain multiple clothingItems of these categories e.g. t-shirt and jacket as two tops
const MultiItemCategories = ['accessories', 'top'] as const;

//Type Guard: Checks if a clothingcategory is a multiItemsCategory
const isMultiItem = (category: string): category is MultiItemCategoriesType => {
    return (MultiItemCategories as readonly string[]).includes(category);
};

type MultiItemCategoriesType = typeof MultiItemCategories[number];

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



const outfitSchemaFields: Record<string, any> = {
    ident: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    fav: { type: Boolean, default: false },
    outfitCategory: { type: String },
};

// Add field for each clothingCategory in outfitSchemaFields
clothingCategories.forEach((category) => {
    if(isMultiItem(category)){
        outfitSchemaFields[category] = [{ type: Schema.Types.ObjectId, ref: 'ClothingItem' }];
    } else {
        outfitSchemaFields[category] = { type: Schema.Types.ObjectId, ref: 'ClothingItem' };
    }
});

const OutfitSchema = new Schema<OutfitDocument>(outfitSchemaFields);

export default mongoose.model<OutfitDocument>('Outfit', OutfitSchema); 