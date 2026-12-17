import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import Authrouter from "./routes/auth.route.js";
import Favourite from "./routes/favarite.route.js"

dotenv.config();

const app = express();

// Middleware
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());



app.use("/api/v1" , Authrouter )
app.use("/api/favarite" , Favourite)



export default app;