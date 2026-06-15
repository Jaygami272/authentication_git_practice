import { Router } from "express";
import { authmiddlware } from "../middlewares/authentication.js";
import { UserController } from "../controllers/usercontroller.js";
import { validation_rule } from "../validationrules/loginrules.js";
import { validation } from "../middlewares/validationmiddleware.js";
import { CaptchaService } from "../services/captchaservice.js";
import { captchacheck } from '../middlewares/captchamiddleware.js';
import { changepasswordmiddl } from "../middlewares/authentication.js";
import passport from 'passport';
const router = Router();
const usercontroller = new UserController();
const captchaservise = new CaptchaService();
//This route for display register form
router.get('/register', (req, res) => {
    const captcha = captchaservise.generatecaptcha(req);
    res.render("register", { captcha: captcha });
});
//This route for insert register form details in DB 
router.post('/insertuser', captchacheck, usercontroller.registeruser);
//This route for display login form 
router.get('/', (req, res) => {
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
router.get('/forgot', (req, res) => {
    const captcha = captchaservise.generatecaptcha(req);
    res.render("forgot", { captcha });
});
//This route for after successfully match email and generate link
router.post('/forgotpassword', captchacheck, usercontroller.forgotpassword);
//This route for display link
router.get('/linkpage', changepasswordmiddl, (req, res) => {
    res.render('linkpage');
});
//This route for dispaly reset password page with password only after click on link
router.get('/enterpassword', changepasswordmiddl, (req, res) => {
    const captcha = captchaservise.generatecaptcha(req);
    res.render('passwordpage', { captcha });
});
//This route for update password in DB
router.put('/updatepassword', captchacheck, changepasswordmiddl, usercontroller.updatepassword);
//This route for Display Home page after Successfully login 
router.get('/api', passport.authenticate("jwt", { session: false }), (req, res) => {
    res.render('welcomepage');
});
//This route for Logout current session
router.get('/logout', (req, res) => {
    res.clearCookie("token");
    res.redirect("/");
});
export default router;
//# sourceMappingURL=mainrouter.js.map