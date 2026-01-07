import { Router } from "express"
import { getAllUsers, signUp, signIn, getProfile, searchUsers, updateUser, deleteUser } from "./user.service.js"


const userRouter= Router()

// ===============> Get All Users <================

userRouter.get("/users", getAllUsers)

// ===============> sign up <================
userRouter.post("/users/signup",signUp)

// ===============> sign in <================
userRouter.post("/users/signin",signIn)

// ===============> get profile<================
userRouter.get("/users/:id/profile", getProfile)

// ===============> search users<================
userRouter.get("/users/search", searchUsers)

// ===============> ubdate user <================
userRouter.patch("/users/update/:id",updateUser)

// ===============> delete user <================
userRouter.delete("/users/delete/:id", deleteUser)

export default userRouter