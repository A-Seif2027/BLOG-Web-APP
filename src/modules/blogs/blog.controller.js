import { Router } from "express"
import { addBlogs, getUserBlogs, updateBlog } from "./blog.service.js"


const blogRouter= Router() 

// ===============> add blogs <================
blogRouter.post("/blogs/add", addBlogs)

// ===============> get users blogs <================
blogRouter.get("/blogs/user/:id", getUserBlogs)

// ===============> update blog <================
blogRouter.put("/blogs/update", updateBlog)


export default blogRouter