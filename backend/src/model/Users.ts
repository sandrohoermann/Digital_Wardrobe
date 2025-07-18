import mongoose, { Schema, Document } from "mongoose";

// 1. Define a TypeScript interface representing the structure of a user document.
// This ensures type safety when working with Mongoose + TypeScript.
export interface IUser extends Document {
    name: string;      // User's full name
    email: string;     // User's email address (must be unique)
    password: string;  // Hashed password
}

// 2. Create a Mongoose schema that maps to a MongoDB collection.
// This defines the shape and constraints of each document.
const userSchema: Schema = new Schema<IUser>({
    name: {
        type: String,
        required: true, // Field must be present
    },
    email: {
        type: String,
        required: true,
        unique: true,   // No two users can have the same email
    },
    password: {
        type: String,
        required: true,
    }
});

/**
 * 3. Create a Mongoose model from the schema.
 *
 * - The first argument ('User') is the model name. MongoDB will automatically
 *   pluralize it to form the collection name ('users').
 * - The second argument is the schema that defines the document structure.
 * - This model gives us access to methods like `.find()`, `.create()`, `.save()`, etc.
 */
const User = mongoose.model<IUser>('User', userSchema);

export default User;
