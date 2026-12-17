import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    user:{
        type: mongoose.Types.ObjectId,
        ref:"User"
    },
    book:{
        type:String,
        ref:"Books"
    },
    status:{
        type:String,
        default:"Order placed",
        enum:["Order placed" , "out of delevary" , "delevary" , "canceled"]
    }
}, {
    timestamps: true
});

const Order = mongoose.model("Order" , orderSchema)

export default Order;