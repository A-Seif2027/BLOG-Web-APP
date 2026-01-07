import userModel from "../DB/models/user.model.js"
import jwt from "jsonwebtoken"


export const authentication = async (req, res, next) => {
    try {
        const { authorization } = req.headers

        if (!authorization) {
            return res.status(404).json({ message: "token  not exist" })
        }

        const [prefix, token] = authorization.split(" ") || []

        if (!prefix || !token) {
            return res.status(404).json({ message: "token  not exist" })
        } 

        let signeture = ""
        if (prefix == "bearer") {
            signeture = process.env.MembersSgneture
        }
        else if (prefix == "admin") {
            signeture = process.env.AdminSigneture
        }
        else return res.status(404).json({ message: "invalied prefix" })


        const decoded = jwt.verify(token, signeture)

        const user = await userModel.findById(decoded.id).lean()
        if (!user) {
            return res.status(404).json({ message: "user not exist" })
        }
        req.user = user
        return next()

    } catch (error) {
        return res.status(404).json({ message: "error 404", error: error.message })
    }

}