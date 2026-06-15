import dotenv from 'dotenv';
dotenv.config();
import mysql from 'mysql2/promise';
const { DB_HOST, DB_NAME, DB_USER, DB_PASSWORD } = process.env;
if (!DB_HOST || !DB_NAME || !DB_USER || !DB_PASSWORD) {
    throw new Error("Some is empty");
}
const mysqlconnection = mysql.createPool({
    host: DB_HOST,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME
});
export default mysqlconnection;
//# sourceMappingURL=db.js.map