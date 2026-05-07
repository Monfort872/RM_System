import mongoose from "mongoose";

const productSchema = mongoose.Schema({
    product: {
        name: {
            type: String,
            required: true,
        },
        image: {
            type: String,
            default: 'default-product-pic.jpg',
        },
        category: {
            type: String,
            required: true,
            enum: ["fashion", "jewelry", "accessories", "other"],
            default: "fashion",
        },
        status: {
            type: String,
            required: true,
            enum: ["available", "unavailable"],
            default: "available",
        }
    }
}, { timestamps: true });

const Product = mongoose.model("Product", productSchema);

export default Product;