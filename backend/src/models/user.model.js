import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username:{
        type: String,
        required: true,
        unique: true
    },
    email:{
        type: String,
        required: true,
        unique: true
    },
    password:{
        type: String,
        required: true
    },
    address:{
        type: String,
        requried: true
    },
    avater:{
        type: String,
        default: "https://cdn-icons-png.flaticon.com/512/149/149071.png"
    },
    role:{
        type:String,
        default: "User",
        enum:["User" , "Admin"]
    },
    favouritse:[{
        type: mongoose.Types.ObjectId,
        ref:"books"
    }],
    card:[{
        type: mongoose.Types.ObjectId,
        ref:"Books"
    }],
    orders:[
        {
            type: mongoose.Types.ObjectId,
            ref: "Order"
        }
    ]
}, {
    timestamps: true
});

const User = mongoose.model("User" , userSchema );
export default User;
