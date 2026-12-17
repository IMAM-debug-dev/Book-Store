import express from "express"
import { authUser } from "../middleware/auth.middlewear.js";
import { GOFavourite } from "../controller/Favourite.controller.js";


const router = express.Router()


router.put("add-to-book" , authUser, GOFavourite )

export default router;