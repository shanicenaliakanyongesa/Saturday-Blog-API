// routing
import { createBlog, DeleteBlog, fetchBlogs, FetchOneBlog, UpdateBlog } from "../controllers/blogController.js";
import express from "express";



const router=express.Router()

// routing
router.post("/", createBlog)
router.get("/", fetchBlogs)
router.get("/:id", FetchOneBlog)
router.delete("/:id", DeleteBlog)
router.put("/:id", UpdateBlog)



export default router
 