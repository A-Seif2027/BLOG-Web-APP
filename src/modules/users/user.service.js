import { connection } from "../../DB/connection.js" 


export const getAllUsers =  (req, res) => {
    const selectById = `select * from users where user_id=?`
    const selectAllUsers = `select * from users`
    if (!req.query.id) {
        connection.execute(selectAllUsers, (err, result) => {
            if (err) {
                return res.status(400).json({ error: err })
            }
            return res.json({ message: `done`, result })
        })
        return;
    }
    connection.execute(selectById, [req.query.id], (err, result) => {
        if (err) {
            return res.status(400).json({ error: err })
        }
        if (result.length == 0) {
            return res.status(400).json({ message: "user not found" })
        }
        return res.json({ message: `done`, result })
    })

}

export const signUp = (req, res) => {
    const { fname, lname, email, password, gender, DateOfBarth } = req.body
    const find = "select user_email from users where user_email=?"
    connection.execute(find, [email], (err, result) => {
        if (err) {
            return res.status(400).json({ error: err })
        }
        if (result.length != 0) {
            return res.status(409).json({ message: "email already exist" })
        }
        const insert = "insert into users (user_fname, user_lname, user_email,user_password, user_DateOfBarth,user_Gender) values(?,?,?,?,?,?)"
        connection.execute(insert, [fname, lname, email, password, DateOfBarth, gender], (err, result) => {
            if (err) {
                return res.status(400).json({ error: err })
            }
            return res.status(201).json({ message: "Done" })
        })
    })

}

export const signIn = (req, res) => {
    const { email, password } = req.body
    const find = `select user_fname, user_lname, user_email, user_password from users where user_email=? and user_password=?`
    connection.execute(find, [email, password], (err, result) => {

        if (err) {
            return res.status(400).json({ error: err })
        }
        if (result.length == 0) {
            return res.status(400).json({ message: "email or password is wrong" })
        }
        const { user_fname, user_lname } = result[0]
        return res.status(200).json({ message: `hello ${user_fname} ${user_lname} ` })
    })
}

export const getProfile = (req, res) => {
    const { id } = req.params
    const select = `select  user_email, user_gender, convert(datediff(now(),user_DateOfBarth)/365.5,int) as age, CONCAT(user_fname ," ",user_lname) as fullname from users where user_id= ?`
    connection.execute(select, [id], (err, result) => {
        if (err) {
            return res.status(400).json({ error: err })
        }
        if (result.length == 0) {
            return res.status(400).json({ message: "user not exist" })
        }
        return res.status(200).json({ message: "Done", user: result[0] })
    })
}

export const searchUsers = (req, res) => {
    const select = `select * from users where user_fname like ? or user_lname like ?`
    connection.execute(select, [req.query.name + "%", req.query.name + "%"], (err, result) => {
        if (err) {
            return res.status(400).json({ error: err })
        }
        if (result.length == 0) {
            return res.status(400).json({ message: "user not found" })
        }
        return res.status(200).json({ message: "Done", user: result[0] })
    })
}

export const updateUser = (req, res) => {
    const { fname, lname } = req.body
    const { id } = req.params
    const update = ` update users set user_fname=?,user_lname=? where user_id=? `
    connection.execute(update, [fname, lname, id], (err, result) => {
        if (err) {
            return res.status(400).json({ error: err })
        }
        if (result.affectedRows == 0) {
            return res.status(400).json({ message: "user id not found" })
        }
        return res.status(200).json({ message: `Hello MR. ${fname} ${lname}` })
    })
}

export const deleteUser = (req, res) => {
    const { id } = req.params
    const update = ` delete from users where user_id=? `
    connection.execute(update, [id], (err, result) => {
        if (err) {
            return res.status(400).json({ error: err })
        }
        if (result.affectedRows == 0) {
            return res.status(409).json({ message: "user not exist" })
        } 
        return res.status(200).json({ message: "Done" })
    })
}

