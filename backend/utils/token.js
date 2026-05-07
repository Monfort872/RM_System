import jwt from "jsonwebtoken";
import { ENV } from "../src/lib/env.js"

const { JWT_SECRET, JWT_EXPIRES, NODE_ENV } = ENV;

export const generateToken = (res, userId) => {

    if (!JWT_EXPIRES || !JWT_SECRET) {
        throw new Error("JWT _SECRET or _EXPIRES is not set in backend");
    }

    const token = jwt.sign({ userId }, JWT_SECRET, {
        expiresIn: JWT_EXPIRES,
    });

    res.cookie("JWT_TOKEN", token, {
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        sameSite: "strict",
        secure: NODE_ENV == "development" ? false : true,
    })

};