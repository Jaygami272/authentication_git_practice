import dotenv from 'dotenv';
dotenv.config();
import './configs/passport.js';
import './configs/loginlimiter.js';
const { PORT } = process.env;
import express from 'express';
import cookiParser from 'cookie-parser';
const app = express();
app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookiParser());
import session from 'express-session';
import mainrouter from './routers/mainrouter.js';
app.use(session({
    secret: process.env.SECRET_KEY,
    resave: false,
    saveUninitialized: true,
    cookie: {
        maxAge: 60000,
        httpOnly: true
    }
}));
app.use('/', mainrouter);
app.listen(PORT, (err) => {
    if (err) {
        console.log("Server fail to start..");
    }
    else {
        console.log("Server is running");
    }
});
//# sourceMappingURL=app.js.map