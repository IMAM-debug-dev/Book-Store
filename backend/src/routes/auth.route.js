import express from "express";
import { GetProfile, UserLogin, Userregister } from "../controller/auth.controller.js";
import { authUser } from "../middleware/auth.middlewear.js";
import { DeleteBook, GetAllBooks, GetSingle, UpdateBook, Userbook } from "../controller/book.controller.js";

const router = express.Router();

router.post("/register" , Userregister )
router.post("/login" , UserLogin)

//
router.put("/get-me" , authUser, GetProfile)

router.post("/add-book" , authUser , Userbook )
router.put("/update/:bookid" , authUser , UpdateBook )
router.delete("/delete/:bookid" , authUser , DeleteBook )

router.get("/getall" , GetAllBooks);
router.get("getsingle" , GetSingle )


export default router;