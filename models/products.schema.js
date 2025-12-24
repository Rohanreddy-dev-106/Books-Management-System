import mongoose, { Schema } from "mongoose";

const productSchema = new Schema({
    BookName: {
        type: String,
        minlength: 5,
        maxlength: 15,
        required: true
    },
    Author: {
        type: String,
        required: true
    },
    Cost: {
        type: Number,
        required: true
    },
    Reviews: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Review"
        }
    ]
});

export default mongoose.model("Product", productSchema);
