import bcrypt from 'bcryptjs';
import db from '../configs/db.js';
import { body } from 'express-validator';
export class Usermodel {
    //This DB_function for add user in DB
    adduser = async (body) => {
        try {
            const hashpassword = await bcrypt.hash(body.password, 10);
            const [result] = await db.query(`insert into users(first_name,last_name,user_email,user_password) values ('${body.firstname}','${body.lastname}','${body.email}','${hashpassword}')`);
            return result;
        }
        catch (e) {
            throw e;
        }
    };
    //This function for get user from DB
    getuser = async (body) => {
        try {
            const [result] = await db.query(`Select user_id,user_email,user_password from users where user_email='${body.email}'`);
            return result;
        }
        catch (e) {
            throw e;
        }
    };
    //This function for Update user in DB
    updatepassword = async (body) => {
        try {
            const hashpassword = await bcrypt.hash(body.password, 10);
            const [result] = await db.query("update users set user_password=? where user_email=?", [hashpassword, body.email]);
            return result;
        }
        catch (e) {
            throw e;
        }
    };
}
//# sourceMappingURL=usermodel.js.map