import { connection } from "../../DB/connection.js"


export const addBlogs=(req, res) => {
    const { title, description, user_id } = req.body
    const select = `select user_id from users where user_id=?`
    const insert = `insert into blogs (blog_title,blog_description,user_id) values (?,?,?)`
    connection.execute(select, [user_id], (err, result) => {
        if (err) {
            return res.status(400).json({ error: err })
        }
        if (result.length == 0) {
            return res.status(400).json({ message: "user not found" })
        }
        connection.execute(insert, [title, description, user_id], (err, result) => {
            if (err) {
                return res.status(400).json({ error: err })
            }
            return res.status(200).json({ message: "Done", blog: result[0] })
        })
    })
}

export const getUserBlogs = (req, res) => {
    const { id } = req.params
    const select = `select user_id from users where user_id=?`
    const usersBlogs = `SELECT concat(users.user_fname," ",users.user_lname)  AS fullname, blogs.blog_id, blogs.blog_title, blogs.blog_description from 
    users INNER JOIN blogs ON
    users.user_id=blogs.user_id where
    users.user_id=?`
    connection.execute(select, [id], (err, result) => {
        if (err) {
            return res.status(400).json({ error: err })
        }
        if (result.length == 0) {
            return res.status(400).json({ message: "user not exist" })
        }
        connection.execute(usersBlogs, [id], (err, result) => {
            if (err) {
                return res.status(400).json({ error: err })
            }
            if (result.length == 0) {
                return res.status(400).json({ message: "user don't have blogs" })
            }
            // console.log(req.get('User-Agent'))
            return res.status(200).json({ message: "Done", result })
        })
    })
}

export const updateBlog = (req, res) => {

    const { userid, blogid } = req.query
    const { title, description } = req.body
    const selectuserid = `select user_id from users where user_id=?`
    const updateblog = `update blogs set blog_title=?,blog_description=? where blog_id=?`
    const usersBlogs = `SELECT users.user_id from users INNER JOIN blogs ON users.user_id=blogs.user_id where users.user_id=?`

    connection.execute(selectuserid, [userid], (err, result) => {
        if (err) {
            return res.status(400).json({ error: err, seif })
        }
        if (result.length == 0) {
            return res.status(400).json({ message: "user not exist" })
        }
        connection.execute(usersBlogs, [userid], (err, result) => {
            if (err) {
                return res.status(400).json({ error: err })
            }
            if (result.length == 0) {
                return res.status(400).json({ message: "user don't have blogs" })
            }
            connection.execute(updateblog, [title, description, blogid], (err, result) => {
                if (err) {
                    return res.status(400).json({ error: err })
                }
                if (result.affectedRows == 0) {
                    return res.status(400).json({ message: "blog is not found check blog id" })
                } return res.status(200).json({ message: "done", result })
            })
        })
    })

}