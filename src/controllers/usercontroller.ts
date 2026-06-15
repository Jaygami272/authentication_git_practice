import dotenv from 'dotenv'
dotenv.config();
import type { Request, Response } from "express"
import { Usermodel } from "../models/usermodel.js"
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { loginlimit } from '../configs/loginlimiter.js';
import {FileServise} from '../services/filehandleservise.js';
const { SECRET_KEY } = process.env;

export class UserController {
    usermodel = new Usermodel();
    fileservice=new FileServise();
    //This function for register User
    registeruser = async (req: Request, res: Response) => {
        try {
            const email = { email: req.body.email };
            const readresult = await this.usermodel.getuser(email);

            if (readresult) {
                if (readresult.length > 0) {

                    return res.status(400).json({ message: "Email already exist." });
                } else {
                    const response = await this.usermodel.adduser(req.body);
                    return res.status(200).json({ success: true });
                }
            }

        } catch (e) {
            throw e;
        }


    }

    //This function for Login User
    loginuser = async (req: Request, res: Response) => {
        
        try {
           const {email,password} = req.body;
           const ipadd=req.ip;
           const combinekey=`${email}_${ipadd}`;

           await loginlimit.consume(combinekey);
            const result = await this.usermodel.getuser(req.body);

            if (result.length === 0) {
                res.status(401).json({ success: false, message: "User not exist" });
            }
            const user = result[0];
           
            if (!user) {
                res.status(401).json({ success: false, message: "Unautorized User.." });
                throw new Error("User not exist..");
            }
            const ismatch = await bcrypt.compare(req.body.password, user.user_password);

            if (!ismatch) {
                res.status(401).json({ message: "Invalid username and password" });
                throw new Error("Invalid Username and Password..");
            }

            const token = jwt.sign({ userId: user.user_id, user_email: user.user_email,user_role:user.role_id }, SECRET_KEY!, { expiresIn: '6d' });
            if (req.body.rememberme == 'on') {
                res.cookie("token", token, {
                    httpOnly: true,
                    secure: false,
                    sameSite: "strict",
                    maxAge: 60 * 60 * 24 * 1000
                });
            } else {
                res.cookie("token", token, {
                    httpOnly: true,
                    secure: false,
                    sameSite: "strict",
                });
            }
            res.status(200).json({ success: true, message: "Login successfully.." });

        } catch (e:any) {
            if(e.msBeforeNext!==undefined){
                const second=Math.round(e.msBeforeNext/1000)||1;
                return res.status(429).json({error:"Try after ..",retryAfter:second});
            }
            throw e;
        }

    }

    //This function for generate link
    forgotpassword = async (req: Request, res: Response) => {

        const email = { email: req.body.email };
        const result = await this.usermodel.getuser(email);

        if (result[0]) {
            if (result[0].user_email === req.body.email) {
                const salt = await bcrypt.genSalt(10);
                req.session.salt = {
                    value: salt + result[0].user_email,
                    expireat: Date.now()+10000
                }
                return res.status(200).json({ message: "email is valid.." });

                // //here write update password logic
                // res.render('linkpage');
            }
        } else {
            return res.status(400).json({ message: "email is not exist.." });
        }
    }

    //This function for Update password of User in DB
    updatepassword = async (req: Request, res: Response) => {
        if (req.user) {
            const email = req.user as string;
            const retrivedata = await this.usermodel.getuser({ email });
            if (retrivedata[0]) {
                const ismatch = await bcrypt.compare(req.body.password, retrivedata[0].user_password);
                if (ismatch) {
                    return res.status(400).json({ message: "please try different password.." });
                } else {
                    const result = await this.usermodel.updatepassword({ email: email, password: req.body.password });
                    if (result) {
                        req.session.destroy(()=>{
                            res.clearCookie('connect.sid');
                             return   res.status(200).json({message:"password update successfully.."});
                        });
                    
                    }
                }
            }

        }
    }

     getuserdata=async (req:Request,res:Response)=>{
            const result=await this.usermodel.fetchalluser();
            return res.status(200).json({result});
    }

    getall_logs=async(req:Request,res:Response)=>{
        try{
             const data=await this.fileservice.readfile();
             return res.status(200).json({logdata:data});
        }catch(e){
            throw e;
        }
           
            
    }

}