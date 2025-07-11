/**
 * Defines the OutfitCategory model for MongoDB using mongoose.
 */
import mongoose, { Schema, Document, ObjectId } from 'mongoose';

export interface IOutfitCategory extends Document{
    _id: ObjectId;
    name: string;
    dateCreated: Date;
    description?: string;
}

const outfitCategorySchema = new Schema({
    name: {type: String, required: true, unique: true},
    dateCreated: {  
        type: Date,
        default: Date.now,
        immutable: true,},
    description: {type: String},
});

export default mongoose.model<IOutfitCategory>('OutfitCategory', outfitCategorySchema);
