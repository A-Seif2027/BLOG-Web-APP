import checkConnection from "./DB/connection.js";
import userRouter from "./modules/users/user.controller.js"
import blodRouter from "./modules/blogs/blog.controller.js"
const bootstrap= (app,express)=>{

    checkConnection()

    app.use(express.json())    
    app.use(userRouter)
    app.use(blodRouter)

    // ===============> add blog <================

}

export default bootstrap