// import mongoose
import mongoose from "mongoose";


// Modeling=>How data is stored
const blogSchema= new mongoose.Schema(
  {
    title:{type:String,required:true},
    snippet:{type:String,required:true},
    body:{type:String,required:true},
  },
  {timestamps:true}  
)

// Create the collection/tables

const Blog=mongoose.model("blog",blogSchema)
// export the model
export default Blog
