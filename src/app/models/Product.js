import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
    {
        id: String,
        name: String,
        slug: String,
        description: String,
        price: Number,
        stock: Number,
        sold: {
            type: Number,
            default: 0,
        },
        rating: {
            type: [Object],
            default: [],
        },
        gender: {
            type: String,
            enum: ['masculine', 'feminine'],
        },
        volume: Number,
        image: String,
    },
    { timestamps: true }
);

export default mongoose.model("Product", ProductSchema);