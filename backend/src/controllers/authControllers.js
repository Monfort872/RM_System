import User from "../models/User.js";
import valid from "validator";
import { isNationalId, isPhoneNumber } from "rwa-validator";
import { hashPassword, comparePassword } from "../../utils/password.js";
import { generateToken } from "../../utils/token.js";

export const register = async (req, res) => {
    try {
        const { email, username, password, telephone, NationalId } = req.body;

        //check full submittion
        if (!email || !username || !password || !telephone || !NationalId) {
            return res.status(400).json({ message: "All fields are required!" });
        }
        //email validation
        const emailExist = await User.findOne({ email });
        if (emailExist) {
            return res.status(400).json({ message: "Email already exist!" });
        }
        //check all requirements for strong password
        if (!valid.isStrongPassword(password)) {
            return res.status(400).json({ message: "Password must be at least 8 characters" });
        }
        //check email regex
        if (!valid.isEmail(email)) {
            return res.status(400).json({ message: "Email is not valid" })
        }
        //checking telephone number
        if (!isPhoneNumber(telephone)) {
            return res.status(400).json({ message: "Telephone number is not valid" })
        }
        //checking national id
        //if (!isNationalId(NationalId)) {
        //    return res.status(400).json({ message: "NationalId number is not valid" })
        //}

        const hashedPassword = await hashPassword(password);

        const newUser = new User({
            email,
            username,
            password: hashedPassword,
            telephone,
            NationalId,
        });

        if (newUser) {
            const savedUser = await newUser.save();
            const token = generateToken(res, savedUser._id);

            return res.status(201).json({
                message: "User successful created",
                success: true,
                email: savedUser.email,
                token
            })

        }
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
        console.log('Error occurred in signup controller', error);
    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "All fields required" });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: "Invalid Credentials" });
        }

        const passwordCorrect = await comparePassword(password, user.password);
        if (!passwordCorrect) {
            return res.status(401).json({ message: "Invalid Credentials" });
        }

        const token = generateToken(res, user._id);

        res.status(200).json({
            message: "Login successful",
            success: true,
            email: user.email,
            token
        })
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
        console.log('Error occurred in remove product controller', error);
    }
}

export const logout = async (_, res) => {
    try {
        res.cookie("JWT_TOKEN", "", { maxAge: 0 });
        res.status(200).json({ message: "User successful logged out", success: true })
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
        console.log('Error occurred in remove product controller', error);
    }
}

//export const updateProfile = async (req, res) => {
//    try {
//        const { newemail, newpassword, newtelephone, newNationalId, } = req.body;
//
//        const userId = user;
//
//        const updatedUser = User.findByIdAndUpdate({});
//    } catch (error) {
//        console.log(error.message);
//
//    }
//}