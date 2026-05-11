import Product from "../models/Product.js";
import clouinary from "../lib/cloudinary.js"

export const addProduct = async (req, res) => {

    const { name, image, category, status } = req.body;

    if (!name || !category || !status) {
        return res.status(400).json({ message: "All fields are required!" });
    }

    try {

        let picture = null;

        if (image) {
            const uploadPic = await clouinary.uploader.upload(image);
            const picture = uploadPic.secure_url;
        }

        const newProduct = new Product({
            name,
            image: picture,
            category,
            status
        })

        const savedProduct = await newProduct.save();

        res.status(201).json({
            message: "Product sucessfully added",
            sucess: true,
            savedProduct
        });


    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
        console.log('Error occurred in add product controller: ', error);
    }
}


export const removeProduct = async (req, res) => {
    try {
        const { productId } = req.params;

        if (!productId) {
            return res.status(400).json({ message: "Product Id required!" });
        }

        const productFound = await Product.findById(productId);
        if (!productFound) {
            return res.status(404).json({ message: "Product not found" });
        }

        const deleted = await Product.deleteOne(productId);
        res.status(200).json({ message: "Product deleted sucessfully", deleted })

    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" });
        console.log('Error occurred in remove product controller: ', error);
    }
}


//export const updateProduct = async (req, res) => {
//    try {
//
//    } catch (error) {
//
//    }
//}

export const getAllProduct = async (_, res) => {
    try {
        const products = await Product.find({});
        res.status(200).json({
            message: "All products",
            products
        });
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
        console.log("Error occurred in get all product controller: ", error);
    }
}


export const getProduct = async (req, res) => {
    try {
        const { productId } = req.params;

        if (!productId) {
            return res.status(400).json({ message: "Product Id required" });
        }

        const product = await Product.findById({ productId });
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json({ message: "product: ", product });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" });
        console.log("Error occurred in get product controller: ", error);
    }
}