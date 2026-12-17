import mongoose from "mongoose";

const BookSchema = new mongoose.Schema({
  uri:{
    type:String,
    required: true
  },
  title:{
    type: String,
    required: true
  },
  author:{
    type: String,
    required: true
  },
  price:{
    type: Number,
    required: true
  },
  description:{
    type: String,
    required: true
  },
  langauge:{
    type: String,
    default:"English"
  }
},{
    timestamps:true
})

const Book = mongoose.model("Book" , BookSchema)
export default Book;