import { body } from "express-validator";
export const validation_rule=[
                body("email").notEmpty().withMessage("email is required..")
                .trim()
                .isEmail().withMessage("Enter valid Email.."),

                body("password").notEmpty().withMessage("Password is require.."),
                body("captcha").notEmpty().withMessage("captcha is require!")
];

export const forgotpassword_email_validate=[
            body("email").notEmpty().withMessage("Email is require!")
            .trim()
            .isEmail().withMessage("Enter valid email!"),

            body("captcha").notEmpty().withMessage("Captcha is require!")
]

export const forgotpassword_password_validate=[
            body("password").notEmpty().withMessage("password is require!")
            .isStrongPassword().withMessage("Enter Strong Password!"),
            body("captcha").notEmpty().withMessage("captcha is require!")
]
    


