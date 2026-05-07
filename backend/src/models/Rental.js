import mongoose from "mongoose";

const rentalSchema = mongoose.Schema({
    rental: {
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true,
        },
        borrower: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Borrower",
            required: true,
        },
        startDate: {
            type: Date,
            required: true,
        },
        endDate: {
            type: Date,
            required: true,
        },
        price: {
            type: Number,
            required: true,
        },
        status: {
            type: String,
            required: true,
            enum: ["pending", "approved", "rejected"],
            default: "pending",
        },
        createdAt: {
            type: Date,
            default: Date.now,
        },
        updatedAt: {
            type: Date,
            default: Date.now,
        },
    },
}, { timestamp: true });

const Rental = mongoose.model("Rental", rentalSchema);

export default Rental;