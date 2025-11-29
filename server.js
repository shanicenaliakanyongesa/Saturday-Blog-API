import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import blogRoutes from './routes/blogRoutes.js'

// create a server
const app = express();

dotenv.config();

// json=>key value pair
app.use(express.json())



// inject routes
app.use("/api/blogs", blogRoutes)

// testing
app.get("/trial", (req, res) => {
  res.send("<p>Hello world</p>");
});


// configure/connect our db
const db = process.env.MONGO_URI;

// connection
async function connectingtodb() {
  try {
    await mongoose.connect(db);
    console.log("Db connected Succesfully!");

    // make the server litsen for requests
    app.listen(2000, () => {
      console.log("Server Litsening at port http://localhost:2000");
    });

  } catch (error) {
    console.log(error);
  }
}

connectingtodb()
