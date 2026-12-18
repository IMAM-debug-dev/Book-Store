import express from "express"
import { authUser } from "../middleware/auth.middlewear.js";
import { Allfavour, GOFavourite, Reomvefavour } from "../controller/Favourite.controller.js";


const router = express.Router()


router.put("/add-to-book/:bookid" , authUser, GOFavourite )
router.delete("/remove-to-book/:bookid" , authUser, Reomvefavour )

router.get("/getallfav" , authUser , Allfavour )

export default router;