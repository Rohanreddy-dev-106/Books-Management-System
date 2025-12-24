import mongoose, { Schema } from "mongoose";

const reviewSchema = new Schema({
    user: {
        type: String,
        required: true,
        minlength: 2,
        maxlength: 50
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    comment: {
        type: String,
        maxlength: 500
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

export default mongoose.model("review", reviewSchema);
