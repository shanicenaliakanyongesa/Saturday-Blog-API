import mongoose from "mongoose";

// create schema
const userSchema=new mongoose.Schema(
  {
     name:{type:String, required:true,trim:true},
     email:{type:String, required:true,trim:true},
     password:{type:String,required:true},
     profilePic:{type:String}  
  } ,
  {timestamps:true}

)

const User=mongoose.model("users", userSchema)
export default User
