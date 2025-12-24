import mongoose from "mongoose";
import { Schema } from "mongoose";

const usersSchema = new Schema({
    Email: {
        type: String,
        required: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email"],
         unique: true
    },
    password: {
        type: String,
        required: true,
        match: [/^.{6,}$/, "Please enter a valid password"],
         unique: true
    },
    Name: { type: String, required: true },
});

const usermodel = mongoose.model("User", usersSchema);

export default usermodel;
