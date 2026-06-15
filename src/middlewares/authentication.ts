import type {Request,Response,NextFunction, json } from "express";
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

export const authmiddlware=(req:Request,res:Response,next:NextFunction)=>{
        const token=req.cookies.token;
        if(!token){
             return res.status(401).json({message:"token expire.."});
        }
        
        try{
            jwt.verify(token,process.env.SECRET_KEY!,(err:any)=>{
                if(err){
                  return  res.status(401).json({message:"Unautorized Access.."});
                }else{
                     next();
                }
            });
           
        }catch(e){
            throw e;
        }
}

export const changepasswordmiddl=async (req:Request,res:Response,next:NextFunction)=>{
                if(!req.session.salt){
                return res.redirect("/forgot");
                }else if(req.session.salt.expireat < Date.now()){
                    return res.redirect("/forgot");
                }
                req.user=req.session.salt.value.substring(29);
                next(); 
}
