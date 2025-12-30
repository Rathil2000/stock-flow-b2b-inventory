import mysql2 from "mysql2/promise";

export const pool = mysql2.createPool({
    host:"localhost",
    user:"root",
    password:"",
    database:"stockflow",
    waitForConnections: true,
    connectionLimit:10,
    queueLimit:10
})

console.log("Pool is created!");