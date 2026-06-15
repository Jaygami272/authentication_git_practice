import { Router } from "express";
import type { NextFunction, Request, Response } from "express";
import { UserController } from "../controllers/usercontroller.js";
import { validation_rule } from "../validationrules/loginrules.js";
import { forgotpassword_email_validate } from "../validationrules/loginrules.js";
import { forgotpassword_password_validate } from "../validationrules/loginrules.js";
import { registervalidation_rule } from "../validationrules/registerrules.js";
import { validation } from "../middlewares/validationmiddleware.js";
import { CaptchaService } from "../services/captchaservice.js";
import { captchacheck } from '../middlewares/captchamiddleware.js';
import { changepasswordmiddl } from "../middlewares/authentication.js";
import passport from 'passport';
import { Usermodel } from "../models/usermodel.js";
declare module "express-session" {
        interface SessionData {
                captcha?: {
                        value: string,
                        expireat: number
                };

                salt?: {
                        value: string,
                        expireat: number
                }
        }
}

const router = Router();
const usercontroller = new UserController();
const captchaservise = new CaptchaService();


//This route for display register form
router.get('/register', (req: Request, res: Response) => {
        const captcha = captchaservise.generatecaptcha(req);
        res.render("register", { captcha: captcha });
});


//This route for insert register form details in DB 
router.post('/insertuser', captchacheck, registervalidation_rule, validation, usercontroller.registeruser);


//This route for display login form 
router.get('/', (req: Request, res: Response) => {
        const token = req.cookies.token;
        if (token) {
                res.redirect('/api');
        }
        if (!token) {
                const captcha = captchaservise.generatecaptcha(req);
                res.render('login', { captcha: captcha });
        }
});


//This route for after successfull logine what to do
router.post("/login", captchacheck, validation_rule, validation, usercontroller.loginuser);

//This route for display forgot page with only email
router.get('/forgot', (req: Request, res: Response) => {
        const captcha = captchaservise.generatecaptcha(req);
        res.render("forgot", { captcha });
});


//This route for after successfully match email and generate link
router.post('/forgotpassword', forgotpassword_email_validate, validation, captchacheck, usercontroller.forgotpassword);


//This route for display link
router.get('/linkpage', changepasswordmiddl, (req: Request, res: Response) => {
        res.render('linkpage');
});


//This route for dispaly reset password page with password only after click on link
router.get('/enterpassword', changepasswordmiddl, (req: Request, res: Response) => {
        const captcha = captchaservise.generatecaptcha(req);
        res.render('passwordpage', { captcha });
});


//This route for update password in DB
router.put('/updatepassword', forgotpassword_password_validate, validation, captchacheck, changepasswordmiddl, usercontroller.updatepassword);


//This route for Display Home page after Successfully login 
router.get('/api', (req: Request, res: Response, next: NextFunction) => {
        passport.authenticate("jwt", { session: false }, (err: Error | null, user: any, info: any) => {
                if (!user) {
                        console.log(info);
                        const errormessage = info?.message === "jwt expire" ? "Token Expire" : "Unauthorized access";
                        return  res.status(401).redirect('/');
                }
                req.user = user.user_role;
                next();




        })(req, res, next)
}, (req: Request, res: Response) => {

        res.render('homepage', { role_id: req.user });


});


//This route for Logout current session
router.get('/logout', (req: Request, res: Response) => {
        res.clearCookie("token");
        res.redirect("/");
});

router.get('/getuser', (req: Request, res: Response, next: NextFunction) => {
        passport.authenticate("jwt", { session: false }, (err: Error | null, user: any, info: any) => {
                if (!user) {
                        const errormessage = info?.message === "jwt expire" ? "Token Expire" : "Unauthorized access";
                        return res.status(401).json({ message: errormessage });
                }
                if (user.user_role == 1) {
                        next();
                } else {
                        res.redirect('/api');
                }

        })(req, res, next)
}, usercontroller.getuserdata);

router.get('/getlogs', (req: Request, res: Response, next: NextFunction) => {
        passport.authenticate("jwt", { session: false }, (err: Error | null, user: any, info: any) => {
                if (!user) {
                        const errormessage = info?.message === "jwt expire" ? "Token Expire" : "Unauthorized access";
                        return res.status(401).json({ message: errormessage });
                }
                if (user.user_role == 1) {
                        next();
                } else {
                        return res.redirect('/api');
                }

        })(req, res, next)
}, usercontroller.getall_logs);
export default router;
