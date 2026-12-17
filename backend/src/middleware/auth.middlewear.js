
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const authUser = async (req, res, next) => {
    try {
        // Get token from cookie or request header
        const token =
            req.cookies?.token ||
            req.headers.authorization?.split(" ")[1];

        // Check token exists
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized: Token not found"
            });
        }

        // Verify token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Find user
        const user = await User.findById(decoded.id)
            .select("-password");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User not found"
            });
        }

        req.user = user;

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }
};

