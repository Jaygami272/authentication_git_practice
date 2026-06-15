import type { RowDataPacket, ResultSetHeader } from 'mysql2';
import bcrypt from 'bcryptjs';
import db from '../configs/db.js';
import { body } from 'express-validator';
interface bodydata {
    firstname: string,
    lastname: string,
    email: string,
    password: string
}
export class Usermodel {

    //This DB_function for add user in DB
    adduser = async (body: bodydata):Promise<ResultSetHeader> => {
        try{
      
        const hashpassword = await bcrypt.hash(body.password, 10);
        const [result] = await db.query<ResultSetHeader>(`insert into users(first_name,last_name,user_email,user_password,role_id) values ('${body.firstname}','${body.lastname}','${body.email}','${hashpassword}',${2})`);
        return result;
        }catch(e){
            throw e;
        }
    }

    //This function for get user from DB
    getuser = async (body: { email: string, password?: string }):Promise<RowDataPacket[]> => {
        try {
            const [result] = await db.query<RowDataPacket[]>(`Select user_id,user_email,user_password,role_id from users where user_email='${body.email}'`);
            return result;
        } catch (e) {
            throw e;
        }
    }
    
    //This function for Update user in DB
    updatepassword=async(body:{email:string,password:string}):Promise<ResultSetHeader>=>{
        try{
            const hashpassword=await bcrypt.hash(body.password,10);
            const [result]=await db.query<ResultSetHeader>("update users set user_password=? where user_email=?",[hashpassword,body.email]);
            
            return result;
        }catch(e){
            throw e;
        }
    }

    fetchalluser=async():Promise<RowDataPacket[]>=>{
         try {
            const [result] = await db.query<RowDataPacket[]>(`Select user_id,first_name,last_name,user_email from users`);
            return result;
        } catch (e) {
            throw e;
        }
    }
    
}
