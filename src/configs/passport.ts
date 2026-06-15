import passport from "passport";
import type { Request } from "express";
import {Strategy as JwtStrategy} from "passport-jwt";
import dotenv from 'dotenv'
dotenv.config();

const cookieExtractor=(req:Request)=>{
    let token=null;
    if(req && req.cookies){
        token=req.cookies.token;
    }
    return token;
}

const opts={
    jwtFromRequest:cookieExtractor,
    secretOrKey:process.env.SECRET_KEY!
}


passport.use(new JwtStrategy(opts,(payload,done)=>{
    try{
        if(payload){
            return done(null,payload);
        }else{
            return done(null,false);
        }
    }catch(error){
        return done(error,false,{message:'Token invalid!'});
    }
   
}));