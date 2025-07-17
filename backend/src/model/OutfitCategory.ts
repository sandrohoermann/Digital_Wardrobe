/**
 * @file
 * Defines the OutfitCategory model for MongoDB using mongoose.
 * This model represents a category for outfits (e.g., Casual, Business, Sport).
 */
import mongoose, { Schema, Document, ObjectId } from 'mongoose';


/**
 * Interface for an OutfitCategory document.
 * Extends mongoose.Document for type safety.
 */
export interface IOutfitCategory extends Document{
    _id: ObjectId;
    name: string;
    dateCreated: Date;
    description?: string;
}

/**
 * Mongoose schema for OutfitCategory
 */
const outfitCategorySchema = new Schema({
    name: {type: String, required: true, unique: true},
    dateCreated: {  
        type: Date,
        default: Date.now,
        immutable: true,},
    description: {type: String},
});

export default mongoose.model<IOutfitCategory>('OutfitCategory', outfitCategorySchema);
