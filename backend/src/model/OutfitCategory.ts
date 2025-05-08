/**
 * Defines the OutfitCategory model for MongoDB using mongoose.
 */
import mongoose, { Schema, Document} from 'mongoose';

export interface IOutfitCategoryDocument extends Document{
    name: string,
    dateCreated: Date,
    description?: string,
}

const outfitCategorySchema = new Schema({
    name: {type: String, required: true, unique: true},
    dateCreated: {type: Date, default: Date.now},
    description: {type: String},
});

export default mongoose.model<IOutfitCategoryDocument>('OutfitCategory', outfitCategorySchema);
