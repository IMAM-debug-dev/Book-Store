import Book from "../models/book.model.js"
import User from "../models/user.model.js";



export const Userbook = async (req, res) => {
    try {
        const { id } = req.headers;

        const user = await User.findById(id);

        if (!user || user.role !== "Admin") {
            return res.status(403).json({
                success: false,
                message: "Only admin can add this book"
            });
        }

        const book = await Book.create({
            uri: req.body.uri,
            title: req.body.title,
            author: req.body.author,
            price: req.body.price,
            description: req.body.description,
            language: req.body.language
        });

        return res.status(201).json({
            success: true,
            message: "Book added successfully",
            book
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


export const UpdateBook = async (req, res) => {
    try {
        const { id } = req.headers;
        const { bookid } = req.params;

        console.log(bookid)

        const user = await User.findById(id);

        if (!user || user.role !== "Admin") {
            return res.status(403).json({
                success: false,
                message: "Only admin can update this book"
            });
        }

        const book = await Book.findByIdAndUpdate(
            bookid,
            {
                $set: req.body
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Book updated successfully",
            book
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const DeleteBook = async ( req, res) => {
    try {
        const { bookid } = req.params;

        await Book.findByIdAndDelete(bookid);

        res.status(200).json({
            message:"Book are deleted"
        })
    } catch (error) {
        res.status(500).json({
            message:"internal server error"
        })
    }
}

export const GetAllBooks = async (req, res) => {
    try {
        const books = await Book.find().sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            totalBooks: books.length,
            books
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


export const GetSingle = async( req , res) => {
    try {
        const { bookid } = req.params;

        const book = await Book.findById(bookid);

        if(!book){
            return res.status(404).json({
                success:false,
                message:"Book are not found "
            })
        }


        return res.status(200).json({
            success: true,
            message: "book found sucessfully",
            book
        })
     } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
