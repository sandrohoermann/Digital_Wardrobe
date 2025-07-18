/**
 * @file
 * Defines the User model for MongoDB using mongoose.
 * This model represents a user.
 */
import mongoose, { Schema, Document, ObjectId } from "mongoose";

/**
 * Interface for a User document.
 * Extends mongoose.Document for type safety.
 */
export interface IUser extends Document {
    _id: ObjectId;
    name: string;
    email: string;
    password: string;
}

/**
 * Mongoose schema for User.
 */
const userSchema:Schema = new Schema<IUser>({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true}
});

// Create a Model from our Schema
const User = mongoose.model<IUser>('User', userSchema);

export default User;