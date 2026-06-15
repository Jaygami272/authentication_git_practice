import passport from "passport";
import { Strategy as JwtStrategy } from "passport-jwt";
import dotenv from 'dotenv';
dotenv.config();
const cookieExtractor = (req) => {
    let token = null;
    if (req && req.cookies) {
        token = req.cookies.token;
    }
    return token;
};
const opts = {
    jwtFromRequest: cookieExtractor,
    secretOrKey: process.env.SECRET_KEY
};
passport.use(new JwtStrategy(opts, (payload, done) => {
    return done(null, payload);
}));
//# sourceMappingURL=passport.js.map