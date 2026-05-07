import Rental from '../models/Rental.js';

export const addRent = async (req, res) => {
    try {

        const { product, borrower, startDate, endDate, price } = req.body;

        if (!product || !borrower || !startDate || !endDate || !price) {
            return res.status(400).json({ message: "All fields are required!" });
        }

        const newRental = new Rental({
            product,
            borrower,
            startDate,
            endDate,
            price,
            status: "pending",
        });

        const savedRental = await newRental.save();

        res.status(201).json({
            message: "Rental added successfully",
            success: true,
            rental: savedRental,
        });

    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
        console.log('Error occurred in add rent controller: ', error);
    }
}

export const removeRent = async (req, res) => {
    try {
        const { rentId } = req.params;

        if (!rentId) {
            return res.status(400).json({ message: "Rent Id required!" });
        }

        const deletedRent = await Product.findByIdAndDelete(rentId);
        if (!(Rental.findOne({ rentId }))) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json({ message: "Product deleted sucessfully", deletedRent })

    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" });
        console.log('Error occurred in remove rent controller: ', error);
    }
}

export const getAllRents = async (_, res) => {
    try {
        const rents = await Rental.find({});
        res.status(200).json(rents);
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" });
        console.log('Error occurred in get all rents controller: ', error);
    }
};

export const getRent = async (req, res) => {
    try {
        const { rentId } = req.params;

        if (!rentId) {
            return res.status(400).json({ message: "Rent id is required!" });
        }

        const foundRent = await Rental.findById(rentId);
        if (!foundRent) {
            return res.status(404).json({ message: "Rent not found" })
        }

        res.status(200).json({ foundRent });
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
        console.log('Error occurred in get rent controller: ', error);
    }
}

