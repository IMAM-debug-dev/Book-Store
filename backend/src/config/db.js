import mongoose from "mongoose";

const connectDB = async  ()=> {
    try {
        mongoose.connect(process.env.MONGO_URI);

        console.log("mongodb connected sucessfully")
    } catch (error) {
        console.log("mongoDB connected failed")
    }
}

export default connectDB;