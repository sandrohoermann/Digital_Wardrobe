import mongoose, { Schema, Document } from "mongoose";

// 1. Create an interface representing a document in MongoDB.
export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
}

// 2. Create a Schema corresponding to the document interface.
const userSchema:Schema = new Schema<IUser>({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true}
});

//3. Create a Model from our Schema
const User = mongoose.model<IUser>('User', userSchema);

export default User;
/*
const userSchema= new Schema({
    name: {type: String, required: true},
    firstLoginDate: {type: Date, required: true},
    email: {type: String, required: true},
    password:{type: String, required: true}

})*/
