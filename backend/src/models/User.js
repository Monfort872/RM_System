import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true,
    },
    username: {
        type: String,
    },
    password: {
        type: String,
        required: true,
        trim: true,
        minlength: 8,
    },
    telephone: {
        type: Number,
        required: true,
    },
    NationalId: {
        type: Number,
        required: true,
    },
}, { timestamp: true });

const User = mongoose.model("User", userSchema);

export default User;