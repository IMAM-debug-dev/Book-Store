import User from "../models/user.model.js"
import Order from "../models/order.model.js";

export const Orderplace = async (req, res) => {
    try {
        const { id } = req.headers;
        const { order } = req.body;

        for (const orderData of order) {

            const newOrder = new Order({
                user: id,
                book: orderData._id
            });

            const orderDataFromDb = await newOrder.save();

            // Saving Order in User model
            await User.findByIdAndUpdate(id, {
                $push: {
                    orders: orderDataFromDb._id
                }
            });

            // Clearing Cart
            await User.findByIdAndUpdate(id, {
                $pull: {
                    cart: orderData._id
                }
            });
        }

        return res.status(200).json({
            status: "Success",
            message: "Order Placed Successfully"
        });

    } catch (error) {
        return res.status(500).json({
            status: "Error",
            message: error.message
        });
    }
};




export const GetAllOrder = async (req, res) => {
    try {
        const { id } = req.headers;

        const userData = await User.findById(id)
            .populate({
                path: "orders",
                populate: {
                    path: "Book"
                }
            });

        if (!userData) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: userData.orders
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


export const GetAllOrders = async (req, res) => {
    try {

        const orders = await Order.find()
            .populate("User")
            .populate("Book");

        return res.status(200).json({
            success: true,
            data: orders
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};




