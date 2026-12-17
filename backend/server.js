import dotenv from "dotenv";
import app from "./src/app.js";
import connectDB from "./src/config/db.js";

dotenv.config();

const PORT = process.env.PORT || 4000;

const startServer = async ()=> {
    try {
        await connectDB();

        app.listen(PORT, () => {
    console.log(`Server is connected on port number ${PORT}`);
});
    } catch (error) {
        console.log("Server failed to start:", error.message);
        process.exit(1);
    }
}

startServer();