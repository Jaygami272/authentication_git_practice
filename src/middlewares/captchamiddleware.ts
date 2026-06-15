import type { Request, Response, NextFunction } from "express";
import { CaptchaService } from "../services/captchaservice.js";
const captchaservice = new CaptchaService();
export const captchacheck = (req: Request, res: Response, next: NextFunction) => {
    const getcaptcha = req.body.captcha;

    if (req.session.captcha) {
        if (req.session.captcha.expireat > Date.now()) {

            const sessioncaptcha = req.session.captcha?.value;
            if (getcaptcha != sessioncaptcha) {
                const captcha = captchaservice.generatecaptcha(req);
                return res.status(401).json({ message: "invalid captcha..", captcha });

            }

            next();
        } 
    }else {
            const captcha = captchaservice.generatecaptcha(req);
            return res.status(401).json({ message: "invalid captcha..", captcha });
        }

}