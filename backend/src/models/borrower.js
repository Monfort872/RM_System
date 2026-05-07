import mongoose from "mongoose";

const borrowerSchema = mongoose.Schema({
    borrower: {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
        },
        phone: {
            type: String,
            required: true,
        },
        nationalId: {
            type: String,
            required: true,
        },
        status: {
            type: String,
            required: true,
            enum: ["approved", "blacklist"],
            default: "approved",
        }
    },
}, { timestamp: true });

const Borrower = mongoose.model("Borrower", borrowerSchema);

export default Borrower;