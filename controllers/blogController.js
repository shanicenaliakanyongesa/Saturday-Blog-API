// import model
import Blog from "../models/blogModel.js";

async function createBlog(req, res) {
  try {
    const blog = await Blog.create(req.body);
    // 201=>Created
    res.status(201).json(blog);
  } catch (error) {
    // 500=>Internal server Error

    res.status(500).json({ message: "Error Creating Blog" });
  }
}

// Fetch Blogs
async function fetchBlogs(req, res) {
  try {
    const blogs = await Blog.find();
    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// fetch one blog
async function FetchOneBlog(req, res) {
  try {
    const blog = await Blog.findById(req.params.id);
    res.status(200).json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// Delete a Blog
async function DeleteBlog(req, res) {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    res.json({ message: "Blog Deleted Succesfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function UpdateBlog(req, res) {
  try {
    const blog= await Blog.findByIdAndUpdate(req.params.id,req.body,
        {new:true, runValidators:true}
    )
    res.json(blog)

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export { createBlog, fetchBlogs, FetchOneBlog, DeleteBlog,UpdateBlog };
