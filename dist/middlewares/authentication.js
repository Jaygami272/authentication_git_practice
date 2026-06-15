import { json } from "express";
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();
export const authmiddlware = (req, res, next) => {
    const token = req.cookies.token;
    console.log(token);
    if (!token) {
        return res.status(401).json({ message: "token expire.." });
    }
    try {
        jwt.verify(token, process.env.SECRET_KEY, (err) => {
            if (err) {
                return res.status(401).json({ message: "Unautorized Access.." });
            }
            else {
                next();
            }
        });
    }
    catch (e) {
        throw e;
    }
};
export const changepasswordmiddl = async (req, res, next) => {
    if (!req.session.salt) {
        return res.redirect("/forgot");
    }
    else if (req.session.salt.expireat < Date.now()) {
        return res.redirect("/forgot");
    }
    req.user = req.session.salt.value.substring(29);
    next();
};
//# sourceMappingURL=authentication.js.map