import mysql from "mysql";

const conn = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

const query = (sql, params=[]) => new Promise((resolve, reject) => {
    conn.query(sql, params, (err, res) => {
        if(err) return reject(err);
        resolve(res);
    });
});

conn.connect((e) => {
    if(e) throw e;
});

export { conn, query };