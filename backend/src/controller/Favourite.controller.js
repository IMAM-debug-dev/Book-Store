import User from "../models/user.model.js";


export const GOFavourite = async (req, res) => {
    try {
        const { bookid, id } = req.headers;

        // Check required fields
        if (!bookid || !id) {
            return res.status(400).json({
                success: false,
                message: "Book ID and User ID are required"
            });
        }

        // Find user
        const userData = await User.findById(id);

        if (!userData) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Check if book is already favourite
        const isFavourite = userData.favouritse.includes(bookid);

        if (isFavourite) {
            return res.status(200).json({
                success: false,
                message: "Book is already in favourite list"
            });
        }

        // Add book to favourite list
        await User.findByIdAndUpdate(id, {
            $push: { favouritse: bookid }
        });

        return res.status(200).json({
            success: true,
            message: "Book added successfully"
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};


export const Reomvefavour = async (req, res) => {
    try {
        const { bookid, id } = req.headers;

        // Check required fields
        if (!bookid || !id) {
            return res.status(400).json({
                success: false,
                message: "Book ID and User ID are required"
            });
        }

        // Find user
        const userData = await User.findById(id);

        if (!userData) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Check favourite
        const isFavourite = userData.favouritse.includes(bookid);

        if (!isFavourite) {
            return res.status(404).json({
                success: false,
                message: "Book is not in favourite list"
            });
        }

        // Remove from favourite
        await User.findByIdAndUpdate(id, {
            $pull: { favouritse: bookid }
        });

        return res.status(200).json({
            success: true,
            message: "Book removed from favourite successfully"
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};


export const Allfavour = async (req, res) => {
    try {
        const { id } = req.headers;

        // Check user ID
        if (!id) {
            return res.status(400).json({
                success: false,
                message: "User ID is required"
            });
        }

        // Find user and populate favourite books
        const userData = await User.findById(id)
            .populate("favouritse");

        if (!userData) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const favaritebooks = userData.favouritse;

        return res.status(200).json({
            success: true,
            data: favaritebooks
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};



export const Addcard = async (req, res) => {
    try {
        const { bookid, id } = req.headers;

        const userData = await User.findById(id);

        if (!userData) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const isbookCard = userData.card.includes(bookid);

        if (isbookCard) {
            return res.status(200).json({
                success: false,
                message: "Book is already in Cart"
            });
        }

        await User.findByIdAndUpdate(id, {
            $push: { card: bookid }
        });

        return res.status(200).json({
            success: true,
            message: "Book added to Cart successfully"
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        });
    }
};


export const ReomveCard = async( rea ,res ) => {
    try {
        const { id } = req.headers;
        const {bookid } = req.params;

        await User.findByIdAndUpdate(id , {
            $pull: {card:bookid}
        })
        res.status(400).json({
            message:"this book is remove the card"
        })

        
    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        });
    }
};

export const GetUsercard = async (req, res) => {
    try {
        const { id } = req.headers;

        const userData = await User.findById(id).populate("card");

        if (!userData) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const card = userData.card.reverse();

        res.status(200).json({
            success: true,
            data: card
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        });
    }
};


