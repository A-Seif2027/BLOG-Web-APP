import mysql2 from "mysql2";


export const connection = mysql2.createConnection({
    "host": "localhost",
    "user": "root",
    "password": "",
    "database": "blogapp"
})

const checkConnection= ()=>{
    connection.connect((err) => {
        if (err) {
            console.log("DB connection failed 😡");

        }
        else {
            console.log("DB is connected ✌️");
        }
    })

}

export default checkConnection